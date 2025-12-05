import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function GET(request: NextRequest) {
    try {
        const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
        
        if (!stripeSecretKey) {
            return NextResponse.json(
                { error: 'Stripe secret key is not configured' },
                { status: 500 }
            );
        }

        const stripe = new Stripe(stripeSecretKey, {
            apiVersion: '2025-11-17.clover',
        });

        const { searchParams } = new URL(request.url);
        const sessionId = searchParams.get('session_id');

        if (!sessionId) {
            return NextResponse.json(
                { error: 'Session ID is required' },
                { status: 400 }
            );
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ['payment_intent'],
        });

        const orderData = session.metadata?.orderData 
            ? JSON.parse(session.metadata.orderData)
            : null;

        let paymentIntentId: string | null = null;
        if (typeof session.payment_intent === 'string') {
            paymentIntentId = session.payment_intent;
        } else if (session.payment_intent && typeof session.payment_intent === 'object') {
            paymentIntentId = (session.payment_intent as Stripe.PaymentIntent)?.id || null;
        }

        if (!paymentIntentId && session.payment_intent) {
            const pi = session.payment_intent as Stripe.PaymentIntent;
            paymentIntentId = pi.id || null;
        }

        return NextResponse.json({
            sessionId: session.id,
            orderData,
            paymentIntentId,
            paymentStatus: session.payment_status,
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to retrieve session' },
            { status: 500 }
        );
    }
}

