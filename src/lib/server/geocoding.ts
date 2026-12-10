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
 * With GEOAPIFY_API_KEY set we use Geoapify's autocomplete, which matches
 * half-typed words and returns postal codes. Without it, or if Geoapify
 * fails, we use the public Nominatim server bounded to Metro Vancouver. Its
 * usage policy allows at most one request per second and asks for caching
 * and an identifying User-Agent. It only matches whole words.
 */

export interface AddressSuggestion {
    label: string;
    detail: string;
    city: string | null;
    /** The unit the customer typed, if any. Not part of `label`. */
    unit: string | null;
}

export type AddressSource = 'geoapify' | 'osm';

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
    const apiKey = process.env.GEOAPIFY_API_KEY?.trim();
    let results: AddressSuggestion[] | null = null;
    let source: AddressSource = 'geoapify';
    if (apiKey) {
        try {
            results = await fromGeoapify(street, unit, apiKey);
        } catch (error) {
            console.error('Geoapify failed, falling back to Nominatim', error);
        }
    }
    if (!results?.length) {
        results = await fromNominatim(street, unit);
        source = 'osm';
    }

    const value = { suggestions: dedupe(results).slice(0, MAX_RESULTS), source };
    remember(key, value);
    return value;
}
