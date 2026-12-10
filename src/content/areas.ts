import { site } from './site';

export interface AreaContent {
    slug: string;
    city: (typeof site.serviceAreas)[number];
    metaDescription: string;
    intro: string[];
    neighbourhoods: string[];
    /** One practical note about cleaning homes in this city. */
    localNote: { title: string; text: string };
}

const areaList: AreaContent[] = [
    {
        slug: 'port-moody',
        city: 'Port Moody',
        metaDescription:
            'Home cleaning in Port Moody: regular, deep and move-out cleans for condos, townhouses and houses. See your price with tax included and book online.',
        intro: [
            `Port Moody is home. Our office is on ${site.address.street.replace(/^\d+\s+/, '')}, so a clean in Suter Brook or up on Heritage Mountain is a short drive for us.`,
            'Most of what we clean here is condos around the inlet and townhouses on the hillsides. Both get the same checklist and the same fixed price you see in the calculator.',
        ],
        neighbourhoods: ['Suter Brook', 'Newport Village', 'Klahanie', 'Moody Centre', 'Heritage Mountain', 'College Park'],
        localNote: {
            title: 'Hillside townhouses',
            text: 'Three floors and a lot of stairs. Pick "Townhouse" in the calculator and the price accounts for it, so nobody is surprised on the day.',
        },
    },
    {
        slug: 'coquitlam',
        city: 'Coquitlam',
        metaDescription:
            'House and condo cleaning in Coquitlam, from Burke Mountain to Maillardville. Fixed prices with tax included, book online in a minute.',
        intro: [
            'Coquitlam is next door, and it has a bit of everything: new towers by the SkyTrain, family houses on Westwood Plateau, and brand-new builds on Burke Mountain.',
            'New-build homes collect a surprising amount of construction dust in the first year. A deep clean once, then regular visits, usually keeps it under control.',
        ],
        neighbourhoods: ['Burke Mountain', 'Westwood Plateau', 'Coquitlam Centre', 'Maillardville', 'Burquitlam', 'Ranch Park'],
        localNote: {
            title: 'Big family homes',
            text: 'Count every room you want cleaned, including a den or a rec room, so the price covers the whole house and the cleaner books enough time.',
        },
    },
    {
        slug: 'burnaby',
        city: 'Burnaby',
        metaDescription:
            'Condo and house cleaning in Burnaby: Metrotown, Brentwood, Edmonds and the Heights. Fixed, tax-included prices and online booking.',
        intro: [
            'A lot of Burnaby lives in towers now, around Metrotown, Brentwood and Lougheed. We know the routine: concierge sign-in, visitor parking, elevator bookings for a move-out.',
            'Tell us how to get in when you book and we handle the rest. If the building charges for parking, we tell you first.',
        ],
        neighbourhoods: ['Metrotown', 'Brentwood', 'Lougheed', 'Edmonds', 'Burnaby Heights', 'Capitol Hill'],
        localNote: {
            title: 'Move-outs in towers',
            text: 'Most strata buildings want the elevator booked for a move-out clean. Book it for the same time as your clean and add the details in the notes.',
        },
    },
    {
        slug: 'vancouver',
        city: 'Vancouver',
        metaDescription:
            'Home cleaning in Vancouver: Kitsilano, Mount Pleasant, Yaletown, Kerrisdale, East Van and more. See your price, tax included, and book online.',
        intro: [
            'From a West End studio to a Kerrisdale house, the price depends on your home, not on the postal code. The calculator shows it before you book.',
            'Older Vancouver homes have their quirks: radiators, original wood floors, basement suites. Mention them in the notes and the cleaner comes prepared.',
        ],
        neighbourhoods: ['Kitsilano', 'Mount Pleasant', 'Yaletown', 'West End', 'Kerrisdale', 'East Vancouver'],
        localNote: {
            title: 'Rainy season floors',
            text: 'From October to April, entryways take a beating. Ask for extra time on the floors in the notes, or add a deep clean once the rain stops.',
        },
    },
    {
        slug: 'richmond',
        city: 'Richmond',
        metaDescription:
            'Home cleaning in Richmond, from Steveston to City Centre. Regular, deep and move-out cleans at a fixed price with tax included.',
        intro: [
            'Richmond is a drive across the river for us, so booking a few days ahead gives you the best choice of times.',
            'We clean towers near the Canada Line, townhouses in Terra Nova and houses out toward Steveston, with the same checklist everywhere.',
        ],
        neighbourhoods: ['City Centre', 'Steveston', 'Terra Nova', 'Thompson', 'Broadmoor', 'Hamilton'],
        localNote: {
            title: 'Airbnb turnovers',
            text: 'Close to the airport means a lot of short-term rentals. Turn on "Airbnb" in the calculator and an extra bathroom costs less.',
        },
    },
    {
        slug: 'surrey',
        city: 'Surrey',
        metaDescription:
            'House and townhouse cleaning in Surrey: Fleetwood, Guildford, Cloverdale, South Surrey and City Centre. Fixed prices with tax included.',
        intro: [
            'Surrey is the farthest city we cover, and it is a big one. Booking a few days ahead gives you the best choice of times.',
            'Most Surrey homes we clean are houses and townhouses with more rooms than a downtown condo. The calculator prices by size, so a bigger home costs more, and a small one doesn\'t.',
        ],
        neighbourhoods: ['Fleetwood', 'Guildford', 'City Centre', 'Cloverdale', 'South Surrey', 'Newton'],
        localNote: {
            title: 'Basement suites',
            text: 'If you want the suite done too, count its rooms in the calculator. If it is rented out, the tenant needs to agree and be there to let us in.',
        },
    },
];

export const areas = areaList;

export function areaBySlug(slug: string): AreaContent | undefined {
    return areaList.find((area) => area.slug === slug);
}

export function areaPath(area: AreaContent): string {
    return `/areas/${area.slug}`;
}
