/**
 * Every business fact the site states lives here, so a number can't say one
 * thing in the hero and another in the footer.
 *
 * Values wrapped in [square brackets], and anything listed in `unconfirmed`,
 * are placeholders. Replace them with real, provable facts before launch.
 */

export const site = {
    name: 'QleanMe',
    /** QleanMe is the operating name of this company. */
    legalName: 'Workbelt Automation Inc.',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://qlean.me',
    tagline: 'Home cleaning across Metro Vancouver.',
    description:
        'Regular, deep and move-out home cleaning in Port Moody, Coquitlam, Burnaby, Vancouver, Richmond and Surrey. See your price with tax included and book online in a minute.',

    phone: {
        display: '1 (877) 235-0829',
        href: 'tel:+18772350829',
        note: 'Toll-free',
    },
    email: 'support@qlean.me',
    hours: 'Monday to Sunday, 8am to 8pm',
    address: {
        street: '3012 Murray Street',
        city: 'Port Moody',
        region: 'BC',
        postalCode: 'V3H 2C5',
        country: 'CA',
        note: 'Office visits by appointment',
        latitude: 49.2793,
        longitude: -122.8437,
    },

    serviceAreas: ['Port Moody', 'Coquitlam', 'Burnaby', 'Vancouver', 'Richmond', 'Surrey'],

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
    insured: false,
    workSafeBC: false,
    backgroundChecked: false,
    ecoProducts: false,
    googleRating: null as null | { rating: number; count: number; url: string },
};

export interface Founder {
    id: string;
    name: string;
    role: string;
    photo: string | null;
    /** One line, shown on the card. */
    focus: string;
    /** A short paragraph in their own voice. Draft; the founder should rewrite it. */
    note: string;
}

export const founders: Founder[] = [
    {
        id: 'visionary',
        name: '[Founder 1 name]',
        role: 'Co-founder, the visionary',
        photo: null,
        focus: 'Decides what "clean" means here, and doesn\'t let it slide.',
        note:
            'I started QleanMe after one too many bad experiences hiring cleaners myself. The quote changed on the day, the bathroom got a quick wipe, nobody followed up. I wanted a company I\'d actually trust with my own keys. So I spend my time on the small stuff: what the checklist says, how the team is trained, what happens when someone isn\'t happy.',
    },
    {
        id: 'technology',
        name: '[Founder 2 name]',
        role: 'Co-founder, technology',
        photo: null,
        focus: 'Built the price calculator and the booking system.',
        note:
            'Getting a cleaning quote shouldn\'t mean three phone calls and a callback that never comes. I built the calculator so you can see the real price for your place in under a minute, pick a time and be done. If something on the site is confusing or broken, that\'s on me, and I want to hear about it.',
    },
    {
        id: 'investor',
        name: '[Founder 3 name]',
        role: 'Co-founder, venture capital',
        photo: null,
        focus: 'Makes sure the numbers work for customers and for cleaners.',
        note:
            'I\'ve looked at a lot of service businesses, and the ones that last pay their people properly and don\'t play games with pricing. That\'s the deal here. We price honestly, we pay our cleaners fairly, and we grow at a pace that doesn\'t break either of those.',
    },
];

/** The founders section stays hidden until every founder has a real name. */
export const foundersReady = founders.every((founder) => !founder.name.startsWith('['));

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
