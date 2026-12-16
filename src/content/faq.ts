import { site, verifiedClaims } from './site';

export interface FaqItem {
    q: string;
    a: string;
}

const hours = site.reCleanWindowHours;
const notice = site.cancellationNoticeHours;

const base: (FaqItem | false)[] = [
    {
        q: 'How much is this going to cost me?',
        a: 'It depends on the size of your condo, the number of rooms and the type of clean. The calculator uses the same numbers we do, so the price you see is the price you pay. GST (5%) is added on top, and you see the total before you pay. If your place turns out to need a very different clean from the one you booked, we\'ll talk to you before doing any extra work.',
    },
    {
        q: 'Do you clean houses?',
        a: `No. Condos only, ${site.serviceArea.name} only. That's the whole point.`,
    },
    {
        q: 'Where exactly is "downtown"?',
        a: `${site.neighbourhoods.slice(0, -1).join(', ')} and ${site.neighbourhoods.at(-1)}: postal codes starting ${site.serviceArea.postalPrefixes.join(', ')}. Just outside? Email ${site.email} and ask. We'll tell you straight.`,
    },
    {
        q: 'How do I pay?',
        a: 'By card when you book, through Stripe. Your booking is confirmed once the payment goes through and we send your confirmation email.',
    },
    {
        q: 'Do I have to be home?',
        a: 'No. Plenty of people leave a key or fob with the concierge, or a lockbox code. Put the details in the notes when you book and we\'ll confirm them with you the day before.',
    },
    {
        q: 'Do I need to buy anything?',
        a: 'No, we bring everything: products, cloths, mop and vacuum. If there\'s something you\'d like us to use or avoid, put it in the notes.',
    },
    {
        q: 'What if it\'s not good enough?',
        a: `Tell us within ${hours} hours, with a photo if you can, and we'll come back and redo the areas that weren't right at no charge. If that still doesn't fix it, we'll refund the part of the price that covers those areas.`,
    },
    {
        q: 'Can I change my mind?',
        a: `Yes. If you change or cancel more than ${notice} hours before your start time, it's free. Closer than that, we may keep up to 50% of the price. Call, email or reply to your confirmation. The details are in our Terms.`,
    },
    {
        q: 'Should I tidy up before you come?',
        a: 'Put away valuables and anything fragile, and clear any surfaces you don\'t want moved. You don\'t need to pre-clean. That\'s what we\'re for, and we\'ve seen worse.',
    },
    {
        q: 'Do you clean offices or carpets?',
        a: 'No. We only clean condos: regular, deep, after-party and move-in/out cleans.',
    },
    verifiedClaims.insured && {
        q: 'Are you insured?',
        a: verifiedClaims.workSafeBC
            ? 'Yes. We carry commercial liability insurance and WorkSafeBC coverage. We can send you the certificate.'
            : 'Yes, we carry commercial liability insurance. We can send you the certificate.',
    },
    verifiedClaims.backgroundChecked && {
        q: 'Who will be in my home?',
        a: 'Cleaners who\'ve passed a criminal record check and our own trial clean. We try to send the same person each time.',
    },
    verifiedClaims.ecoProducts && {
        q: 'What products do you use?',
        a: 'Low-scent, plant-based products by default. If you have allergies or pets, mention it and we\'ll plan around it.',
    },
];

export const faq: FaqItem[] = base.filter((item): item is FaqItem => Boolean(item));
