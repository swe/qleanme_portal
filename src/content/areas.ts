import type { CleaningId } from '@/lib/pricing';
import type { FaqItem } from './faq';
import { site } from './site';

export interface AreaContent {
    slug: string;
    city: (typeof site.serviceAreas)[number];
    metaDescription: string;
    intro: string[];
    neighbourhoods: { name: string; note: string }[];
    /** Practical things worth knowing when booking a clean in this city. Advice only, no claims about our history. */
    tips: { title: string; text: string }[];
    /** One line per service, written for this city. */
    cleans: Record<CleaningId, string>;
    faq: FaqItem[];
}

const street = site.address.street.replace(/^\d+\s+/, '');

const areaList: AreaContent[] = [
    {
        slug: 'port-moody',
        city: 'Port Moody',
        metaDescription:
            'Home cleaning in Port Moody: regular, deep and move-out cleans for condos, townhouses and houses. See your price, tax included, and book online.',
        intro: [
            `Port Moody is home base. Our office is on ${street}, so Suter Brook, Moody Centre and the climb up to Heritage Mountain are all a short drive for us.`,
            "The town is a bit of everything: condos and townhouses around the inlet, older character houses near Moody Centre, family homes up the hill. Plenty of floor plans, one calculator. Tell it what you've got and it does the maths.",
            "A lot of people here commute downtown on the SkyTrain or the West Coast Express, which leaves weekends as the only real window for cleaning. That's the window we're here to give back.",
        ],
        neighbourhoods: [
            { name: 'Suter Brook', note: 'Condo towers and townhomes beside Inlet Centre station.' },
            { name: 'Newport Village', note: 'Condos and townhomes along the inlet.' },
            { name: 'Klahanie', note: 'Townhomes and low-rise condos close to the water.' },
            { name: 'Moody Centre', note: 'Older character houses next to newer condos, near the station.' },
            { name: 'Heritage Mountain', note: 'Family houses and townhouses on the hillside.' },
            { name: 'College Park', note: 'Quiet residential streets, mostly houses and townhouses.' },
        ],
        tips: [
            {
                title: 'Hillside townhouses',
                text: 'Three storeys and a lot of stairs are normal up the hill. Choose "Townhouse" in the calculator and the price already accounts for it.',
            },
            {
                title: 'Newer buildings',
                text: "Concierge, fob access, a visitor parking process: put whatever your building uses in the notes. We'll confirm it with you the day before.",
            },
            {
                title: "Pets that don't love strangers",
                text: "Tell us in the notes. We'd rather plan around a nervous dog than meet one at the door.",
            },
        ],
        cleans: {
            regular: 'Condo, townhouse or house, we keep the weekly chores off your plate.',
            deep: "A solid first clean, especially if it's been a few months.",
            move: 'Between the hills and the strata rules, moving is enough. Leave the oven and cabinets to us.',
        },
        faq: [
            {
                q: 'Where are you based in Port Moody?',
                a: `Our office is at ${site.address.street}, ${site.address.city}. Visits are by appointment, so call or email before you drop by.`,
            },
            {
                q: 'I live up the hill. Does that cost more?',
                a: 'No. The price comes from your home, not where it sits. The calculator is the same in every city we cover.',
            },
            {
                q: 'How soon can someone come?',
                a: `The earliest date in the calculator is tomorrow, and you can book up to ${site.bookingWindowDays} days ahead. Pick a date and time and your price shows straight away.`,
            },
        ],
    },
    {
        slug: 'coquitlam',
        city: 'Coquitlam',
        metaDescription:
            'House and condo cleaning in Coquitlam, from Burke Mountain to Maillardville. See your price, tax included, and book online in minutes.',
        intro: [
            "Coquitlam is next door, and it's really several towns in one: towers around Burquitlam and Coquitlam Centre, older streets in Maillardville, big family houses on Westwood Plateau, brand-new builds on Burke Mountain.",
            "Brand new doesn't mean dust-free. Construction dust hangs around on vents, sills and the tops of cabinets long after the movers have gone, and a quick wipe doesn't get it all.",
            'Houses here also tend to have more going on than a condo: a den, a rec room, a basement. The more of that you count in the calculator, the more accurate your price, and the more time your cleaner has to do it properly.',
        ],
        neighbourhoods: [
            { name: 'Burke Mountain', note: 'Newer houses and townhouses, and still growing.' },
            { name: 'Westwood Plateau', note: 'Large family houses on the plateau.' },
            { name: 'Coquitlam Centre', note: 'Towers and townhomes around the mall and Lafarge Lake–Douglas station.' },
            { name: 'Maillardville', note: 'One of the older neighbourhoods, with character houses and some low-rises.' },
            { name: 'Burquitlam', note: 'New towers going up around the SkyTrain station.' },
            { name: 'Ranch Park', note: 'Quiet residential streets, mostly houses.' },
        ],
        tips: [
            {
                title: 'Count the extra rooms',
                text: 'A den, a rec room or a finished basement all count as "Other rooms" in the calculator. Add them so the price covers the whole home.',
            },
            {
                title: 'Moving into a new build?',
                text: 'Start with a deep clean. It covers baseboards, vents, switches and grout, which is where construction dust ends up. Regular cleans can take it from there.',
            },
            {
                title: 'Towers near the SkyTrain',
                text: 'Add your unit number and any buzzer or fob details when you book, so nobody is stuck in the lobby.',
            },
        ],
        cleans: {
            regular: 'Big family house or small condo, the same checklist and the same calculator.',
            deep: "Our pick for a new build, or any home that's had a busy season.",
            move: 'Handing over a house or a condo? We do the inside of the oven, fridge and cabinets.',
        },
        faq: [
            {
                q: 'My place is brand new. Do I need a deep clean?',
                a: "Not always, but it's worth it if the builders have just left. A deep clean covers the spots construction dust settles into. After that, regular cleans are usually enough.",
            },
            {
                q: 'Does a den or rec room count as a room?',
                a: 'Yes. Add it under "Other rooms" in the calculator and it\'s included in your price.',
            },
        ],
    },
    {
        slug: 'burnaby',
        city: 'Burnaby',
        metaDescription:
            'Condo and house cleaning in Burnaby: Metrotown, Brentwood, Edmonds and the Heights. See your price, tax included, and book online.',
        intro: [
            'A lot of Burnaby lives high up. Metrotown, Brentwood and Lougheed are tower country, and the routine is familiar: concierge sign-in, visitor parking, an elevator that needs booking for anything bigger than groceries.',
            "Tell us how to get in when you book: fob, concierge, buzzer code, whatever the building uses. If parking costs money, we'll tell you before it goes on your bill.",
            'Away from the SkyTrain, Burnaby changes character: older houses and low-rises around the Heights and Edmonds, bigger homes up on Capitol Hill. Same calculator for all of them.',
        ],
        neighbourhoods: [
            { name: 'Metrotown', note: 'High-rises around the mall and the station, mostly condos.' },
            { name: 'Brentwood', note: 'Newer towers around Brentwood Town Centre.' },
            { name: 'Lougheed', note: 'Towers and townhomes around the Lougheed Town Centre station.' },
            { name: 'Edmonds', note: 'A mix of older apartment buildings, townhouses and houses.' },
            { name: 'Burnaby Heights', note: 'Older houses and low-rise buildings.' },
            { name: 'Capitol Hill', note: 'Residential hillside with larger houses.' },
        ],
        tips: [
            {
                title: 'Booking the elevator',
                text: 'Most strata buildings want the elevator booked for a move-out clean. Book it for the same time as your clean and mention it in the notes.',
            },
            {
                title: 'Unit number and buzzer',
                text: "Apartments need a unit number in the calculator, and a buzzer code helps if the concierge isn't at the desk.",
            },
            {
                title: 'Visitor parking',
                text: "It isn't always free. If it isn't, and there's no free spot nearby, we'll tell you first and only add the cost with your OK.",
            },
        ],
        cleans: {
            regular: 'The easy one for tower life: same time, same checklist, nothing to organize.',
            deep: 'For the grout, vents and window sills you stopped looking at months ago.',
            move: 'Book the elevator, book us, hand over the keys.',
        },
        faq: [
            {
                q: 'My building has a concierge. What do you need?',
                a: "Your unit number, any buzzer or fob details, and whatever the concierge needs to let us in, like a name on a list or a call from you. Put it in the notes and we'll confirm it the day before.",
            },
            {
                q: 'Who pays for visitor parking?',
                a: "If it's free, nobody. If it isn't and there's no free option nearby, we'll tell you ahead of time and add the actual cost to your receipt, with your OK.",
            },
        ],
    },
    {
        slug: 'vancouver',
        city: 'Vancouver',
        metaDescription:
            'Apartment, condo and house cleaning in Vancouver, from Kitsilano and Yaletown to East Van. See your price, tax included, and book online.',
        intro: [
            "Vancouver is a lot of different homes in one city: West End towers, Yaletown lofts, Kitsilano character houses split into suites, East Van duplexes, Kerrisdale family homes. Your price depends on what's inside your front door, not on your postal code.",
            'Older places come with personality: original wood floors, radiators, steep stairs, a basement suite out back. Mention anything delicate in the notes and your cleaner will turn up knowing.',
        ],
        neighbourhoods: [
            { name: 'Kitsilano', note: 'Character houses, many split into suites, plus low-rise apartments.' },
            { name: 'Mount Pleasant', note: 'Older houses, newer condos and a lot of lofts.' },
            { name: 'Yaletown', note: 'Loft conversions and newer condo towers.' },
            { name: 'West End', note: 'A dense mix of older low-rises and towers.' },
            { name: 'Kerrisdale', note: 'Larger family houses on the west side.' },
            { name: 'East Vancouver', note: 'Character houses, duplexes and basement suites.' },
        ],
        tips: [
            {
                title: 'Rainy-season floors',
                text: 'From October to April, entryways take a beating. Ask for extra attention on the floors in the notes, or book a deep clean when the rain finally stops.',
            },
            {
                title: 'Street parking',
                text: "Permit and metered parking is common. Tell us where to park in the notes. If it's paid and there's no free option nearby, we'll check with you first.",
            },
            {
                title: 'Pick the right home type',
                text: 'A heritage house and a condo are priced differently. Choose the type that matches yours and the calculator adjusts.',
            },
        ],
        cleans: {
            regular: 'For studios, lofts and houses alike. Keep the place looking good without losing your Saturday.',
            deep: 'Older place, long winter, or just overdue. This is the reset.',
            move: 'Landlord walk-through coming up? Inside the oven, fridge and cabinets are on the list.',
        },
        faq: [
            {
                q: 'Do you clean older or heritage homes?',
                a: "Yes. Tell us about anything delicate in the notes: original floors, antiques, a temperamental radiator. We'll plan around it.",
            },
            {
                q: 'Is the price different downtown than in East Van?',
                a: "No. The price comes from your home's size, the rooms and the type of clean, not the neighbourhood.",
            },
        ],
    },
    {
        slug: 'richmond',
        city: 'Richmond',
        metaDescription:
            'Home cleaning in Richmond, from Steveston to City Centre. Regular, deep and move-out cleans, tax included, booked online in minutes.',
        intro: [
            "Richmond is across the river from most of what we do, so a clean here involves a bridge. It's a short trip, but it's why we suggest booking a few days ahead if you want your pick of times.",
            'The mix is a good one: towers along the Canada Line, townhouses around Terra Nova, family houses in Thompson and Broadmoor, and the old fishing village of Steveston.',
            "With the airport next door, plenty of Richmond places double as short-term rentals. There's a switch for that in the calculator.",
        ],
        neighbourhoods: [
            { name: 'City Centre', note: 'Towers along the Canada Line.' },
            { name: 'Steveston', note: 'A historic fishing village with houses, townhomes and low-rise condos.' },
            { name: 'Terra Nova', note: 'Townhouses and houses near the dyke trails.' },
            { name: 'Thompson', note: 'Family houses and townhomes.' },
            { name: 'Broadmoor', note: 'Quiet streets of larger houses.' },
            { name: 'Hamilton', note: 'A growing area of newer townhomes and condos.' },
        ],
        tips: [
            {
                title: 'Short-term rentals',
                text: 'Turn on "Short-term rental" in the calculator. For a regular clean of an apartment or condo, an extra bathroom then costs less.',
            },
            {
                title: 'Turnover days',
                text: 'Guests checking in at four? Pick an arrival time that leaves room before then, and put check-in details in the notes.',
            },
            {
                title: 'Book a few days ahead',
                text: 'It gives you the best choice of times, especially on weekends.',
            },
        ],
        cleans: {
            regular: 'The easy way to keep a condo or townhouse guest-ready, or just home-ready.',
            deep: 'Good before you list a place, or after a long run of guests.',
            move: 'Tower or townhouse, we clean it empty, inside every cabinet.',
        },
        faq: [
            {
                q: 'Do you clean short-term rentals?',
                a: 'Yes, for regular and deep cleans. Switch on "Short-term rental" in the calculator and add check-in details to the notes.',
            },
            {
                q: 'Do you cover Steveston?',
                a: "Yes, it's part of our Richmond area. Booking a few days ahead gives you the best choice of times.",
            },
        ],
    },
    {
        slug: 'surrey',
        city: 'Surrey',
        metaDescription:
            'House and townhouse cleaning in Surrey: Fleetwood, Guildford, Cloverdale, South Surrey and City Centre. See your price, tax included, and book online.',
        intro: [
            "Surrey is the farthest city we cover, and it's a big one. You can cross it and pass through half a dozen different neighbourhoods. Booking a few days ahead gives you the best choice of times.",
            "Homes here tend to be houses and townhouses with more rooms than a downtown condo, along with fast-growing towers around City Centre. The calculator prices by size, so a bigger home costs more and a small one doesn't.",
            "Lots of Surrey houses also have a basement suite. Doing both? Count the suite's rooms too, and let us know if someone lives there.",
        ],
        neighbourhoods: [
            { name: 'Fleetwood', note: 'Family houses and townhouses.' },
            { name: 'Guildford', note: 'Established area with a mix of houses, townhouses and apartments.' },
            { name: 'City Centre', note: 'High-rises around the SkyTrain stations.' },
            { name: 'Cloverdale', note: 'A small-town feel, with houses and newer townhomes.' },
            { name: 'South Surrey', note: 'Larger houses and townhouse complexes.' },
            { name: 'Newton', note: 'A big mix of houses, suites and townhomes.' },
        ],
        tips: [
            {
                title: 'Basement suites',
                text: "If you want the suite done too, count its rooms in the calculator. If it's rented out, the tenant needs to agree and be there to let us in.",
            },
            {
                title: 'Check the size slider',
                text: 'The calculator guesses your square footage from your rooms. If your place is bigger or smaller than the guess, move the slider.',
            },
            {
                title: 'Townhouse complexes',
                text: 'Pick "Townhouse" so the stairs are priced in, and add visitor parking details to the notes if there are any.',
            },
        ],
        cleans: {
            regular: "More rooms, more weekend you'd rather have back.",
            deep: "For the family house that's had a very busy year.",
            move: 'Houses and townhouses cleaned empty, top to bottom.',
        },
        faq: [
            {
                q: 'Is Surrey too far for you?',
                a: "It's the farthest city we cover, but it is covered. Booking a few days ahead gives you the best choice of times.",
            },
            {
                q: 'Do you clean basement suites?',
                a: "Yes, if you count its rooms in the calculator. If it's rented, the tenant needs to agree and be there to let us in.",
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
