import { z } from 'zod';
import { quoteInputSchema } from '@/lib/pricing';
import { site } from '@/content/site';
import { isOutsideArea, normalizeUnit } from '@/lib/address';

export const TIME_SLOTS = [
    '8:00 AM',
    '9:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
] as const;

export const TIME_ZONE = 'America/Vancouver';

/** Today's date in Vancouver as YYYY-MM-DD. */
export function vancouverToday(now = new Date()): string {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: TIME_ZONE,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(now);
}

export function addDays(isoDate: string, days: number): string {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + days));
    return date.toISOString().slice(0, 10);
}

/** First bookable day is tomorrow, so the team has time to plan. */
export function bookingWindow(now = new Date()) {
    const today = vancouverToday(now);
    return { min: addDays(today, 1), max: addDays(today, site.bookingWindowDays) };
}

export function normalizePhone(raw: string): string | null {
    const digits = raw.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
    return digits.length === 10 ? `+1${digits}` : null;
}

export function formatPhoneInput(raw: string): string {
    const national = raw.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);
    const area = national.slice(0, 3);
    const mid = national.slice(3, 6);
    const last = national.slice(6, 10);
    if (!area) return '';
    if (!mid) return `(${area}`;
    if (!last) return `(${area}) ${mid}`;
    return `(${area}) ${mid}-${last}`;
}

const phoneSchema = z
    .string()
    .transform((value, ctx) => {
        const phone = normalizePhone(value);
        if (!phone) {
            ctx.addIssue({ code: 'custom', message: 'Enter a 10-digit Canadian or US phone number.' });
            return z.NEVER;
        }
        return phone;
    });

/** We only clean condos, and every condo has a unit. */
export function missingUnitMessage(unit: string): string | null {
    return !unit.trim() ? 'Add your unit number.' : null;
}

export const OUT_OF_AREA_MESSAGE = `Not downtown, not yet. We only clean ${site.serviceArea.name} condos (postal codes starting ${site.serviceArea.postalPrefixes.join(', ')}). Think we got it wrong? Email ${site.email}.`;

export const orderSchema = z
    .object({
        quote: quoteInputSchema,
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a date.'),
        time: z.enum(TIME_SLOTS, { message: 'Pick a time.' }),
        name: z.string().trim().min(2, 'Tell us your name.').max(80),
        email: z.email('That email doesn\'t look right.').max(120),
        phone: phoneSchema,
        address: z
            .string()
            .trim()
            .min(6, 'We need the address of the place.')
            .max(200)
            .regex(/^[^,]*\d/, 'Add the house or building number.'),
        unit: z
            .string()
            .transform(normalizeUnit)
            .pipe(z.string().max(12, 'That unit number looks too long.').regex(/^[A-Z0-9 -]*$/, 'Use letters and numbers only, like 304 or PH2.'))
            .optional()
            .default(''),
        buzzer: z
            .string()
            .trim()
            .max(12, 'That buzzer code looks too long.')
            .regex(/^[A-Za-z0-9 #*-]*$/, 'Use letters, numbers, # or * only.')
            .optional()
            .default(''),
        notes: z.string().trim().max(500).optional().default(''),
        requestId: z.uuid(),
        verificationToken: z.string().optional(),
    })
    .superRefine((order, ctx) => {
        const { min, max } = bookingWindow();
        if (order.date < min || order.date > max) {
            ctx.addIssue({
                code: 'custom',
                path: ['date'],
                message: `Pick a date between ${min} and ${max}.`,
            });
        }
        if (isOutsideArea(order.address, site.serviceArea.postalPrefixes)) {
            ctx.addIssue({ code: 'custom', path: ['address'], message: OUT_OF_AREA_MESSAGE });
        }
        const unitProblem = missingUnitMessage(order.unit);
        if (unitProblem) ctx.addIssue({ code: 'custom', path: ['unit'], message: unitProblem });
    });

export type OrderInput = z.input<typeof orderSchema>;
export type Order = z.output<typeof orderSchema>;

export const contactSchema = z.object({
    name: z.string().trim().min(2, 'Tell us your name.').max(80),
    email: z.email('That email doesn\'t look right.').max(120),
    phone: phoneSchema,
    topic: z.string().trim().max(80).optional().default(''),
    message: z.string().trim().max(2000).optional().default(''),
    /** Honeypot. Real people never see this field. */
    website: z.string().max(500).optional().default(''),
});

export type ContactInput = z.input<typeof contactSchema>;

export function firstIssue(error: z.ZodError): string {
    return error.issues[0]?.message ?? 'Something in the form needs another look.';
}
