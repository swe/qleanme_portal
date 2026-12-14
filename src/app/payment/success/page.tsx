import type { Metadata } from 'next';
import Link from 'next/link';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/server/stripe';
import { formatCad } from '@/lib/pricing';
import { cleaningLabel, formatServiceDate } from '@/lib/orderSummary';
import { site } from '@/content/site';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export const metadata: Metadata = {
    title: 'Booking confirmed',
    robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

type Lookup =
    | { kind: 'paid' | 'processing'; session: Stripe.Checkout.Session }
    | { kind: 'missing' | 'error' };

async function lookup(sessionId: string | undefined): Promise<Lookup> {
    if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return { kind: 'missing' };
    try {
        const session = await getStripe().checkout.sessions.retrieve(sessionId);
        if (session.payment_status === 'paid' || session.payment_status === 'no_payment_required') {
            return { kind: 'paid', session };
        }
        if (session.status === 'complete') return { kind: 'processing', session };
        return { kind: 'missing' };
    } catch (error) {
        console.error('Success page: could not retrieve session', error);
        return { kind: 'error' };
    }
}

function HomeButton() {
    return (
        <Link href="/" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
            Back to the home page
            <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
        </Link>
    );
}

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
    const { session_id } = await searchParams;
    const result = await lookup(session_id);

    return (
        <main id="main" className="mil-payment-page">
            <div className="mil-payment-container">
                <div className="mil-payment-content mil-animated">
                    {result.kind === 'paid' || result.kind === 'processing' ? (
                        <Confirmed result={result} />
                    ) : (
                        <>
                            <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">
                                {withDot(result.kind === 'error' ? 'We couldn\'t load your booking' : 'No booking to show')}
                            </h1>
                            <p className="mil-fs-20 mil-m-2 mil-mb-40">
                                {result.kind === 'error'
                                    ? 'If you were charged, your booking is safe with us and a receipt is on its way to your email.'
                                    : 'This link doesn\'t match a booking.'}{' '}
                                Questions? Call <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a>.
                            </p>
                            <HomeButton />
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}

function Confirmed({ result }: { result: { kind: 'paid' | 'processing'; session: Stripe.Checkout.Session } }) {
    const { session } = result;
    const meta = session.metadata ?? {};
    const cleaning = meta.cleaning as Parameters<typeof cleaningLabel>[0] | undefined;
    const firstName = meta.name?.split(' ')[0];

    return (
        <>
            <div className="mil-payment-icon-wrapper mil-success">
                <div className="mil-payment-icon-circle">
                    <Icon name="circle-check" />
                </div>
                <div className="mil-payment-icon-bg"></div>
            </div>
            <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">
                {withDot(result.kind === 'paid' ? `It's a date${firstName ? `, ${firstName}` : ''}.` : 'Almost there.')}
            </h1>
            {result.kind === 'paid' && <p className="mil-fs-28 mil-fw-600 mil-m-1 mil-mb-15">We&apos;ve got the mess.</p>}
            <p className="mil-fs-20 mil-m-2 mil-mb-30">
                {result.kind === 'paid'
                    ? 'Thanks. We\'ll call or text the day before to confirm how we get in and anything we should know.'
                    : 'Your payment is still going through. We\'ll email you as soon as it clears.'}
            </p>
            <dl className="q-receipt mil-mb-40">
                {cleaning && (
                    <div>
                        <dt>Service</dt>
                        <dd>{cleaningLabel(cleaning)}</dd>
                    </div>
                )}
                {meta.date && (
                    <div>
                        <dt>When</dt>
                        <dd>
                            {formatServiceDate(meta.date)}
                            {meta.time && `, ${meta.time}`}
                        </dd>
                    </div>
                )}
                {meta.address && (
                    <div>
                        <dt>Where</dt>
                        <dd>{meta.address}</dd>
                    </div>
                )}
                {session.amount_total != null && (
                    <div>
                        <dt>Paid</dt>
                        <dd>{formatCad(session.amount_total)}</dd>
                    </div>
                )}
            </dl>
            <p className="q-note mil-mb-30">
                Need to change something? Call <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a> or
                email <a href={`mailto:${site.email}`} className="mil-a-2">{site.email}</a>. It&apos;s free with{' '}
                {site.cancellationNoticeHours} hours&apos; notice.
            </p>
            <HomeButton />
        </>
    );
}
