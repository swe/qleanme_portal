import type { CleaningId } from '@/lib/pricing';
import type { FaqItem } from './faq';
import { site } from './site';

export interface AreaContent {
    slug: string;
    /** Neighbourhood name, as locals say it. */
    name: string;
    metaDescription: string;
    intro: string[];
    /** Streets, parks and pockets inside the neighbourhood, one line each. General public knowledge, not claims about our history. */
    spots: { name: string; note: string }[];
    /** Practical things worth knowing when booking a condo clean here. Advice only. */
    tips: { title: string; text: string }[];
    /** One line per service, written for this neighbourhood. */
    cleans: Record<CleaningId, string>;
    faq: FaqItem[];
}

const accessFaq: FaqItem = {
    q: 'My building has a concierge and a fob. What do you need?',
    a: "Your unit number, any buzzer code, and whatever the front desk needs to let us up: a name on a list, a fob left with them, or a quick call from you. Put it in the notes and we'll confirm it the day before.",
};

const parkingTip = {
    title: 'Visitor parking',
    text: "Downtown parking isn't free and we know it. If there's no free spot, we'll tell you first and only add the actual cost with your OK.",
};

const areaList: AreaContent[] = [
    {
        slug: 'yaletown',
        name: 'Yaletown',
        metaDescription:
            'Condo and loft cleaning in Yaletown, Vancouver. Regular, deep, after-party and move-out cleans, booked online in minutes. Downtown only.',
        intro: [
            "Brick lofts, glass towers, a patio on every corner. Yaletown knows how to have a good time, and the condo usually pays for it on Sunday.",
            "Exposed brick and concrete look great until the dust settles into every ledge. Open-plan lofts show every crumb. We clean them like we mean it, and we don't ask what happened.",
        ],
        spots: [
            { name: 'Mainland and Hamilton', note: 'Converted warehouse lofts above the restaurants.' },
            { name: 'Pacific Boulevard', note: 'Towers along the seawall and False Creek.' },
            { name: 'Roundhouse', note: 'Condos around the community centre and the Canada Line.' },
            { name: 'David Lam Park', note: 'Waterfront towers next to the park.' },
        ],
        tips: [
            {
                title: 'Loft ceilings',
                text: "We clean what we can safely reach, up to about 2 metres. Exposed ducts way up high stay your landlord's problem.",
            },
            {
                title: 'Concrete floors',
                text: "Polished concrete hates the wrong product. Tell us what's on your floors in the notes and we'll treat them right.",
            },
            parkingTip,
        ],
        cleans: {
            regular: 'Keep the loft looking like the listing photos, every week or two.',
            deep: 'For the grout, the vents and the brick ledges nobody has touched since you moved in.',
            'after-party': 'The patio crowd came back to yours. We handle the glasses, the floors and the evidence.',
            move: 'Handing back a Yaletown loft? We get the deposit-shaped spots inside the oven and cabinets.',
        },
        faq: [
            accessFaq,
            {
                q: 'Do you clean lofts with high ceilings?',
                a: "Yes. We clean everything we can safely reach, up to about 2 metres. Anything higher, like exposed ducts, isn't part of a clean.",
            },
        ],
    },
    {
        slug: 'coal-harbour',
        name: 'Coal Harbour',
        metaDescription:
            'Condo cleaning in Coal Harbour, Vancouver: glass towers, ocean views, zero chores. Regular, deep, after-party and move-out cleans, booked online.',
        intro: [
            "Floor-to-ceiling glass, mountains outside, fingerprints everywhere inside. Coal Harbour condos are built to be looked at, so they show everything.",
            "You bought the view. We make sure nothing gets between you and it. Concierge, fob, visitor parking: tell us how your building works and we'll play by its rules.",
        ],
        spots: [
            { name: 'Harbour Green', note: 'Towers along the waterfront park and the seawall.' },
            { name: 'Bayshore', note: 'Condos between the marina and Stanley Park.' },
            { name: 'Cardero and Broughton', note: 'Quieter towers on the west edge.' },
            { name: 'Burrard Landing', note: 'Towers by the convention centre.' },
        ],
        tips: [
            {
                title: 'Inside windows',
                text: 'Glass walls are the whole point here. Add "Inside windows" in the calculator and the view gets the attention it deserves.',
            },
            {
                title: 'Concierge buildings',
                text: 'Put the name the desk needs on file and any fob details in the notes. Nobody wants to be stuck in the lobby.',
            },
            parkingTip,
        ],
        cleans: {
            regular: 'Keep a condo this nice looking this nice, without lifting a finger.',
            deep: 'Tracks, sills, grout and the tops of things. The bits the view distracts you from.',
            'after-party': 'Hosted the fireworks crowd? We get the place back to the view, not the night before.',
            move: 'Listing or leaving? We clean it empty, inside every cabinet, ready for the walk-through.',
        },
        faq: [
            accessFaq,
            {
                q: 'Do you clean the outside of the windows?',
                a: "No. We clean the inside of windows as an extra. The outside of a tower is the building's job, with ropes and a lot more insurance.",
            },
        ],
    },
    {
        slug: 'west-end',
        name: 'West End',
        metaDescription:
            'Condo and apartment cleaning in the West End, Vancouver: Davie Village, Denman and English Bay. Regular, deep, after-party and move-out cleans, booked online.',
        intro: [
            "Davie on a Saturday, English Bay on a Sunday, your apartment on... never. The West End has the best nights in the city and some of its most lived-in condos.",
            "Older low-rises next to towers, compact kitchens, a bathroom that works very hard. We clean small places with big personalities, and we've heard every excuse.",
        ],
        spots: [
            { name: 'Davie Village', note: 'Towers and walk-ups around the rainbow crosswalks.' },
            { name: 'Denman Street', note: 'Apartments between English Bay and Coal Harbour.' },
            { name: 'English Bay', note: 'Beach-side towers and older low-rises.' },
            { name: 'Nelson Park', note: 'Quieter streets of low-rise buildings.' },
        ],
        tips: [
            {
                title: 'Older buildings',
                text: 'Original tile, old radiators, quirky plumbing. Mention anything delicate in the notes so your cleaner turns up knowing.',
            },
            {
                title: 'No elevator?',
                text: 'Walk-ups are fine. We carry our gear up. Just tell us which floor so nobody is surprised.',
            },
            parkingTip,
        ],
        cleans: {
            regular: 'Small place, busy life. We keep it date-ready.',
            deep: 'For the grout and the dust behind the radiator. The morning-after reset.',
            'after-party': 'Pride weekend, a birthday, a Tuesday. Whatever happened on Davie stays on Davie.',
            move: 'Moving out of a West End walk-up? We clean it top to bottom, inside everything.',
        },
        faq: [
            accessFaq,
            {
                q: 'My building has no elevator. Is that a problem?',
                a: "No. We carry everything up. Tell us the floor and any buzzer code in the notes and we'll be fine.",
            },
        ],
    },
    {
        slug: 'gastown',
        name: 'Gastown',
        metaDescription:
            'Loft and condo cleaning in Gastown, Vancouver. Heritage brick, cobblestones, clean floors. Regular, deep, after-party and move-out cleans, booked online in minutes.',
        intro: [
            "Cobblestones, cocktail bars and heritage lofts with more character than square footage. Gastown homes are cool. They're also dusty, drafty and very honest about it.",
            "Old brick sheds. Big windows collect city grime. Wood floors remember every party. We clean the lot and leave the character where it is.",
        ],
        spots: [
            { name: 'Water Street', note: 'Heritage lofts above the shops and the steam clock.' },
            { name: 'Cordova Street', note: 'Converted warehouses and newer condos.' },
            { name: 'Maple Tree Square', note: 'Loft buildings around the square.' },
            { name: 'Waterfront', note: 'Condos near the station and the harbour.' },
        ],
        tips: [
            {
                title: 'Check your postal code',
                text: `We clean postal codes starting ${site.serviceArea.postalPrefixes.join(', ')}. Parts of Gastown's east side fall outside that. If yours does, email us and ask anyway.`,
            },
            {
                title: 'Heritage floors',
                text: 'Old wood and original tile get gentle products. Tell us what you have in the notes.',
            },
            parkingTip,
        ],
        cleans: {
            regular: 'Keep the loft cool and the floors clean.',
            deep: 'Brick dust, window grime and the corners the cobblestones tracked in.',
            'after-party': 'The bar crawl ended at your loft. We pick up where the night left off.',
            move: 'Leaving a Gastown loft? Inside the oven, fridge and every cabinet, done.',
        },
        faq: [
            accessFaq,
            {
                q: 'Is all of Gastown covered?',
                a: `Most of it. We clean postal codes starting ${site.serviceArea.postalPrefixes.join(', ')}. If yours starts with something else, email ${site.email} and we'll tell you straight.`,
            },
        ],
    },
    {
        slug: 'crosstown',
        name: 'Crosstown',
        metaDescription:
            'Condo cleaning in Crosstown, Vancouver, between Gastown, Yaletown and the stadiums. Regular, deep, after-party and move-out cleans, booked online.',
        intro: [
            "Wedged between Gastown, Yaletown and the stadiums, Crosstown is tower life with game-night energy. The condo hosts the pre-game. Then it hosts the after-party.",
            "Compact one-beds, busy kitchens, a balcony that has seen things. We get in, clean it properly and get out before kickoff.",
        ],
        spots: [
            { name: 'Library Square', note: 'Towers around the central library.' },
            { name: 'Stadium District', note: 'Condos near BC Place and Rogers Arena.' },
            { name: 'International Village', note: 'Towers above the mall, near Chinatown.' },
            { name: 'Victory Square', note: 'Older buildings and newer condos on the Gastown edge.' },
        ],
        tips: [
            {
                title: 'Game days',
                text: 'Traffic around the stadiums gets wild. Pick an earlier slot on game days, or just book us for the morning after.',
            },
            {
                title: 'Balconies',
                text: "We clean inside your home. If the balcony needs love, tell us what's out there and we'll say if we can help.",
            },
            parkingTip,
        ],
        cleans: {
            regular: 'Clean condo before the game, clean condo after the game.',
            deep: 'For when the pre-games have piled up.',
            'after-party': 'Game night went to overtime. We clear the cans, the chip crumbs and the sticky floor.',
            move: 'Handing over a Crosstown one-bed? Walk-through ready, inside everything.',
        },
        faq: [
            accessFaq,
            {
                q: 'Can you come the morning after a game?',
                a: `Yes. Book any day from tomorrow to ${site.bookingWindowDays} days out. Morning slots go fast after a big night, so book early.`,
            },
        ],
    },
    {
        slug: 'downtown-core',
        name: 'Downtown core',
        metaDescription:
            'Condo cleaning in the Downtown Vancouver core: Granville, Robson and the Beach District. Regular, deep, after-party and move-out cleans, booked online in minutes.',
        intro: [
            "Granville at midnight, Robson at noon, a tower somewhere above both. Downtown living is fast and loud, and nobody moved here to spend Saturday scrubbing a shower.",
            "Studios, one-beds, two-beds with a den you call an office. If it's a condo and it's downtown, it's ours.",
        ],
        spots: [
            { name: 'Granville Street', note: 'Towers above the entertainment district.' },
            { name: 'Robson and Burrard', note: 'Condos in the middle of everything.' },
            { name: 'Beach District', note: 'Newer towers by the Granville Bridge and False Creek.' },
            { name: 'Downtown South', note: 'Condos between Granville and Yaletown.' },
        ],
        tips: [
            {
                title: 'In a hurry?',
                text: 'Pick two cleaners in the calculator and we\'re done in about half the time. Handy before a viewing or a flight.',
            },
            {
                title: 'Unit number and buzzer',
                text: "Every condo needs a unit number in the calculator, and a buzzer code helps if the concierge isn't at the desk.",
            },
            parkingTip,
        ],
        cleans: {
            regular: 'The easy one for tower life: same checklist, no thinking.',
            deep: 'For the vents and window tracks you stopped noticing months ago.',
            'after-party': 'After Granville, the party moved upstairs. We make it look like it never did.',
            move: 'Book the elevator, book us, hand over the keys.',
        },
        faq: [
            accessFaq,
            {
                q: 'Can you get it done faster?',
                a: 'Yes. Pick two cleaners in the calculator. Two people finish in about half the time, for 15% more on the clean itself. Extras cost the same either way.',
            },
        ],
    },
];

export const areas = areaList;

export function areaBySlug(slug: string): AreaContent | undefined {
    return areaList.find((area) => area.slug === slug);
}

export function areaPath(area: AreaContent): string {
    return `/areas/${area.slug}`;
}
