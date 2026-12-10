import { z } from 'zod';

// Our CSP blocks eval, so stop zod probing for it (the probe logs a CSP violation in the browser).
z.config({ jitless: true });

export type PropertyType = 'apartment' | 'house' | 'townhouse';
export type CleaningId = 'regular' | 'deep' | 'move';
export type AddonId = 'windows' | 'appliances' | 'pet';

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

export const PROPERTY_OPTIONS: { id: PropertyType; label: string }[] = [
    { id: 'apartment', label: 'Apartment / condo' },
    { id: 'townhouse', label: 'Townhouse' },
    { id: 'house', label: 'House' },
];

export const INCLUDED_ITEMS = [
    'Floors vacuumed and mopped',
    'Dusting',
    'Bathrooms scrubbed and disinfected',
    'Trash taken out',
];

export const ADDON_OPTIONS: { id: AddonId; label: string }[] = [
    { id: 'windows', label: 'Inside windows' },
    { id: 'appliances', label: 'Inside fridge, oven and microwave' },
    { id: 'pet', label: 'Pet hair clean-up' },
];

const HOURLY_RATE: Record<PropertyType, number> = {
    apartment: 30,
    house: 36,
    townhouse: 34,
};

const BASE_HOURS: Record<CleaningId, number> = {
    regular: 2,
    deep: 3,
    move: 4,
};

const ADDON_MULTIPLIER = [1, 1.2, 1.4, 1.5];

const SQFT_PER_SQM = 10.7639;

export const quoteInputSchema = z.object({
    cleaning: z.enum(['regular', 'deep', 'move']),
    propertyType: z.enum(['apartment', 'house', 'townhouse']),
    bedrooms: z.number().int().min(1).max(ROOMS_MAX),
    bathrooms: z.number().int().min(1).max(ROOMS_MAX),
    otherRooms: z.number().int().min(0).max(ROOMS_MAX),
    areaSqft: z.number().int().min(AREA_MIN).max(AREA_MAX),
    isAirbnb: z.boolean(),
    addons: z.array(z.enum(['windows', 'appliances', 'pet'])).max(3),
});

export type QuoteInput = z.infer<typeof quoteInputSchema>;

export interface Quote {
    /** All amounts are in cents (CAD). `total` is what the customer pays; GST is already inside it. */
    total: number;
    /** The GST portion of `total`, for receipts. */
    gst: number;
    /** `total` minus GST. */
    beforeTax: number;
    estimatedHours: number;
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
    const { bedrooms, bathrooms, otherRooms, areaSqft, propertyType, isAirbnb } = input;
    const extraArea = Math.max(0, areaSqft - presetArea(bedrooms, bathrooms));
    const extraBlocks = Math.floor(extraArea / 50);

    if (propertyType === 'townhouse') {
        return bedrooms * 35 + bathrooms * 35 + otherRooms * 15 + extraBlocks * 10;
    }
    const billedBathrooms = isAirbnb && bathrooms > 1 ? bathrooms - 1 : bathrooms;
    return bedrooms * 30 + billedBathrooms * 30 + otherRooms * 15 + extraBlocks * 10;
}

export function calculateQuote(input: QuoteInput): Quote {
    const estimatedHours = estimateHours(input);
    let price =
        input.cleaning === 'regular'
            ? regularBasePrice(input)
            : estimatedHours * HOURLY_RATE[input.propertyType];

    if (input.cleaning !== 'move') {
        const addonCount = new Set(input.addons).size;
        price *= ADDON_MULTIPLIER[addonCount];
    }

    const total = Math.round(price * 100);
    const gst = Math.round((total * GST_RATE) / (1 + GST_RATE));
    return { total, gst, beforeTax: total - gst, estimatedHours };
}

/** Lowest advertised price for a service: smallest apartment, no add-ons, GST included. */
export function startingPrice(cleaning: CleaningId): number {
    const { total } = calculateQuote({
        cleaning,
        propertyType: 'apartment',
        bedrooms: 1,
        bathrooms: 1,
        otherRooms: 0,
        areaSqft: presetArea(1, 1),
        isAirbnb: false,
        addons: [],
    });
    return total;
}

export function formatCad(cents: number, { decimals = true }: { decimals?: boolean } = {}): string {
    return new Intl.NumberFormat('en-CA', {
        style: 'currency',
        currency: 'CAD',
        currencyDisplay: 'narrowSymbol',
        minimumFractionDigits: decimals ? 2 : 0,
        maximumFractionDigits: decimals ? 2 : 0,
    }).format(cents / 100);
}
