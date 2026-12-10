import type { CleaningId } from '@/lib/pricing';
import { site } from './site';

export interface ServiceContent {
    id: CleaningId;
    path: string;
    metaTitle: string;
    metaDescription: string;
    heroTitle: string;
    heroTitleEnd: string;
    intro: string[];
    goodFor: string[];
    rooms: { name: string; items: string[] }[];
    notIncluded: string;
    visit: { title: string; text: string }[];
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
        metaTitle: 'Regular house cleaning in Port Moody, Coquitlam and Vancouver',
        metaDescription:
            'Weekly or bi-weekly home cleaning across Metro Vancouver. Tax-included price, supplies included, book online in a minute.',
        heroTitle: 'Regular',
        heroTitleEnd: 'cleaning',
        intro: [
            'This is the one most people book every week or two. We go through the whole place, kitchen and bathrooms get the most time, and you come home to it done.',
            'It works best when the place is already in decent shape. If it\'s been a few months, start with a deep clean and switch to regular after.',
        ],
        goodFor: ['Busy weeks', 'Condos and apartments', 'Keeping on top of things', 'Before guests arrive'],
        rooms: [
            { name: 'Kitchen', items: kitchenBasics },
            { name: 'Bathrooms', items: bathroomBasics },
            { name: 'Bedrooms and living areas', items: roomBasics },
        ],
        notIncluded:
            'Inside the fridge, oven and windows are add-ons. Laundry, dishes piled in the sink and anything above about 2 metres aren\'t part of a regular clean.',
        visit: [
            { title: 'You book', text: 'Pick your home size and a time. The price includes tax and doesn\'t change.' },
            { title: 'We confirm', text: 'The day before, we check access details and anything special.' },
            { title: 'We clean', text: 'We bring the supplies and text when we\'re on the way.' },
            { title: 'You check', text: `Something missed? Tell us within ${site.reCleanWindowHours} hours and we come back.` },
        ],
    },
    deep: {
        id: 'deep',
        path: '/deep',
        metaTitle: 'Deep cleaning in Port Moody, Coquitlam, Burnaby and Vancouver',
        metaDescription:
            'A top-to-bottom deep clean for homes in Metro Vancouver: baseboards, grout, vents, inside windows. Upfront price, book online.',
        heroTitle: 'Deep',
        heroTitleEnd: 'cleaning',
        intro: [
            'A deep clean is a regular clean plus everything that usually gets skipped: baseboards, door frames, switches, vents, grout, the tops of things. It takes longer and costs more, and it\'s worth it once or twice a year.',
            'Book one if it\'s been a while, after a renovation dust-up, or just because spring finally showed up.',
        ],
        goodFor: ['First clean with us', 'Spring or fall reset', 'After a busy season', 'Before a regular schedule'],
        rooms: [
            { name: 'Kitchen', items: [...kitchenBasics, 'Cabinet fronts degreased', 'Stovetop and range hood'] },
            { name: 'Bathrooms', items: [...bathroomBasics, 'Grout and tile scrubbed', 'Soap scum and limescale'] },
            {
                name: 'Every room',
                items: ['Baseboards and door frames', 'Light switches and handles', 'Vents and window sills', 'Under and behind light furniture'],
            },
        ],
        notIncluded:
            'Inside the fridge and oven are add-ons. We don\'t do carpet shampooing, mould remediation or post-construction debris.',
        visit: [
            { title: 'You book', text: 'Tell us the size of the place. Deep cleans are priced by the work involved.' },
            { title: 'We confirm', text: 'We ask about problem spots so we bring the right products.' },
            { title: 'We clean', text: 'Usually a few hours. For bigger homes we send two people.' },
            { title: 'You check', text: `Walk through it. If something isn't right, tell us within ${site.reCleanWindowHours} hours and we fix it.` },
        ],
    },
    move: {
        id: 'move',
        path: '/moving',
        metaTitle: 'Move-out and move-in cleaning in Metro Vancouver',
        metaDescription:
            'Move-out cleaning for tenants and owners in Port Moody, Coquitlam, Burnaby, Vancouver and nearby. Inside cabinets, oven and fridge included. Tax-included price.',
        heroTitle: 'Move in/out',
        heroTitleEnd: 'cleaning',
        intro: [
            'Moving is enough work already. We clean the empty place properly, inside cabinets, inside the oven and fridge, every surface, so you can hand over the keys or move in without thinking about it.',
            'Book it for after the movers leave. An empty place is faster to clean and nothing gets missed behind boxes.',
        ],
        goodFor: ['Getting your deposit back', 'Selling or listing', 'Moving into a new place', 'Between tenants'],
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
            { title: 'You book', text: 'Pick the day after your movers. We\'ll work around the elevator booking.' },
            { title: 'We confirm', text: 'We sort out keys or a lockbox with you or your property manager.' },
            { title: 'We clean', text: 'Top to bottom, inside everything. Most places take half a day.' },
            { title: 'You check', text: `If the landlord flags anything within ${site.reCleanWindowHours} hours, we come back and fix it.` },
        ],
    },
};
