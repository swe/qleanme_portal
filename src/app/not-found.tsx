import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export default function NotFound() {
    return (
        <>
            <Header />
            <main id="main" className="mil-payment-page">
                <div className="mil-payment-container">
                    <div className="mil-payment-content mil-animated">
                        <h1 className="mil-fs-48 mil-fw-700 mil-m-1 mil-mb-15">{withDot('Nothing to clean here.')}</h1>
                        <p className="mil-fs-20 mil-m-2 mil-mb-40">
                            That page doesn&apos;t exist. It ghosted us too. The good stuff is on the home page.
                        </p>
                        <div className="mil-payment-buttons">
                            <Link href="/" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                                Home page
                                <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                            </Link>
                            <Link href="/#booking" className="mil-btn mil-bg-m-3 mil-br-xl mil-hover-bri-105">
                                Book a clean
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
