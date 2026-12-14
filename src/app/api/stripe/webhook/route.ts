import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/server/stripe';
import { escapeHtml, isTelegramConfigured, sendTelegram } from '@/lib/server/telegram';
import { formatCad } from '@/lib/pricing';

function orderMessage(session: Stripe.Checkout.Session): string {
    const m = session.metadata ?? {};
    const e = (value: string | undefined) => escapeHtml(value ?? '');
    const lines = [
        '<b>New paid booking</b>',
        '',
        `<b>${e(m.cleaning)}</b> on <b>${e(m.date)}</b> at <b>${e(m.time)}</b>`,
        `Condo: ${e(m.bedrooms)} bed, ${e(m.bathrooms)} bath, ${e(m.otherRooms)} other, ${e(m.areaSqft)} sq ft`,
        `Cleaners: ${e(m.cleaners ?? '1')}`,
        m.addons ? `Extras: ${e(m.addons)}` : null,
        '',
        `<b>Name:</b> ${e(m.name)}`,
        `<b>Phone:</b> ${e(m.phone)}`,
        `<b>Email:</b> ${e(session.customer_details?.email ?? session.customer_email ?? '')}`,
        `<b>Address:</b> ${e(m.address)}`,
        m.unit ? `<b>Unit:</b> ${e(m.unit)}` : null,
        m.buzzer ? `<b>Buzzer:</b> ${e(m.buzzer)}` : null,
        m.notes ? `<b>Notes:</b> ${e(m.notes)}` : null,
        '',
        `<b>Paid:</b> ${formatCad(session.amount_total ?? 0)} (${formatCad(Number(m.subtotal ?? 0))} + ${formatCad(Number(m.gst ?? 0))} GST)`,
        `Stripe: ${e(session.id)}`,
    ];
    return lines.filter((line): line is string => typeof line === 'string').join('\n');
}

export async function POST(request: NextRequest) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
    const signature = request.headers.get('stripe-signature');
    if (!secret || !signature) {
        return NextResponse.json({ error: 'Webhook not configured' }, { status: 400 });
    }

    const payload = await request.text();
    let event: Stripe.Event;
    try {
        event = getStripe().webhooks.constructEvent(payload, signature, secret);
    } catch (error) {
        console.error('Stripe webhook: bad signature', error);
        return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
        const session = event.data.object;
        if (session.payment_status === 'paid' && isTelegramConfigured()) {
            try {
                await sendTelegram(orderMessage(session));
            } catch (error) {
                console.error('Stripe webhook: Telegram notify failed', error);
                return NextResponse.json({ error: 'Notify failed' }, { status: 500 });
            }
        }
    }

    return NextResponse.json({ received: true });
}
