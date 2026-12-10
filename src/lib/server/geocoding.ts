import 'server-only';
import { site } from '@/content/site';
import { parseUnit } from '@/lib/address';

/**
 * Address suggestions, British Columbia only, Metro Vancouver first.
 *
 * Neither provider knows apartment numbers, so we take the unit out of what
 * the customer typed, look up the building, and hand the unit back separately
 * for the form's Unit field.
 *
 * Providers, in order, each used only if the one before is missing or fails:
 * Mapbox (MAPBOX_ACCESS_TOKEN), Geoapify (GEOAPIFY_API_KEY), then the public
 * Nominatim server bounded to Metro Vancouver. Mapbox and Geoapify match
 * half-typed words and return postal codes. Nominatim's usage policy allows at
 * most one request per second and asks for caching and an identifying
 * User-Agent, and it only matches whole words.
 */

export interface AddressSuggestion {
    label: string;
    detail: string;
    city: string | null;
    /** The unit the customer typed, if any. Not part of `label`. */
    unit: string | null;
}

export type AddressSource = 'mapbox' | 'geoapify' | 'osm';

interface Lookup {
    suggestions: AddressSuggestion[];
    source: AddressSource;
}

const LAT = 49.2488;
const LNG = -122.9805;
/** British Columbia, west,south,east,north as Geoapify wants it. */
const BC_RECT = '-139.1,48.2,-114.0,60.0';
/** Metro Vancouver, west,north,east,south. */
const VIEWBOX = '-123.45,49.45,-122.2,48.95';
const USER_AGENT = `QleanMe website (${site.email})`;
const MAX_RESULTS = 6;
/** OpenStreetMap cycle routes carry interpolated house numbers that duplicate real addresses. */
const NOT_A_STREET = /\b(bike route|bikeway|greenway|trail|path|seawall)$/i;

const cache = new Map<string, { at: number; value: Lookup }>();
const CACHE_TTL = 24 * 60 * 60 * 1000;
const CACHE_MAX = 500;

function remember(key: string, value: Lookup) {
    if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
    cache.set(key, { at: Date.now(), value });
}

