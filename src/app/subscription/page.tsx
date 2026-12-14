import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Subscription from '@/components/Subscription';
import FAQ from '@/components/FAQ';
import type { FaqItem } from '@/content/faq';
import { site } from '@/content/site';

export const metadata: Metadata = pageMetadata('Recurring condo cleaning plans in Downtown Vancouver', 'Weekly and every-two-weeks condo cleaning in Downtown Vancouver. One monthly price, plus GST. Commitment, minus the drama.', '/subscription');

const planFaq: FaqItem[] = [
    {
        q: 'How is a plan different from booking every week?',
        a: 'You pay one monthly price and we hold your slot, so you\'re not hunting for a time every week. When we can, it\'s the same cleaner every visit. Plans cost 5 to 10% less than booking the same cleans one at a time.',
    },
    {
        q: 'Can I skip a visit?',
        a: `Yes. Let us know ${site.cancellationNoticeHours} hours ahead. If you're away for longer, we can pause the plan.`,
    },
    {
        q: 'Will it be the same cleaner?',
        a: 'We try to send the same person every visit. If they\'re sick or on holiday, we\'ll tell you who\'s coming instead.',
    },
    {
        q: 'How do I start a plan?',
        a: `Email ${site.email} or call ${site.phone.display}. We'll ask a few questions about your condo, confirm the price, and book your first visit.`,
    },
    {
        q: 'What if I want out?',
        a: 'Email or call us. No contract, no hard feelings. Visits you\'ve already paid for still happen unless you\'d rather we refund them.',
    },
];

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const CLEAN_DAY = 3;

function PlanCalendar() {
    return (
        <figure className="q-calendar">
            <div className="q-calendar-grid" aria-hidden="true">
                {WEEKDAYS.map((day, i) => (
                    <span key={`h${i}`} className="q-calendar-head">
                        {day}
                    </span>
                ))}
                {Array.from({ length: 28 }, (_, i) => (
                    <span key={i} className={i % 7 === CLEAN_DAY ? 'is-clean' : undefined}>
                        {i + 1}
                    </span>
                ))}
            </div>
            <figcaption>Thursdays at 10. Every week, or every other one. You never rebook.</figcaption>
        </figure>
    );
}

export default function SubscriptionPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="Recurring"
                    titleEnd="condo cleaning"
                    intro={<p>Commitment, minus the drama. One monthly price, the same cleaner when we can, and nothing to rebook.</p>}
                    aside={<PlanCalendar />}
                />
                <div className="mil-p-f-15" id="scroll">
                    <Subscription number="01" />
                </div>
                <FAQ number="02" items={planFaq} title="Before you commit." />
            </main>
            <Footer />
        </>
    );
}
