import { describe, expect, it } from 'vitest';
import { ADDON_OPTIONS, calculateQuote, chosenAddons, formatCad, presetArea, quoteInputSchema, startingPrice, type QuoteInput } from '@/lib/pricing';

const base: QuoteInput = {
    cleaning: 'regular',
    bedrooms: 1,
    bathrooms: 1,
    otherRooms: 0,
    areaSqft: 550,
    cleaners: 1,
    addons: [],
};

describe('calculateQuote', () => {
    it('prices the smallest regular clean at $60.90 with 5% GST on top', () => {
        const quote = calculateQuote(base);
        expect(quote.subtotal).toBe(6090);
        expect(quote.gst).toBe(305);
        expect(quote.total).toBe(6395);
    });

    it('adds $9.95 for every full 50 sq ft above the preset area', () => {
        expect(calculateQuote({ ...base, areaSqft: 599 }).subtotal).toBe(6090);
        expect(calculateQuote({ ...base, areaSqft: 600 }).subtotal).toBe(7085);
        expect(calculateQuote({ ...base, areaSqft: 700 }).subtotal).toBe(9075);
    });

    it('charges $31.45 a bedroom and $29.45 a bathroom on a regular clean', () => {
        const quote = calculateQuote({ ...base, bedrooms: 2, bathrooms: 2, areaSqft: 850 });
        expect(quote.subtotal).toBe(2 * 3145 + 2 * 2945);
    });

    it('adds each extra at its own price', () => {
        expect(calculateQuote({ ...base, addons: ['after-party'] }).subtotal).toBe(6090 + 4945);
        expect(calculateQuote({ ...base, addons: ['after-party', 'sheets'] }).subtotal).toBe(6090 + 4945 + 1245);
    });

    it('ignores extras that do not apply to the clean', () => {
        const move = calculateQuote({ ...base, cleaning: 'move' });
        expect(calculateQuote({ ...base, cleaning: 'move', addons: ['fridge', 'oven', 'laundry'] }).subtotal).toBe(move.subtotal);
        expect(calculateQuote({ ...base, cleaning: 'move', addons: ['balcony'] }).subtotal).toBe(move.subtotal + 3445);
        expect(calculateQuote({ ...base, cleaning: 'deep', addons: ['windows'] }).subtotal).toBe(calculateQuote({ ...base, cleaning: 'deep' }).subtotal);
    });

    it('counts a repeated extra once', () => {
        expect(calculateQuote({ ...base, addons: ['pet', 'pet'] }).subtotal).toBe(6090 + 2445);
    });

    it('adds 15% on the clean, not the extras, for a second cleaner and halves the time on site', () => {
        const one = calculateQuote({ ...base, addons: ['dishes'] });
        const two = calculateQuote({ ...base, cleaners: 2, addons: ['dishes'] });
        expect(two.subtotal).toBe(Math.round(6090 * 1.15) + 1945);
        expect(two.hoursOnSite).toBeCloseTo(one.hoursOnSite / 2);
        expect(two.estimatedHours).toBe(one.estimatedHours);
    });

    it('prices deep cleans by estimated hours', () => {
        const quote = calculateQuote({ ...base, cleaning: 'deep' });
        expect(quote.subtotal).toBe(Math.round(quote.estimatedHours * 31.45 * 100));
        expect(quote.subtotal).toBeGreaterThan(calculateQuote(base).subtotal);
    });

    it('gets more expensive as the place grows', () => {
        for (const cleaning of ['regular', 'deep', 'move'] as const) {
            const small = calculateQuote({ ...base, cleaning });
            const large = calculateQuote({ ...base, cleaning, bedrooms: 3, bathrooms: 2, areaSqft: 1200 });
            expect(large.total).toBeGreaterThan(small.total);
        }
    });

    it('always returns whole cents with GST added on top', () => {
        const quote = calculateQuote({ ...base, cleaning: 'deep', bedrooms: 3, bathrooms: 2, otherRooms: 1, areaSqft: 1230, cleaners: 2, addons: ['pet', 'odour'] });
        expect(Number.isInteger(quote.subtotal)).toBe(true);
        expect(quote.gst).toBe(Math.round(quote.subtotal * 0.05));
        expect(quote.subtotal + quote.gst).toBe(quote.total);
    });
});

describe('chosenAddons', () => {
    it('keeps menu order and drops extras the clean does not offer', () => {
        expect(chosenAddons({ cleaning: 'regular', addons: ['pet', 'after-party'] }).map((a) => a.id)).toEqual(['after-party', 'pet']);
        expect(chosenAddons({ cleaning: 'move', addons: ['laundry', 'walls'] }).map((a) => a.id)).toEqual(['walls']);
    });

    it('offers every extra with at least one clean', () => {
        for (const option of ADDON_OPTIONS) expect(option.for.length).toBeGreaterThan(0);
    });
});

describe('startingPrice', () => {
    it('matches the smallest home with one cleaner and no extras, before GST', () => {
        expect(startingPrice('regular')).toBe(6090);
        expect(startingPrice('deep')).toBeGreaterThan(startingPrice('regular'));
        expect(startingPrice('move')).toBeGreaterThan(startingPrice('deep'));
    });
});

describe('presetArea', () => {
    it('grows with the layout', () => {
        expect(presetArea(1, 1)).toBe(550);
        expect(presetArea(2, 1)).toBe(700);
        expect(presetArea(2, 2)).toBe(850);
        expect(presetArea(3, 2)).toBe(950);
        expect(presetArea(5, 3)).toBe(1200);
    });
});

describe('quoteInputSchema', () => {
    it('rejects values the calculator cannot produce', () => {
        expect(quoteInputSchema.safeParse({ ...base, bedrooms: 0 }).success).toBe(false);
        expect(quoteInputSchema.safeParse({ ...base, areaSqft: 100 }).success).toBe(false);
        expect(quoteInputSchema.safeParse({ ...base, addons: ['sauna'] }).success).toBe(false);
        expect(quoteInputSchema.safeParse({ ...base, cleaners: 3 }).success).toBe(false);
        expect(quoteInputSchema.safeParse(base).success).toBe(true);
        expect(quoteInputSchema.safeParse({ ...base, isAirbnb: true }).data).not.toHaveProperty('isAirbnb');
    });
});

describe('formatCad', () => {
    it('formats cents as Canadian dollars', () => {
        expect(formatCad(6395)).toBe('$63.95');
        expect(formatCad(4945)).toBe('$49.45');
    });
});
