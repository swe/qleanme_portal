import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { normalizePhone } from '@/lib/order';
import { clientIp, isSameOrigin, rateLimit } from '@/lib/server/rateLimit';
import { isSmsVerificationEnabled, sendVerificationCode } from '@/lib/server/verification';

const bodySchema = z.object({ phone: z.string().max(30) });

export async function POST(request: NextRequest) {
    if (!isSameOrigin(request)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    if (!isSmsVerificationEnabled()) {
        return NextResponse.json({ error: 'Phone verification is not available.' }, { status: 404 });
    }

    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    const phone = parsed.success ? normalizePhone(parsed.data.phone) : null;
    if (!phone) {
        return NextResponse.json({ error: 'Enter a 10-digit phone number.' }, { status: 400 });
    }

    const byIp = rateLimit(`sms-ip:${clientIp(request)}`, 5, 60 * 60 * 1000);
    const byPhone = rateLimit(`sms-phone:${phone}`, 3, 15 * 60 * 1000);
    if (!byIp.ok || !byPhone.ok) {
        return NextResponse.json(
            { error: 'Too many codes requested. Wait a few minutes and try again.' },
            { status: 429, headers: { 'Retry-After': String(Math.max(byIp.retryAfter, byPhone.retryAfter)) } }
        );
    }

    try {
        await sendVerificationCode(phone);
    } catch (error) {
        console.error('SMS send failed', error);
        return NextResponse.json(
            { error: 'We couldn\'t text that number. Check it and try again.' },
            { status: 502 }
        );
    }

    return NextResponse.json({ ok: true });
}
