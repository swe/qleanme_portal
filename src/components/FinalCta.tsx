import Link from 'next/link';
import Icon from '@/components/icons/Icon';

export default function FinalCta() {
    return (
        <section className="mil-p-0-15" id="final-cta" aria-labelledby="final-cta-title">
            <div className="container">
                <div className="q-final-cta mil-bg-m-1 mil-br-md">
                    <div>
                        <p className="q-final-cta-kicker">Take your weekend back.</p>
                        <h2 id="final-cta-title" className="mil-fs-36 mil-lh-120 mil-m-4 mil-mb-15">
                            Your apartment is dirty. Your weekend shouldn&apos;t be.
                        </h2>
                        <p className="mil-fs-20 mil-lh-150 q-final-cta-text">
                            You&apos;ve got better things to do. Book your next clean and get back to living.
                        </p>
                    </div>
                    <Link href="#booking" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        Book a clean
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
