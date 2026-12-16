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
    it('prices the smallest regular clean at two hours of $50 with 5% GST on top', () => {
        const quote = calculateQuote(base);
        expect(quote.estimatedHours).toBe(2);
        expect(quote.subtotal).toBe(10000);
        expect(quote.gst).toBe(500);
        expect(quote.total).toBe(10500);
    });

    it('adds an eighth of an hour for every full 50 sq ft above the preset area', () => {
        expect(calculateQuote({ ...base, areaSqft: 599 }).subtotal).toBe(10000);
        expect(calculateQuote({ ...base, areaSqft: 600 }).subtotal).toBe(10625);
        expect(calculateQuote({ ...base, areaSqft: 700 }).subtotal).toBe(11875);
    });

    it('adds time for each extra bedroom, bathroom and other room', () => {
        expect(calculateQuote({ ...base, bedrooms: 2, bathrooms: 2, areaSqft: 850 }).estimatedHours).toBe(3.25);
        expect(calculateQuote({ ...base, bedrooms: 2, bathrooms: 2, areaSqft: 850 }).subtotal).toBe(16250);
        expect(calculateQuote({ ...base, otherRooms: 1 }).estimatedHours).toBeCloseTo(2.3);
    });

    it('adds each extra at its own price', () => {
        expect(calculateQuote({ ...base, addons: ['oven'] }).subtotal).toBe(10000 + 3945);
        expect(calculateQuote({ ...base, addons: ['oven', 'sheets'] }).subtotal).toBe(10000 + 3945 + 1245);
    });

    it('ignores extras that do not apply to the clean', () => {
        const move = calculateQuote({ ...base, cleaning: 'move' });
        expect(calculateQuote({ ...base, cleaning: 'move', addons: ['fridge', 'oven', 'laundry'] }).subtotal).toBe(move.subtotal);
        expect(calculateQuote({ ...base, cleaning: 'move', addons: ['balcony'] }).subtotal).toBe(move.subtotal + 3445);
        expect(calculateQuote({ ...base, cleaning: 'deep', addons: ['windows'] }).subtotal).toBe(calculateQuote({ ...base, cleaning: 'deep' }).subtotal);
    });

    it('counts a repeated extra once', () => {
        expect(calculateQuote({ ...base, addons: ['pet', 'pet'] }).subtotal).toBe(10000 + 2445);
    });

    it('adds 15% on the clean, not the extras, for a second cleaner and halves the time on site', () => {
        const one = calculateQuote({ ...base, addons: ['dishes'] });
        const two = calculateQuote({ ...base, cleaners: 2, addons: ['dishes'] });
        expect(two.subtotal).toBe(Math.round(10000 * 1.15) + 1945);
        expect(two.hoursOnSite).toBeCloseTo(one.hoursOnSite / 2);
        expect(two.estimatedHours).toBe(one.estimatedHours);
    });

    it('prices a deep clean at 1.6 times the regular hours, at $58 an hour', () => {
        const quote = calculateQuote({ ...base, cleaning: 'deep' });
        expect(quote.estimatedHours).toBeCloseTo(3.2);
        expect(quote.subtotal).toBe(18560);
    });

    it('prices an after-party clean exactly like a deep clean', () => {
        const layout = { ...base, bedrooms: 2, bathrooms: 2, areaSqft: 900, cleaners: 2 as const };
        expect(calculateQuote({ ...layout, cleaning: 'after-party' })).toEqual(calculateQuote({ ...layout, cleaning: 'deep' }));
    });

    it('adds an hour to a deep clean for move in/out', () => {
        const quote = calculateQuote({ ...base, cleaning: 'move' });
        expect(quote.estimatedHours).toBeCloseTo(4.2);
        expect(quote.subtotal).toBe(24360);
    });

    it('gets more expensive as the place grows', () => {
        for (const cleaning of ['regular', 'deep', 'after-party', 'move'] as const) {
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
        expect(chosenAddons({ cleaning: 'regular', addons: ['pet', 'oven'] }).map((a) => a.id)).toEqual(['oven', 'pet']);
        expect(chosenAddons({ cleaning: 'move', addons: ['laundry', 'walls'] }).map((a) => a.id)).toEqual(['walls']);
    });

    it('offers every extra with at least one clean', () => {
        for (const option of ADDON_OPTIONS) expect(option.for.length).toBeGreaterThan(0);
    });
});

describe('startingPrice', () => {
    it('matches the smallest home with one cleaner and no extras, before GST', () => {
        expect(startingPrice('regular')).toBe(10000);
        expect(startingPrice('deep')).toBeGreaterThan(startingPrice('regular'));
        expect(startingPrice('after-party')).toBe(startingPrice('deep'));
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
