import { z } from 'zod';

// Our CSP blocks eval, so stop zod probing for it (the probe logs a CSP violation in the browser).
z.config({ jitless: true });

export type CleaningId = 'regular' | 'deep' | 'after-party' | 'move';

export const GST_RATE = 0.05;

export const AREA_MIN = 380;
export const AREA_MAX = 1800;
export const AREA_STEP = 10;
export const ROOMS_MAX = 10;

export const CLEANING_OPTIONS: { id: CleaningId; label: string; short: string }[] = [
    { id: 'regular', label: 'Regular cleaning', short: 'Regular' },
    { id: 'deep', label: 'Deep cleaning', short: 'Deep' },
    { id: 'after-party', label: 'After-party cleaning', short: 'After-party' },
    { id: 'move', label: 'Move in/out cleaning', short: 'Move in/out' },
];

export const INCLUDED_ITEMS = [
    'Floors vacuumed and mopped',
    'Dusting',
    'Bathrooms scrubbed and disinfected',
    'Trash taken out',
];

const ALL: CleaningId[] = ['regular', 'deep', 'after-party', 'move'];
/** A move-out clean already covers the inside of appliances and cabinets, and there's nobody living there. */
const LIVED_IN: CleaningId[] = ['regular', 'deep', 'after-party'];

export const ADDON_IDS = [
    'balcony',
    'fridge',
    'oven',
    'cabinets',
    'windows',
    'blinds',
    'walls',
    'odour',
    'sheets',
    'laundry',
    'dishes',
    'pet',
] as const;
export type AddonId = (typeof ADDON_IDS)[number];

export interface AddonOption {
    id: AddonId;
    label: string;
    /** Cents, before GST. */
    price: number;
    for: CleaningId[];
    popular?: boolean;
}

export const ADDON_OPTIONS: AddonOption[] = [
    { id: 'balcony', label: 'Balcony clean', price: 3445, for: ALL },
    { id: 'fridge', label: 'Inside the fridge', price: 2945, for: LIVED_IN },
    { id: 'oven', label: 'Inside the oven', price: 3945, for: LIVED_IN, popular: true },
    { id: 'cabinets', label: 'Inside kitchen cabinets', price: 3445, for: LIVED_IN },
    { id: 'windows', label: 'Inside windows', price: 3945, for: ['regular'] },
    { id: 'blinds', label: 'Blinds dusted', price: 2945, for: ALL },
    { id: 'walls', label: 'Wall scuffs removed', price: 2945, for: ALL },
    { id: 'odour', label: 'Odour reset', price: 3945, for: ALL },
    { id: 'sheets', label: 'Fresh sheets on the bed', price: 1245, for: LIVED_IN, popular: true },
    { id: 'laundry', label: 'Laundry, washed and folded', price: 2445, for: LIVED_IN },
    { id: 'dishes', label: 'Dishes done', price: 1945, for: LIVED_IN },
    { id: 'pet', label: 'Pet hair clean-up', price: 2445, for: LIVED_IN },
];

/** Dollars per hour of work for one cleaner, before GST. Mid-market for Vancouver. */
export const HOURLY_RATES: Record<CleaningId, number> = {
    regular: 50,
    deep: 58,
    'after-party': 58,
    move: 58,
};
/** Two cleaners finish in about half the time; the extra cost covers the second trip downtown. */
const SECOND_CLEANER_MARKUP = 0.15;

/** A regular clean of a one-bedroom, one-bathroom condo at its preset area. */
const REGULAR_BASE_HOURS = 2;
const HOURS_PER_EXTRA_BEDROOM = 0.75;
const HOURS_PER_EXTRA_BATHROOM = 0.5;
const HOURS_PER_OTHER_ROOM = 0.3;
/** Every full 50 sq ft above the preset area for the layout. */
const HOURS_PER_EXTRA_AREA_BLOCK = 0.125;
const DEEP_MULTIPLIER = 1.6;
/** Inside every cabinet, the oven and the fridge on top of a deep clean. */
const MOVE_EXTRA_HOURS = 1;

