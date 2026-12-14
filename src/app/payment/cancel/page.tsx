import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/content/site';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export const metadata: Metadata = {
    title: 'Payment cancelled',
    robots: { index: false, follow: false },
};

export default function PaymentCancelPage() {
    return (
        <main id="main" className="mil-payment-page">
            <div className="mil-payment-container">
                <div className="mil-payment-content mil-animated">
                    <div className="mil-payment-icon-wrapper mil-cancel">
                        <div className="mil-payment-icon-circle">
                            <Icon name="circle-xmark" />
                        </div>
                        <div className="mil-payment-icon-bg"></div>
                    </div>
                    <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">{withDot('No payment made')}</h1>
                    <p className="mil-fs-20 mil-m-2 mil-mb-40">
                        Cold feet? No problem. You left the payment page, so nothing was charged and nothing is booked. If something about the
                        price or the form put you off, we&apos;d honestly like to know: {' '}
                        <a href={site.phone.href} className="mil-a-2">{site.phone.display}</a>.
                    </p>
                    <div className="mil-payment-buttons">
                        <Link href="/#booking" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                            Try booking again
                            <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                        </Link>
                        <Link href="/contact" className="mil-btn mil-bg-m-3 mil-br-xl mil-hover-bri-105">
                            Ask us a question
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
