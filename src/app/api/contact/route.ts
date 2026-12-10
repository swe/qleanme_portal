import { NextRequest, NextResponse } from 'next/server';
import { contactSchema, firstIssue } from '@/lib/order';
import { clientIp, isSameOrigin, rateLimit } from '@/lib/server/rateLimit';
import { escapeHtml, isTelegramConfigured, sendTelegram } from '@/lib/server/telegram';
import { site } from '@/content/site';

export async function POST(request: NextRequest) {
    if (!isSameOrigin(request)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const limit = rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000);
    if (!limit.ok) {
        return NextResponse.json(
            { error: 'That\'s a lot of messages in a short time. Give it a few minutes, or just call us.' },
            { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
        );
    }

    const body = await request.json().catch(() => null);
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
        return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
    }

    const { name, email, phone, topic, message, website } = parsed.data;
    if (website) {
        return NextResponse.json({ ok: true });
    }

    if (!isTelegramConfigured()) {
        console.error('Contact form: Telegram is not configured');
        return NextResponse.json(
            { error: `Our form is down right now. Email us at ${site.email} and we'll reply the same day.` },
            { status: 503 }
        );
    }

    const lines = [
        '<b>New message from the website</b>',
        '',
        `<b>Name:</b> ${escapeHtml(name)}`,
        `<b>Email:</b> ${escapeHtml(email)}`,
        `<b>Phone:</b> ${escapeHtml(phone)}`,
        topic ? `<b>About:</b> ${escapeHtml(topic)}` : null,
        message ? `\n${escapeHtml(message)}` : null,
    ].filter((line): line is string => line !== null);

    try {
        await sendTelegram(lines.join('\n'));
    } catch (error) {
        console.error('Contact form: Telegram send failed', error);
        return NextResponse.json(
            { error: `Your message didn't go through. Try again, or email ${site.email}.` },
            { status: 502 }
        );
    }

    return NextResponse.json({ ok: true });
}
