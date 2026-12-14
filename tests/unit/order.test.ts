import { describe, expect, it } from 'vitest';
import { addDays, bookingWindow, contactSchema, formatPhoneInput, normalizePhone, orderSchema, vancouverToday } from '@/lib/order';
import { escapeHtml } from '@/lib/server/telegram';
import { rateLimit } from '@/lib/server/rateLimit';

describe('phone helpers', () => {
    it('normalizes North American numbers to E.164', () => {
        expect(normalizePhone('(604) 555-0123')).toBe('+16045550123');
        expect(normalizePhone('+1 604 555 0123')).toBe('+16045550123');
        expect(normalizePhone('16045550123')).toBe('+16045550123');
        expect(normalizePhone('555-0123')).toBeNull();
    });

    it('formats as the user types', () => {
        expect(formatPhoneInput('6')).toBe('(6');
        expect(formatPhoneInput('604555')).toBe('(604) 555');
        expect(formatPhoneInput('6045550123999')).toBe('(604) 555-0123');
        expect(formatPhoneInput('')).toBe('');
    });
});

describe('booking dates', () => {
    it('uses Vancouver time, not UTC', () => {
        // 2026-03-02 05:00 UTC is still March 1 in Vancouver.
        expect(vancouverToday(new Date('2026-03-02T05:00:00Z'))).toBe('2026-03-01');
    });

    it('adds days across month ends', () => {
        expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
        expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    });

    it('opens the window tomorrow', () => {
        const now = new Date('2026-06-10T18:00:00Z');
        expect(bookingWindow(now).min).toBe('2026-06-11');
    });
});

function validOrder() {
    const { min } = bookingWindow();
    return {
        quote: {
            cleaning: 'regular',
            bedrooms: 1,
            bathrooms: 1,
            otherRooms: 0,
            areaSqft: 550,
            cleaners: 1,
            addons: [],
        },
        date: min,
        time: '10:00 AM',
        name: 'Sam Lee',
        email: 'sam@example.com',
        phone: '(604) 555-0123',
        address: '1000 Beach Avenue, Vancouver, BC V6E 1T7',
        unit: 'Apt 4',
        requestId: crypto.randomUUID(),
    };
}

describe('orderSchema', () => {
    it('accepts a complete order and normalizes the phone', () => {
        const parsed = orderSchema.parse(validOrder());
        expect(parsed.phone).toBe('+16045550123');
        expect(parsed.notes).toBe('');
    });

    it('cleans up the unit number', () => {
        expect(orderSchema.parse(validOrder()).unit).toBe('4');
    });

    it('needs a unit, because every condo has one', () => {
        const result = orderSchema.safeParse({ ...validOrder(), unit: '' });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].path).toEqual(['unit']);
    });

    it('only takes Downtown Vancouver postal codes', () => {
        for (const address of ['1000 Beach Avenue, Vancouver, BC V6E 1T7', '1 Water St, Vancouver V6B 1A1', '1288 W Georgia St, Vancouver BC V6E4R3']) {
            expect(orderSchema.safeParse({ ...validOrder(), address }).success).toBe(true);
        }
        for (const address of ['4500 W 10th Ave, Vancouver, BC V6R 2J1', '4700 Kingsway, Burnaby, BC V5H 4M1']) {
            const result = orderSchema.safeParse({ ...validOrder(), address });
            expect(result.success).toBe(false);
            expect(result.error?.issues[0].path).toEqual(['address']);
        }
    });

    it('gives an address without a postal code the benefit of the doubt', () => {
        expect(orderSchema.safeParse({ ...validOrder(), address: '1000 Beach Ave' }).success).toBe(true);
    });

    it('takes an optional buzzer code', () => {
        expect(orderSchema.parse(validOrder()).buzzer).toBe('');
        expect(orderSchema.parse({ ...validOrder(), buzzer: ' 304# ' }).buzzer).toBe('304#');
        expect(orderSchema.safeParse({ ...validOrder(), buzzer: '<script>' }).success).toBe(false);
    });

    it('needs a building number in the address', () => {
        const result = orderSchema.safeParse({ ...validOrder(), address: 'Beach Avenue, Vancouver, BC V6E 1T7' });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].path).toEqual(['address']);
    });

    it('rejects today and dates too far out', () => {
        const today = vancouverToday();
        expect(orderSchema.safeParse({ ...validOrder(), date: today }).success).toBe(false);
        expect(orderSchema.safeParse({ ...validOrder(), date: addDays(today, 400) }).success).toBe(false);
    });

    it('rejects time slots we do not offer', () => {
        expect(orderSchema.safeParse({ ...validOrder(), time: '11:30 PM' }).success).toBe(false);
    });

    it('explains problems in plain words', () => {
        const result = orderSchema.safeParse({ ...validOrder(), email: 'nope' });
        expect(result.success).toBe(false);
        expect(result.error?.issues[0].message).toBe('That email doesn\'t look right.');
    });
});

describe('contactSchema', () => {
    it('passes the honeypot through so the route can drop it quietly', () => {
        const parsed = contactSchema.parse({ name: 'Bot', email: 'a@b.co', phone: '6045550123', website: 'http://spam' });
        expect(parsed.website).toBe('http://spam');
    });
});

describe('escapeHtml', () => {
    it('neutralizes Telegram HTML', () => {
        expect(escapeHtml('<b>hi</b> & bye')).toBe('&lt;b&gt;hi&lt;/b&gt; &amp; bye');
    });
});

describe('rateLimit', () => {
    it('blocks after the limit within the window', () => {
        const key = `test:${Math.random()}`;
        expect(rateLimit(key, 2, 60_000).ok).toBe(true);
        expect(rateLimit(key, 2, 60_000).ok).toBe(true);
        const third = rateLimit(key, 2, 60_000);
        expect(third.ok).toBe(false);
        expect(third.retryAfter).toBeGreaterThan(0);
    });
});
