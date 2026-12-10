export interface Plan {
    id: string;
    name: string;
    /** Monthly price in dollars, GST included. */
    pricePerMonth: number;
    visitsPerMonth: number;
    visits: string;
    fits: string;
    includes: string[];
    accent: 'mil-bg-m-1' | 'mil-bg-a-2' | 'mil-bg-a-1';
}

/**
 * Set close to Metro Vancouver recurring rates (late 2026, tax included):
 * about $145 to $165 a visit for a one-bedroom and $200 to $230 for a
 * two-bed, two-bath, with 10 to 20% off for weekly visits.
 */
export const plans: Plan[] = [
    {
        id: 'every-two-weeks',
        name: 'Every two weeks',
        pricePerMonth: 299,
        visitsPerMonth: 2,
        visits: '2 visits a month',
        fits: 'Studios and one-bedroom condos',
        includes: ['Regular clean every visit', 'Same cleaner when we can', 'Skip a visit with 48 hours\' notice'],
        accent: 'mil-bg-m-1',
    },
    {
        id: 'weekly',
        name: 'Weekly',
        pricePerMonth: 649,
        visitsPerMonth: 4,
        visits: '4 visits a month',
        fits: 'Up to 2 bedrooms and 2 bathrooms',
        includes: ['Regular clean every visit', 'Inside fridge or oven once a month', 'Same cleaner when we can'],
        accent: 'mil-bg-a-2',
    },
    {
        id: 'weekly-family',
        name: 'Weekly, family home',
        pricePerMonth: 899,
        visitsPerMonth: 4,
        visits: '4 visits a month',
        fits: '3 bedrooms or more, townhouses and houses',
        includes: ['One deep clean and three regular each month', 'Add-ons included', 'Priority on weekend slots'],
        accent: 'mil-bg-a-1',
    },
];
