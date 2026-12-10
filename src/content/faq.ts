import { site, verifiedClaims } from './site';

export interface FaqItem {
    q: string;
    a: string;
}

const hours = site.reCleanWindowHours;
const notice = site.cancellationNoticeHours;

const base: (FaqItem | false)[] = [
    {
        q: 'How do you work out the price?',
        a: 'From the size of your place, the number of rooms and the type of clean. The calculator uses the same numbers we do, so the price you see is the price you pay, GST included. If your place turns out to need a very different clean from the one you booked, we\'ll talk to you before doing any extra work.',
    },
    {
        q: 'Which areas do you cover?',
        a: `${site.serviceAreas.slice(0, -1).join(', ')} and ${site.serviceAreas.at(-1)}. Just outside those? Ask anyway. We sometimes can.`,
    },
    {
        q: 'How do I pay?',
        a: 'By card when you book, through Stripe. Your booking is confirmed once the payment goes through and we send your confirmation email.',
    },
    {
        q: 'Do I need to be home?',
        a: 'No. Plenty of people leave a key with the concierge or a lockbox code. Put the details in the notes when you book and we\'ll confirm them with you the day before.',
    },
    {
        q: 'Do you bring supplies?',
        a: 'Yes, everything: products, cloths, mop and vacuum. If there\'s something you\'d like us to use or avoid, put it in the notes.',
    },
    {
        q: 'What if something isn\'t right?',
        a: `Tell us within ${hours} hours, with a photo if you can, and we'll come back and redo the areas that weren't right at no charge. If that still doesn't fix it, we'll refund the part of the price that covers those areas.`,
    },
    {
        q: 'Can I reschedule or cancel?',
        a: `Yes. If you change or cancel more than ${notice} hours before your start time, it's free. Closer than that, we may keep up to 50% of the price. Call, email or reply to your confirmation. The details are in our Terms.`,
    },
    {
        q: 'What should I do before you arrive?',
        a: 'Put away valuables and anything fragile, and clear any surfaces you don\'t want moved. You don\'t need to pre-clean. That\'s what we\'re for.',
    },
    {
        q: 'Do you clean offices or carpets?',
        a: 'Not right now. We only do homes: regular, deep and move-in/out cleans.',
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
