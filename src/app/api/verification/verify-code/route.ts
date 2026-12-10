import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { normalizePhone } from '@/lib/order';
import { clientIp, isSameOrigin, rateLimit } from '@/lib/server/rateLimit';
import {
    checkVerificationCode,
    isSmsVerificationEnabled,
    issueVerificationToken,
} from '@/lib/server/verification';

const bodySchema = z.object({
    phone: z.string().max(30),
    code: z.string().regex(/^\d{6}$/),
});

export async function POST(request: NextRequest) {
    if (!isSameOrigin(request)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    if (!isSmsVerificationEnabled()) {
        return NextResponse.json({ error: 'Phone verification is not available.' }, { status: 404 });
    }

    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    const phone = parsed.success ? normalizePhone(parsed.data.phone) : null;
    if (!parsed.success || !phone) {
        return NextResponse.json({ error: 'Enter the 6-digit code from the text.' }, { status: 400 });
    }

    const attempts = rateLimit(`verify:${clientIp(request)}:${phone}`, 6, 15 * 60 * 1000);
    if (!attempts.ok) {
        return NextResponse.json(
            { error: 'Too many tries. Request a new code in a few minutes.' },
            { status: 429, headers: { 'Retry-After': String(attempts.retryAfter) } }
        );
    }

    try {
        const approved = await checkVerificationCode(phone, parsed.data.code);
        if (!approved) {
            return NextResponse.json({ error: 'That code didn\'t match. Check the text and try again.' }, { status: 400 });
        }
    } catch (error) {
        console.error('SMS verification failed', error);
        return NextResponse.json({ error: 'We couldn\'t check the code. Try again.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true, token: issueVerificationToken(phone) });
}
