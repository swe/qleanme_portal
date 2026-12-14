import Link from 'next/link';
import Icon from '@/components/icons/Icon';
import SectionTitle from './SectionTitle';

export default function RecurringTeaser({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="recurring" aria-labelledby="recurring-title">
            <div className="container">
                <SectionTitle id="recurring-title" number={number}>
                    Want something regular?
                </SectionTitle>
                <div className="q-final-cta q-recurring mil-bg-m-4 mil-br-md">
                    <p className="mil-fs-20 mil-lh-160 q-measure">
                        Weekly or every two weeks, the same cleaner when we can, 5 to 10% off. We set plans up by email or
                        phone.
                    </p>
                    <Link href="/subscription" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        See the plans
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