export const quoteInputSchema = z.object({
    cleaning: z.enum(['regular', 'deep', 'after-party', 'move']),
    bedrooms: z.number().int().min(1).max(ROOMS_MAX),
    bathrooms: z.number().int().min(1).max(ROOMS_MAX),
    otherRooms: z.number().int().min(0).max(ROOMS_MAX),
    areaSqft: z.number().int().min(AREA_MIN).max(AREA_MAX),
    cleaners: z.union([z.literal(1), z.literal(2)]),
    addons: z.array(z.enum(ADDON_IDS)).max(ADDON_IDS.length),
});

export type QuoteInput = z.infer<typeof quoteInputSchema>;

export interface Quote {
    /** All amounts are in cents (CAD). GST is added on top of `subtotal`; `total` is what the customer pays. */
    subtotal: number;
    gst: number;
    total: number;
    /** Hours of work for one person. */
    estimatedHours: number;
    /** Roughly how long we'll be there, given the number of cleaners. */
    hoursOnSite: number;
}

export function addonAvailable(id: AddonId, cleaning: CleaningId): boolean {
    return ADDON_OPTIONS.some((o) => o.id === id && o.for.includes(cleaning));
}

/** The add-ons that apply to this clean, each once, in menu order. */
export function chosenAddons(input: Pick<QuoteInput, 'cleaning' | 'addons'>): AddonOption[] {
    return ADDON_OPTIONS.filter((o) => input.addons.includes(o.id) && o.for.includes(input.cleaning));
}

/** Typical floor area for a given layout; extra square footage above this costs more. */
export function presetArea(bedrooms: number, bathrooms: number): number {
    if (bedrooms >= 4) return 1200;
    if (bedrooms === 3 && bathrooms === 2) return 950;
    if (bedrooms === 2 && bathrooms === 2) return 850;
    if (bedrooms === 2 && bathrooms === 1) return 700;
    return 550;
}

export function estimateHours(input: QuoteInput): number {
    const { bedrooms, bathrooms, otherRooms, areaSqft } = input;
    const extraBlocks = Math.floor(Math.max(0, areaSqft - presetArea(bedrooms, bathrooms)) / 50);
    const regular =
        REGULAR_BASE_HOURS +
        (bedrooms - 1) * HOURS_PER_EXTRA_BEDROOM +
        (bathrooms - 1) * HOURS_PER_EXTRA_BATHROOM +
        otherRooms * HOURS_PER_OTHER_ROOM +
        extraBlocks * HOURS_PER_EXTRA_AREA_BLOCK;
    if (input.cleaning === 'regular') return regular;
    const deep = regular * DEEP_MULTIPLIER;
    return input.cleaning === 'move' ? deep + MOVE_EXTRA_HOURS : deep;
}

export function calculateQuote(input: QuoteInput): Quote {
    const estimatedHours = estimateHours(input);
    const labour = estimatedHours * HOURLY_RATES[input.cleaning];
    const crew = input.cleaners === 2 ? 1 + SECOND_CLEANER_MARKUP : 1;
    const extras = chosenAddons(input).reduce((sum, addon) => sum + addon.price, 0);

    const subtotal = Math.round(Math.round(labour * 100) * crew) + extras;
    const gst = Math.round(subtotal * GST_RATE);
    return { subtotal, gst, total: subtotal + gst, estimatedHours, hoursOnSite: estimatedHours / input.cleaners };
}

/** Lowest advertised price for a service: smallest condo, one cleaner, no add-ons, before GST. */
export function startingPrice(cleaning: CleaningId): number {
    return calculateQuote({
        cleaning,
        bedrooms: 1,
        bathrooms: 1,
        otherRooms: 0,
        areaSqft: presetArea(1, 1),
        cleaners: 1,
        addons: [],
    }).subtotal;
}

export function formatCad(cents: number): string {
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
        currencyDisplay: 'narrowSymbol',
    }).format(cents / 100);
}
