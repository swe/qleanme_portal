import { calculateQuote, presetArea } from '@/lib/pricing';
import { site } from './site';

export interface Plan {
    id: string;
    name: string;
    /** Monthly price in cents, before GST. */
    pricePerMonth: number;
    visitsPerMonth: number;
    visits: string;
    fits: string;
    includes: string[];
    accent: 'mil-bg-m-1' | 'mil-bg-a-2' | 'mil-bg-a-1';
}

/** A regular clean of the given layout from the calculator, times the visits, minus the plan discount. */
function monthly(bedrooms: number, bathrooms: number, visitsPerMonth: number, discount: number): number {
    const { subtotal } = calculateQuote({
        cleaning: 'regular',
        bedrooms,
        bathrooms,
        otherRooms: 0,
        areaSqft: presetArea(bedrooms, bathrooms),
        cleaners: 1,
        addons: [],
    });
    return Math.round(subtotal * visitsPerMonth * (1 - discount));
}

const skip = `Skip a visit with ${site.cancellationNoticeHours} hours' notice`;

export const plans: Plan[] = [
    {
        id: 'situationship',
        name: 'The Situationship',
        pricePerMonth: monthly(1, 1, 2, 0.05),
        visitsPerMonth: 2,
        visits: 'Every two weeks, 2 visits a month',
        fits: 'Studios and one-bedroom condos',
        includes: ['Regular clean every visit', 'Same cleaner when we can', skip],
        accent: 'mil-bg-m-1',
    },
    {
        id: 'exclusive',
        name: 'Exclusive',
        pricePerMonth: monthly(1, 1, 4, 0.1),
        visitsPerMonth: 4,
        visits: 'Weekly, 4 visits a month',
        fits: 'Studios and one-bedroom condos',
        includes: ['Regular clean every visit', 'Same cleaner when we can', skip],
        accent: 'mil-bg-a-2',
    },
    {
        id: 'moving-in-together',
        name: 'Moving In Together',
        pricePerMonth: monthly(2, 2, 4, 0.1),
        visitsPerMonth: 4,
        visits: 'Weekly, 4 visits a month',
        fits: 'Two-bedroom, two-bathroom condos',
        includes: ['Regular clean every visit', 'Same cleaner when we can', skip],
        accent: 'mil-bg-a-1',
    },
];
