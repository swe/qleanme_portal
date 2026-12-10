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
        a: 'From the size of your place, the number of rooms and the type of clean. The calculator uses the same numbers we do, so the price you see is the price you pay. GST is already included, and we don\'t add anything on the day.',
    },
    {
        q: 'Which areas do you cover?',
        a: `${site.serviceAreas.slice(0, -1).join(', ')} and ${site.serviceAreas.at(-1)}. If you're just outside those, ask anyway. We sometimes can.`,
    },
    {
        q: 'Do I need to be home?',
        a: 'No. Plenty of people leave a key with the concierge or a lockbox code. Put the details in the notes when you book and we\'ll confirm them with you the day before.',
    },
    {
        q: 'Do you bring supplies?',
        a: 'Yes, everything: products, cloths, mop, vacuum. If there\'s something you want us to use, or avoid, write it in the notes.',
    },
    {
        q: 'What if I\'m not happy with something?',
        a: `Tell us within ${hours} hours and we'll come back and redo the part we missed, at no charge. A photo helps us fix it properly.`,
    },
    {
        q: 'Can I reschedule or cancel?',
        a: `Yes. With at least ${notice} hours' notice it's free. Call, email or reply to your confirmation.`,
    },
    {
        q: 'What should I do before you arrive?',
        a: 'Clear the counters and floors of anything you don\'t want moved, and put away valuables. You don\'t need to pre-clean. That\'s our job.',
    },
    {
        q: 'Do you clean offices or carpets?',
        a: 'Not right now. We only do homes: regular, deep and move in/out cleans. We\'d rather do those well.',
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
