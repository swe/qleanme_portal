import type { CleaningId } from '@/lib/pricing';
import type { FaqItem } from './faq';
import { site } from './site';

export interface ServiceContent {
    id: CleaningId;
    path: string;
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroTitleEnd: string;
    /** One line under the page headline, before the starting price. */
    tagline: string;
    intro: string[];
    goodFor: string[];
    rooms: { name: string; items: string[] }[];
    notIncluded: string;
    visit: { title: string; text: string }[];
    /** What to do before we arrive. */
    prep: string[];
    faq: FaqItem[];
    sample?: CleaningSample;
}

export interface CleaningSample {
    before: string;
    after: string;
    alt: string;
    caption: string;
}

export const moveOutSample: CleaningSample = {
    before: '/img/samples/move-out-before.jpg',
    after: '/img/samples/move-out-after.jpg',
    alt: 'Empty condo living room after a move-out clean',
    caption: 'A one-bedroom condo, before and after a move-out clean. Drag the handle to compare.',
};

const kitchenBasics = ['Counters and backsplash wiped', 'Sink and taps scrubbed', 'Outside of appliances and cabinets', 'Floor vacuumed and mopped'];
const bathroomBasics = ['Toilet, sink and tub or shower disinfected', 'Mirrors and glass', 'Counters wiped', 'Floor mopped'];
const roomBasics = ['Dusting of reachable surfaces', 'Floors vacuumed and mopped', 'Beds made (fresh sheets if you leave them out)', 'Trash out'];

