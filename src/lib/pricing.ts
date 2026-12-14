import { z } from 'zod';

// Our CSP blocks eval, so stop zod probing for it (the probe logs a CSP violation in the browser).
z.config({ jitless: true });

export type CleaningId = 'regular' | 'deep' | 'move';

export const GST_RATE = 0.05;

export const AREA_MIN = 380;
export const AREA_MAX = 1800;
export const AREA_STEP = 10;
export const ROOMS_MAX = 10;

export const CLEANING_OPTIONS: { id: CleaningId; label: string; short: string }[] = [
    { id: 'regular', label: 'Regular cleaning', short: 'Regular' },
    { id: 'deep', label: 'Deep cleaning', short: 'Deep' },
    { id: 'move', label: 'Move in/out cleaning', short: 'Move in/out' },
];

export const INCLUDED_ITEMS = [
    'Floors vacuumed and mopped',
    'Dusting',
    'Bathrooms scrubbed and disinfected',
    'Trash taken out',
];

const ALL: CleaningId[] = ['regular', 'deep', 'move'];
/** A move-out clean already covers the inside of appliances and cabinets, and there's nobody living there. */
const LIVED_IN: CleaningId[] = ['regular', 'deep'];

export const ADDON_IDS = [
    'after-party',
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
    detail: string;
    /** Cents, before GST. */
    price: number;
    for: CleaningId[];
}

export const ADDON_OPTIONS: AddonOption[] = [
    { id: 'after-party', label: 'After-party cleanup', detail: 'Bottles and cans out, sticky floors and counters degreased, glitter hunted down.', price: 4945, for: LIVED_IN },
    { id: 'balcony', label: 'Balcony', detail: 'Swept and wiped down, railings and glass included.', price: 3445, for: ALL },
    { id: 'fridge', label: 'Inside the fridge', detail: 'Emptied, shelves and drawers washed, put back.', price: 2945, for: LIVED_IN },
    { id: 'oven', label: 'Inside the oven', detail: 'Racks, glass and walls degreased.', price: 3945, for: LIVED_IN },
    { id: 'cabinets', label: 'Inside kitchen cabinets', detail: 'Emptied, wiped out and put back.', price: 3445, for: LIVED_IN },
    { id: 'windows', label: 'Inside windows', detail: 'Glass, frames and sliding-door tracks.', price: 3945, for: ['regular'] },
    { id: 'blinds', label: 'Blinds', detail: 'Dusted and wiped slat by slat.', price: 2945, for: ALL },
    { id: 'walls', label: 'Wall scuffs', detail: 'Marks and fingerprints spot-cleaned off painted walls.', price: 2945, for: ALL },
    { id: 'odour', label: 'Odour reset', detail: 'Smoke, weed or last week\'s takeout. Hard surfaces washed down, the air freshened.', price: 3945, for: ALL },
    { id: 'sheets', label: 'Bed changed', detail: 'Fresh sheets on, used ones in the hamper. Your sheets.', price: 1245, for: LIVED_IN },
    { id: 'laundry', label: 'Laundry', detail: 'One load in your in-suite machine, dried and folded.', price: 2445, for: LIVED_IN },
    { id: 'dishes', label: 'Dishes', detail: 'Washed by hand or loaded and run, then put away.', price: 1945, for: LIVED_IN },
    { id: 'pet', label: 'Pet hair', detail: 'Off the sofa, the rugs and the corners it hides in.', price: 2445, for: LIVED_IN },
];

/** Labour price for one cleaner. All rates are before GST. */
const HOURLY_RATE = 31.45;
const BEDROOM_RATE = 31.45;
const BATHROOM_RATE = 29.45;
const OTHER_ROOM_RATE = 15.45;
const EXTRA_AREA_RATE = 9.95;
/** Two cleaners finish in about half the time; the extra cost covers the second trip downtown. */
const SECOND_CLEANER_MARKUP = 0.15;

const BASE_HOURS: Record<CleaningId, number> = {
    regular: 2,
    deep: 3,
    move: 4,
};

const SQFT_PER_SQM = 10.7639;

export const quoteInputSchema = z.object({
    cleaning: z.enum(['regular', 'deep', 'move']),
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
    let hours = BASE_HOURS[input.cleaning];
    const areaSqm = input.areaSqft / SQFT_PER_SQM;
    if (areaSqm > 30) hours += (areaSqm - 30) / 10;
    hours += (input.bedrooms - 1) * 0.5;
    hours += (input.bathrooms - 1) * 0.3;
    hours += input.otherRooms * 0.4;
    return Math.max(1, hours);
}

function regularBasePrice(input: QuoteInput): number {
    const { bedrooms, bathrooms, otherRooms, areaSqft } = input;
    const extraArea = Math.max(0, areaSqft - presetArea(bedrooms, bathrooms));
    const extraBlocks = Math.floor(extraArea / 50);
    return bedrooms * BEDROOM_RATE + bathrooms * BATHROOM_RATE + otherRooms * OTHER_ROOM_RATE + extraBlocks * EXTRA_AREA_RATE;
}

export function calculateQuote(input: QuoteInput): Quote {
    const estimatedHours = estimateHours(input);
    const labour = input.cleaning === 'regular' ? regularBasePrice(input) : estimatedHours * HOURLY_RATE;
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