function dedupe(items: AddressSuggestion[]): AddressSuggestion[] {
    const seen = new Set<string>();
    return items.filter((item) => {
        const key = `${item.label}|${item.city}`.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

interface Place {
    civic?: string | null;
    street?: string | null;
    city?: string | null;
    postcode?: string | null;
}

function toSuggestion(place: Place, typedUnit: string | null): AddressSuggestion {
    let civic = place.civic ?? null;
    let unit = typedUnit;
    const split = civic?.match(/^([a-z0-9]+)-(\d+[a-z]?)$/i);
    if (split) {
        unit ??= split[1].toUpperCase();
        civic = split[2];
    }
    const city = place.city ?? null;
    return {
        label: civic ? `${civic} ${place.street}` : place.street!,
        detail: [city, ['BC', place.postcode].filter(Boolean).join(' ')].filter(Boolean).join(', '),
        city,
        unit,
    };
}

interface MapboxContext {
    address?: { address_number?: string; street_name?: string };
    street?: { name?: string };
    postcode?: { name?: string };
    place?: { name?: string };
    locality?: { name?: string };
    district?: { name?: string };
    region?: { region_code?: string };
}

async function fromMapbox(street: string, unit: string | null, token: string): Promise<AddressSuggestion[]> {
    const params = new URLSearchParams({
        q: street,
        country: 'ca',
        bbox: BC_RECT,
        proximity: `${LNG},${LAT}`,
        types: 'address',
        autocomplete: 'true',
        language: 'en',
        limit: '10',
        access_token: token,
    });
    const response = await fetch(`https://api.mapbox.com/search/geocode/v6/forward?${params}`, {
        headers: { Referer: site.url },
        signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Mapbox geocoding failed: ${response.status}`);
    const data: { features?: { properties?: { context?: MapboxContext } }[] } = await response.json();
    const results = (data.features ?? [])
        .map((f) => f.properties?.context ?? {})
        .filter((c) => c.region?.region_code === 'BC' && (c.address?.street_name ?? c.street?.name));
    const isMetro = (c: MapboxContext) => c.district?.name === 'Metro Vancouver Regional District';
    return [...results.filter(isMetro), ...results.filter((c) => !isMetro(c))].map((c) =>
        toSuggestion(
            {
                civic: c.address?.address_number,
                street: c.address?.street_name ?? c.street?.name,
                city: c.place?.name ?? c.locality?.name,
                postcode: c.postcode?.name,
            },
            unit,
        ),
    );
}

interface GeoapifyResult {
    housenumber?: string;
    street?: string;
    city?: string;
    county?: string;
    state_code?: string;
    postcode?: string;
}

async function fromGeoapify(street: string, unit: string | null, apiKey: string): Promise<AddressSuggestion[]> {
    const params = new URLSearchParams({
        text: street,
        filter: `rect:${BC_RECT}`,
        bias: `proximity:${LNG},${LAT}`,
        lang: 'en',
        limit: '10',
        format: 'json',
        apiKey,
    });
    const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?${params}`, {
        signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Geoapify autocomplete failed: ${response.status}`);
    const data: { results?: GeoapifyResult[] } = await response.json();
    const results = (data.results ?? []).filter((r) => r.state_code === 'BC' && r.street && !NOT_A_STREET.test(r.street));
    const isMetro = (r: GeoapifyResult) => r.county === 'Metro Vancouver Regional District';
    return [...results.filter(isMetro), ...results.filter((r) => !isMetro(r))].map((r) =>
        toSuggestion({ civic: r.housenumber, street: r.street, city: r.city, postcode: r.postcode }, unit),
    );
}

interface NominatimResult {
    address?: {
        house_number?: string;
        road?: string;
        city?: string;
        town?: string;
        village?: string;
        municipality?: string;
        postcode?: string;
    };
}

let nominatimQueue: Promise<unknown> = Promise.resolve();
let lastNominatimCall = 0;

/** Serialises calls so we never send Nominatim more than one request a second. */
function throttled<T>(task: () => Promise<T>): Promise<T> {
    const run = nominatimQueue.then(async () => {
        const wait = lastNominatimCall + 1100 - Date.now();
        if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
        lastNominatimCall = Date.now();
        return task();
    });
    nominatimQueue = run.catch(() => undefined);
    return run;
}

async function fromNominatim(street: string, unit: string | null): Promise<AddressSuggestion[]> {
    const params = new URLSearchParams({
        q: street,
        format: 'jsonv2',
        addressdetails: '1',
        countrycodes: 'ca',
        viewbox: VIEWBOX,
        bounded: '1',
        limit: '10',
        'accept-language': 'en',
    });
    const response = await throttled(() =>
        fetch(`https://nominatim.openstreetmap.org/search?${params}`, {
            headers: { 'User-Agent': USER_AGENT, Referer: site.url },
            signal: AbortSignal.timeout(5000),
        }),
    );
    if (!response.ok) throw new Error(`Nominatim search failed: ${response.status}`);
    const data: NominatimResult[] = await response.json();
    return data
        .filter((r) => r.address?.road && !NOT_A_STREET.test(r.address.road))
        .map(({ address: a }) =>
            toSuggestion(
                {
                    civic: a!.house_number,
                    street: a!.road,
                    city: a!.city ?? a!.town ?? a!.village ?? a!.municipality,
                    postcode: a!.postcode,
                },
                unit,
            ),
        );
}

export async function suggestAddresses(query: string): Promise<Lookup> {
    const key = query.toLowerCase().replace(/\s+/g, ' ');
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < CACHE_TTL) return hit.value;

    const { unit, street } = parseUnit(query);
    const mapboxToken = process.env.MAPBOX_ACCESS_TOKEN?.trim();
    const geoapifyKey = process.env.GEOAPIFY_API_KEY?.trim();
    const providers: [AddressSource, (() => Promise<AddressSuggestion[]>) | null][] = [
        ['mapbox', mapboxToken ? () => fromMapbox(street, unit, mapboxToken) : null],
        ['geoapify', geoapifyKey ? () => fromGeoapify(street, unit, geoapifyKey) : null],
        ['osm', () => fromNominatim(street, unit)],
    ];
    let results: AddressSuggestion[] = [];
    let source: AddressSource = 'osm';
    for (const [name, lookup] of providers) {
        if (!lookup) continue;
        try {
            results = await lookup();
            source = name;
            if (results.length) break;
        } catch (error) {
            if (name === 'osm') throw error;
            console.error(`${name} address lookup failed, trying the next provider`, error);
        }
    }

    const value = { suggestions: dedupe(results).slice(0, MAX_RESULTS), source };
    remember(key, value);
    return value;
}
