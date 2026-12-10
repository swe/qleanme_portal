import { describe, expect, it } from 'vitest';
import { calculateQuote, formatCad, presetArea, quoteInputSchema, startingPrice, type QuoteInput } from '@/lib/pricing';

const base: QuoteInput = {
    cleaning: 'regular',
    propertyType: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    otherRooms: 0,
    areaSqft: 550,
    isAirbnb: false,
    addons: [],
};

describe('calculateQuote', () => {
    it('prices the smallest regular clean at $60 with GST included', () => {
        const quote = calculateQuote(base);
        expect(quote.total).toBe(6000);
        expect(quote.gst).toBe(286);
        expect(quote.beforeTax).toBe(5714);
    });

    it('adds $10 for every full 50 sq ft above the preset area', () => {
        expect(calculateQuote({ ...base, areaSqft: 599 }).total).toBe(6000);
        expect(calculateQuote({ ...base, areaSqft: 600 }).total).toBe(7000);
        expect(calculateQuote({ ...base, areaSqft: 700 }).total).toBe(9000);
    });

    it('charges townhouse rooms at the townhouse rate', () => {
        const quote = calculateQuote({ ...base, propertyType: 'townhouse', bedrooms: 2, bathrooms: 2, areaSqft: 850 });
        expect(quote.total).toBe((2 * 35 + 2 * 35) * 100);
    });

    it('bills one bathroom fewer for short-term rentals with more than one', () => {
        const regular = calculateQuote({ ...base, bathrooms: 2, areaSqft: 550 });
        const airbnb = calculateQuote({ ...base, bathrooms: 2, areaSqft: 550, isAirbnb: true });
        expect(regular.total - airbnb.total).toBe(3000);
        expect(calculateQuote({ ...base, isAirbnb: true }).total).toBe(6000);
    });

    it('applies the add-on multiplier to regular and deep cleans', () => {
        expect(calculateQuote({ ...base, addons: ['windows'] }).total).toBe(7200);
        expect(calculateQuote({ ...base, addons: ['windows', 'pet'] }).total).toBe(8400);
        expect(calculateQuote({ ...base, addons: ['windows', 'pet', 'appliances'] }).total).toBe(9000);
    });

    it('ignores add-ons on a move in/out clean', () => {
        const without = calculateQuote({ ...base, cleaning: 'move' });
        const withAddons = calculateQuote({ ...base, cleaning: 'move', addons: ['windows', 'pet'] });
        expect(withAddons.total).toBe(without.total);
    });

    it('prices deep cleans by estimated hours', () => {
        const quote = calculateQuote({ ...base, cleaning: 'deep' });
        expect(quote.total).toBe(Math.round(quote.estimatedHours * 30 * 100));
        expect(quote.total).toBeGreaterThan(calculateQuote(base).total);
    });

    it('gets more expensive as the place grows', () => {
        for (const cleaning of ['regular', 'deep', 'move'] as const) {
            const small = calculateQuote({ ...base, cleaning });
            const large = calculateQuote({ ...base, cleaning, bedrooms: 3, bathrooms: 2, areaSqft: 1200 });
            expect(large.total).toBeGreaterThan(small.total);
        }
    });

    it('always returns whole cents with 5% GST inside the total', () => {
        const quote = calculateQuote({ ...base, cleaning: 'deep', bedrooms: 3, bathrooms: 2, otherRooms: 1, areaSqft: 1230, addons: ['pet'] });
        expect(Number.isInteger(quote.total)).toBe(true);
        expect(quote.gst).toBe(Math.round((quote.total * 0.05) / 1.05));
        expect(quote.beforeTax + quote.gst).toBe(quote.total);
    });
});

describe('startingPrice', () => {
    it('matches the smallest home with no extras', () => {
        expect(startingPrice('regular')).toBe(6000);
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
        expect(quoteInputSchema.safeParse(base).success).toBe(true);
    });
});

describe('formatCad', () => {
    it('formats cents as Canadian dollars', () => {
        expect(formatCad(6300)).toBe('$63.00');
        expect(formatCad(6000, { decimals: false })).toBe('$60');
    });
});
