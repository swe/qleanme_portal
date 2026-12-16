import Link from 'next/link';
import Icon from '@/components/icons/Icon';
import SectionTitle from './SectionTitle';

/** Matches a topic in ContactForm, so the form opens with it selected. */
const REPEAT_TOPIC = 'Regular cleans on repeat';

export default function RecurringTeaser({ number }: { number?: string }) {
    return (
        <section className="mil-p-0-15" id="recurring" aria-labelledby="recurring-title">
            <div className="container">
                <SectionTitle id="recurring-title" number={number}>
                    Want it on repeat?
                </SectionTitle>
                <div className="q-final-cta q-recurring mil-bg-m-4 mil-br-md">
                    <p className="mil-fs-20 mil-lh-160 q-measure">
                        Weekly or every two weeks, at the regular price, the same cleaner when we can. Tell us when suits you
                        and we&apos;ll set it up by email or phone.
                    </p>
                    <Link
                        href={`/contact?topic=${encodeURIComponent(REPEAT_TOPIC)}#write`}
                        className="mil-btn mil-bg-a-1 mil-icon-btn mil-br-xl mil-hover-bri-105"
                    >
                        Set it up
                        <Icon name="arrow-right" className="mil-bg-m-1 mil-a-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
