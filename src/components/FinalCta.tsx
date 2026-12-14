import Link from 'next/link';
import Icon from '@/components/icons/Icon';
import { withDot } from '@/components/HeadingDot';

export default function FinalCta() {
    return (
        <section className="mil-p-0-15" id="final-cta" aria-labelledby="final-cta-title">
            <div className="container">
                <div className="q-final-cta mil-bg-m-1 mil-br-md">
                    <div>
                        <h2 id="final-cta-title" className="mil-fs-36 mil-lh-120 mil-m-4 mil-mb-15">
                            {withDot('Your condo\'s a mess. We\'re not judging.')}
                        </h2>
                        <p className="mil-fs-20 mil-lh-150 q-final-cta-text">
                            You&apos;ve got better things to do tonight. Book us, and come home to a place you&apos;d actually invite someone back to.
                        </p>
                    </div>
                    <Link href="#booking" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        Book us
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
