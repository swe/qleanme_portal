import Link from 'next/link';
import Icon from '@/components/icons/Icon';
import SectionTitle from './SectionTitle';

export default function RecurringTeaser({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="recurring" aria-labelledby="recurring-title">
            <div className="container">
                <SectionTitle id="recurring-title" number={number}>
                    Keep it clean.
                </SectionTitle>
                <div className="q-final-cta q-recurring mil-bg-m-4 mil-br-md">
                    <p className="mil-fs-20 mil-lh-160 q-measure">
                        Imagine coming home to a clean place without having to think about it. Pick a schedule that works
                        for you, and we&apos;ll handle the rest. We set up recurring plans by phone or email, so we can
                        check the details of your place first.
                    </p>
                    <Link href="/subscription" className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105">
                        See recurring plans
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