export const services: Record<CleaningId, ServiceContent> = {
    regular: {
        id: 'regular',
        path: '/regular',
        metaTitle: 'Regular condo cleaning in Downtown Vancouver',
        metaDescription:
            'Regular condo cleaning in Downtown Vancouver: Yaletown, Coal Harbour, the West End and Gastown. One-off or on repeat, supplies included, booked online.',
        heroTitle: 'Regular',
        heroTitleEnd: 'cleaning',
        tagline: 'Quick, regular, no strings attached.',
        intro: [
            'For when life gets busy and cleaning keeps getting pushed to next weekend. We keep your condo date-ready without getting in the way.',
            'We go through the whole place, with the kitchen and bathrooms getting the most time. You come home to it done.',
            'It works best when your place is already in decent shape. If it\'s been a few months, start with a deep clean, then switch to regular and keep it that way.',
        ],
        goodFor: ['Busy weeks', 'Having people over', 'Staying on top of things', 'The morning after'],
        rooms: [
            { name: 'Kitchen', items: kitchenBasics },
            { name: 'Bathrooms', items: bathroomBasics },
            { name: 'Bedrooms and living areas', items: roomBasics },
        ],
        notIncluded:
            'Inside the fridge, oven and windows, laundry and dishes are extras you can add. Anything above about 2 metres isn\'t part of a regular clean.',
        visit: [
            { title: 'You book', text: 'Pick your condo size, a time and how many cleaners. You see the full price, GST included, before you pay.' },
            { title: 'We confirm', text: 'The day before, we check how to get in and anything we should know.' },
            { title: 'We clean', text: 'We bring the supplies and text when we\'re on the way.' },
            { title: 'You check', text: `Something missed? Tell us within ${site.reCleanWindowHours} hours and we'll come back.` },
        ],
        prep: ['Put away valuables, papers and anything fragile', 'Clear counters and floors so we can get to them', 'Leave access details: concierge, key or lockbox code', 'Tell us about pets, alarms or anything we should avoid'],
        faq: [
            {
                q: 'How often should I book?',
                a: 'Whenever suits you. Some people book once, some book every couple of weeks. Want it weekly or every two weeks? Call, email or use the contact form and we\'ll set up a repeat schedule at the regular price.',
            },
            {
                q: 'Do I need to be home?',
                a: "No. Leave a key with the concierge or a lockbox code in the notes, and we'll text when we're on the way.",
            },
            {
                q: 'Do I need to supply anything?',
                a: 'No, we bring the supplies, and they\'re included in your price. If there\'s a surface or product we should avoid, put it in the notes.',
            },
            {
                q: 'Can I add the oven, fridge or windows?',
                a: 'Yes. Tick them under the extras in the calculator and your price updates straight away.',
            },
        ],
    },
    deep: {
        id: 'deep',
        path: '/deep',
        metaTitle: 'Deep condo cleaning in Downtown Vancouver',
        metaDescription:
            'Deep cleaning for Downtown Vancouver condos: baseboards, grout, vents and everything a regular clean skips. See your price and book online.',
        heroTitle: 'Deep',
        heroTitleEnd: 'cleaning',
        tagline: 'For the spots you\'ve been pretending not to notice.',
        intro: [
            'When things have gone a little too far. We get into the spots you\'ve been pretending not to notice.',
            'A deep clean is a regular clean plus everything that usually gets skipped: baseboards, door frames, switches, vents, grout and the tops of things. It takes longer and costs more, and it\'s worth doing once or twice a year.',
            'It\'s also a good first clean with us. We get your place to a proper starting point, and every regular visit after that is easier. Book one if it\'s been a while, after a renovation, or just because spring finally showed up.',
        ],
        goodFor: ['Your first clean with us', 'A spring or fall reset', 'After a busy season', 'Before a regular schedule'],
        rooms: [
            { name: 'Kitchen', items: [...kitchenBasics, 'Cabinet fronts degreased', 'Stovetop and range hood'] },
            { name: 'Bathrooms', items: [...bathroomBasics, 'Grout and tile scrubbed', 'Soap scum and limescale'] },
            {
                name: 'Every room',
                items: ['Baseboards and door frames', 'Light switches and handles', 'Vents and window sills', 'Under and behind light furniture'],
            },
        ],
        notIncluded:
            'Inside the fridge and oven are extras. We don\'t do carpet shampooing, mould remediation or post-construction debris.',
        visit: [
            { title: 'You book', text: 'Tell us the size of the place. Deep cleans are priced by the work involved.' },
            { title: 'We confirm', text: 'We ask about problem spots so we bring the right products.' },
            { title: 'We clean', text: 'Usually a few hours. Pick two cleaners and it takes about half as long.' },
            { title: 'You check', text: `Walk through it. If something isn't right, tell us within ${site.reCleanWindowHours} hours and we'll fix it.` },
        ],
        prep: ['Put away valuables, papers and anything fragile', 'Clear counters and floors so we can get to them', 'Leave access details: concierge, key or lockbox code', 'Tell us about pets, alarms or anything we should avoid', 'Point out problem spots in the notes so we bring the right products'],
        faq: [
            {
                q: 'Should I book a deep clean or a regular one?',
                a: "If it's your first clean with us, it's been a few months, or you've started noticing baseboards, grout and vents, go deep. If your place is in decent shape and you want to keep it that way, regular is enough.",
            },
            {
                q: 'How long does a deep clean take?',
                a: 'Usually a few hours with one cleaner. Pick two cleaners in the calculator and it takes about half as long.',
            },
            {
                q: 'Is the inside of the fridge and oven included?',
                a: "They're extras. Tick them in the calculator if you want them done.",
            },
            {
                q: 'Do you do carpet shampooing or mould?',
                a: "No. We don't do carpet shampooing, mould remediation or post-construction debris.",
            },
        ],
    },
    'after-party': {
        id: 'after-party',
        path: '/after-party',
        metaTitle: 'After-party condo cleaning in Downtown Vancouver',
        metaDescription:
            'After-party cleaning for Downtown Vancouver condos: a full deep clean plus the cups, bottles, sticky floors and everything else the night left behind. See your price and book online.',
        heroTitle: 'After-party',
        heroTitleEnd: 'cleaning',
        tagline: 'What happens at your party stays at your party.',
        intro: [
            'Great night. Rough morning. The cups are everywhere, the floor is sticky and something happened to the bathroom. Go get brunch. We\'ve got it.',
            'An after-party clean is a full deep clean with the party taken care of first: cups, cans and bottles gathered up, trash and recycling out, spills and sticky surfaces scrubbed, and the bathroom brought back to life.',
            'We don\'t ask questions and we don\'t tell stories. What happens at your party stays at your party.',
        ],
        goodFor: ['The morning after', 'Birthdays and house parties', 'Game nights that went long', 'Before the landlord drops by'],
        rooms: [
            {
                name: 'The party',
                items: ['Cups, cans and bottles gathered up', 'Trash and recycling taken out', 'Spills and sticky surfaces scrubbed', 'Sticky floors mopped twice if they need it'],
            },
            { name: 'Kitchen and bathrooms', items: [...kitchenBasics.slice(0, 3), 'Cabinet fronts degreased', 'Toilet, sink and shower disinfected', 'Grout and tile scrubbed'] },
            {
                name: 'Every room',
                items: ['Baseboards and door frames', 'Light switches and handles', 'Vents and window sills', 'Under and behind light furniture'],
            },
        ],
        notIncluded:
            'Dishes, inside the fridge and oven, and fresh sheets are extras. We don\'t clean up anything dangerous, hazardous or biological beyond normal bathroom cleaning, and we don\'t remove carpet stains that need shampooing.',
        visit: [
            { title: 'You book', text: 'Pick the size of your place and a time. Same price as a deep clean, so no party tax.' },
            { title: 'We confirm', text: 'We check how to get in. You can stay in bed, or leave a fob with the concierge.' },
            { title: 'We clean', text: 'Party debris first, then a full deep clean. Pick two cleaners and it takes about half as long.' },
            { title: 'You check', text: `If something got missed, tell us within ${site.reCleanWindowHours} hours and we'll come back and fix it.` },
        ],
        prep: ['Put away valuables, cash and anything fragile', 'Let us know about broken glass so we bring the right gear', 'Leave access details: concierge, key or lockbox code', 'Tell us about pets, alarms or anything we should avoid', 'Anything you want kept, like leftovers or bottles with something in them, put it aside'],
        faq: [
            {
                q: 'How is this different from a deep clean?',
                a: 'It costs the same and includes everything in a deep clean. We just start with the party: cups, bottles, trash, spills and sticky floors, then do the deep clean on top.',
            },
            {
                q: 'How soon after the party can you come?',
                a: 'As soon as tomorrow. Pick the earliest date and time in the calculator that suits you.',
            },
            {
                q: 'Will you do the dishes?',
                a: 'Yes, if you add them. Tick "Dishes done" under the extras in the calculator.',
            },
            {
                q: 'Do I need to be home?',
                a: "No. Leave a key with the concierge or a lockbox code in the notes, and we'll text when we're on the way.",
            },
        ],
    },
    move: {
        id: 'move',
        path: '/moving',
        metaTitle: 'Move-out and move-in condo cleaning in Downtown Vancouver',
        metaDescription:
            'Move-out and move-in cleaning for Downtown Vancouver condos. Inside cabinets, oven and fridge included, ready for the walk-through. See your price and book online.',
        heroTitle: 'Move in/out',
        heroTitleEnd: 'cleaning',
        tagline: 'It\'s not you, it\'s the lease.',
        intro: [
            'It\'s not you, it\'s the lease. New place or old place, leave the mess to us. You\'ve got enough boxes to deal with.',
            'We clean the empty place properly: inside the cabinets, inside the oven and fridge, every surface. You hand over the keys, or move in, without a second thought.',
            'Book it for after the movers leave. An empty place is faster to clean and nothing gets missed behind boxes. The oven and cabinets are the usual trouble spots at a walk-through, and they\'re on our checklist.',
        ],
        goodFor: ['Handing back the keys', 'Selling or listing', 'Moving into a new place', 'Between tenants'],
        rooms: [
            {
                name: 'Kitchen',
                items: ['Inside and outside every cabinet and drawer', 'Inside the oven and fridge', 'Stovetop, hood and backsplash', 'Sink, counters and floor'],
            },
            { name: 'Bathrooms', items: [...bathroomBasics, 'Inside vanity and cabinets', 'Grout and tile scrubbed'] },
            {
                name: 'Every room',
                items: ['Inside closets and on shelves', 'Baseboards, doors and frames', 'Switches, outlets and vents', 'Inside windows and sills'],
            },
        ],
        sample: moveOutSample,
        notIncluded:
            'The place needs to be empty. We don\'t move furniture, haul junk or repair walls. Wall washing is available if you ask ahead.',
        visit: [
            { title: 'You book', text: 'Pick the day after your movers. We\'ll work around your elevator booking.' },
            { title: 'We confirm', text: 'We sort out keys or a lockbox with you or your property manager.' },
            { title: 'We clean', text: 'Top to bottom, inside everything. Most places take half a day.' },
            { title: 'You check', text: `If the landlord flags anything within ${site.reCleanWindowHours} hours, tell us and we'll come back and fix it.` },
        ],
        prep: [
            'Empty the place, including the fridge and cupboards',
            'Take down anything on the walls',
            'Sort out keys or a lockbox with us or your property manager',
            'Book your building\'s elevator if it needs one, and tell us the time',
        ],
        faq: [
            {
                q: 'Should I book before or after the movers?',
                a: 'After. An empty place is faster to clean, and nothing gets missed behind boxes.',
            },
            {
                q: 'Does the place need to be empty?',
                a: "Yes. We don't move furniture or haul junk.",
            },
            {
                q: 'Will it pass my landlord\'s walk-through?',
                a: `We clean to a walk-through standard, including inside the oven, fridge and cabinets. If your landlord flags something within ${site.reCleanWindowHours} hours, tell us and we'll come back and fix it.`,
            },
            {
                q: 'Do you wash walls?',
                a: 'Wall washing is available if you ask ahead. Call or email us before you book and we\'ll sort it out.',
            },
        ],
    },
};
