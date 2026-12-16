/**
 * Every business fact the site states lives here, so a number can't say one
 * thing in the hero and another in the footer.
 *
 * Values wrapped in [square brackets], and anything listed in `unconfirmed`,
 * are placeholders. Replace them with real, provable facts before launch.
 */

export const site = {
    name: 'Cleaningus',
    /** Cleaningus is the operating name of this company. Confirm the trade name is registered before launch. */
    legalName: 'Workbelt Automation Inc.',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://cleaningus.zone',
    tagline: 'Dirty condo? We don\'t judge.',
    description:
        'Condo cleaning in Downtown Vancouver only. Yaletown, Coal Harbour, the West End and Gastown. Regular, deep, after-party and move-out cleans, booked online in minutes.',

    phone: {
        display: '1 (877) 235-0829',
        href: 'tel:+18772350829',
        note: 'Toll-free',
    },
    email: 'info@cleaningus.zone',
    hours: 'Monday to Sunday, 8am to 8pm',
    /** No street address on purpose: we come to you. City and region are used for structured data and the legal pages. */
    address: {
        city: 'Vancouver',
        region: 'BC',
        country: 'CA',
    },

    /** The only area we clean. Addresses outside these postal prefixes are turned away at booking. */
    serviceArea: {
        name: 'Downtown Vancouver',
        postalPrefixes: ['V6B', 'V6C', 'V6E', 'V6G', 'V6Z'],
        latitude: 49.2827,
        longitude: -123.1207,
    },
    serviceAreas: ['Downtown Vancouver'],
    neighbourhoods: ['Yaletown', 'Coal Harbour', 'West End', 'Gastown', 'Crosstown', 'the Downtown core'],

    firstCleanDiscountPercent: 20,
    reCleanWindowHours: 24,
    cancellationNoticeHours: 24,
    bookingWindowDays: 90,

    /** Tawk.to direct chat link. Set NEXT_PUBLIC_TAWK_CHAT_URL to override; empty string hides the chat button. */
    chatUrl: process.env.NEXT_PUBLIC_TAWK_CHAT_URL ?? 'https://tawk.to/chat/69178ac2d46f6219570f8a93/1ja1vc20j',

    social: {
        instagram: '',
        facebook: '',
        tiktok: '',
    },
} as const;

/**
 * Claims we'd like to make but can't until they're true and documented.
 * Components check these flags and stay quiet about anything still false.
 */
export const verifiedClaims = {
    insured: true,
    workSafeBC: false,
    backgroundChecked: true,
    ecoProducts: false,
    googleRating: null as null | { rating: number; count: number; url: string },
};

export interface Review {
    name: string;
    city: string;
    /** Only with the customer's written permission. Without one, initials are shown. */
    photo: string | null;
    service: string;
    text: string;
    /** Where the customer posted it (Google, Facebook...). Required: we only show reviews we can link to. */
    sourceUrl: string;
}

/** Real reviews only, each copied with the customer's written permission. The section hides while empty. */
export const reviews: Review[] = [];
