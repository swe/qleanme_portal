import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { calculateQuote, chosenAddons } from '@/lib/pricing';
import { firstIssue, orderSchema } from '@/lib/order';
import { addonLabels, cleaningLabel, crewLabel, homeSummary } from '@/lib/orderSummary';
import { getStripe } from '@/lib/server/stripe';
import { clientIp, isSameOrigin, rateLimit } from '@/lib/server/rateLimit';
import { isSmsVerificationEnabled, isVerificationTokenValid } from '@/lib/server/verification';
import { site } from '@/content/site';
import { fullAddress } from '@/lib/address';

function baseUrl(request: NextRequest): string {
    return process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_SITE_URL
        ? process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '')
        : request.nextUrl.origin;
}

export async function POST(request: NextRequest) {
    if (!isSameOrigin(request)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const limit = rateLimit(`checkout:${clientIp(request)}`, 10, 10 * 60 * 1000);
    if (!limit.ok) {
        return NextResponse.json(
            { error: 'Too many attempts. Wait a few minutes and try again.' },
            { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
        );
    }

    const parsed = orderSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) {
        return NextResponse.json({ error: firstIssue(parsed.error) }, { status: 400 });
    }
    const order = parsed.data;

    if (isSmsVerificationEnabled() && !isVerificationTokenValid(order.verificationToken, order.phone)) {
        return NextResponse.json({ error: 'Please confirm your phone number first.' }, { status: 401 });
    }

    const quote = calculateQuote(order.quote);
    const service = cleaningLabel(order.quote.cleaning);
    const home = homeSummary(order.quote);
    const extras = addonLabels(order.quote).join(', ');
    const addonIds = chosenAddons(order.quote).map((a) => a.id);

    const metadata: Stripe.MetadataParam = {
        cleaning: order.quote.cleaning,
        bedrooms: String(order.quote.bedrooms),
        bathrooms: String(order.quote.bathrooms),
        otherRooms: String(order.quote.otherRooms),
        areaSqft: String(order.quote.areaSqft),
        cleaners: String(order.quote.cleaners),
        addons: addonIds.join(','),
        date: order.date,
        time: order.time,
        name: order.name,
        phone: order.phone,
        address: fullAddress(order.unit, order.address),
        unit: order.unit,
        buzzer: order.buzzer,
        notes: order.notes.slice(0, 490),
        subtotal: String(quote.subtotal),
        gst: String(quote.gst),
        total: String(quote.total),
    };

    let stripe: Stripe;
    try {
        stripe = getStripe();
    } catch {
        console.error('Checkout: STRIPE_SECRET_KEY is missing');
        return NextResponse.json(
            { error: `Online payment is offline right now. Call ${site.phone.display} and we'll book you in.` },
            { status: 503 }
        );
    }

    try {
        const origin = baseUrl(request);
        const session = await stripe.checkout.sessions.create(
            {
                mode: 'payment',
                customer_email: order.email,
                locale: 'en',
                line_items: [
                    {
                        quantity: 1,
                        price_data: {
                            currency: 'cad',
                            unit_amount: quote.subtotal,
                            product_data: {
                                name: `${service}, ${order.date} at ${order.time}`,
                                description: `${home}. ${crewLabel(order.quote.cleaners)}.${extras ? ` Extras: ${extras}.` : ''}`,
                            },
                        },
                    },
                    {
                        quantity: 1,
                        price_data: {
                            currency: 'cad',
                            unit_amount: quote.gst,
                            product_data: { name: 'GST (5%)' },
                        },
                    },
                ],
                metadata,
                payment_intent_data: { metadata, description: `${service}, ${order.date}` },
                success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${origin}/payment/cancel`,
            },
            { idempotencyKey: order.requestId }
        );

        if (!session.url) throw new Error('Stripe returned no checkout URL');
        return NextResponse.json({ url: session.url });
    } catch (error) {
        console.error('Checkout: Stripe session failed', error);
        return NextResponse.json(
            { error: 'We couldn\'t start the payment. Nothing was charged. Please try again.' },
            { status: 502 }
        );
    }
}
