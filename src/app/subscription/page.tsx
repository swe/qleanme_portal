<<<<<<< Updated upstream
export default function Subscription() {
  return (
    <main>
      <h1>Subscription</h1>
    </main>
  );
} 
=======
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import Subscription from '@/components/Subscription';
import FAQ from '@/components/FAQ';
import type { FaqItem } from '@/content/faq';
import { site } from '@/content/site';

export const metadata: Metadata = pageMetadata('Recurring home cleaning plans in Metro Vancouver', 'Weekly and every-two-weeks home cleaning plans in Metro Vancouver. One monthly price with tax included, so you can keep it clean without rebooking.', '/subscription');

const planFaq: FaqItem[] = [
    {
        q: 'How is a plan different from booking every week?',
        a: 'You pay one monthly price and we hold your slot, so you\'re not hunting for a time every week. When we can, it\'s the same cleaner every visit.',
    },
    {
        q: 'Can I skip a visit?',
        a: 'Yes. Let us know 48 hours ahead. If you\'re away for longer, we can pause the plan.',
    },
    {
        q: 'Will it be the same cleaner?',
        a: 'We try to send the same person every visit. If they\'re sick or on holiday, we\'ll tell you who\'s coming instead.',
    },
    {
        q: 'How do I start a plan?',
        a: `Send us a note or call ${site.phone.display}. We'll ask a few questions about your place, confirm the price, and book your first visit.`,
    },
    {
        q: 'How do I cancel?',
        a: 'Email or call us. There\'s no contract and no cancellation fee. Visits you\'ve already paid for still happen unless you\'d rather we refund them.',
    },
];

export default function SubscriptionPage() {
    return (
        <>
            <Header />
            <main id="main">
                <PageHero
                    title="Recurring"
                    titleEnd="home cleaning"
                    intro={<p>Come home to a clean place without having to think about it. One monthly price, the same cleaner when we can, and nothing to rebook.</p>}
                />
                <div className="mil-p-f-15" id="scroll">
                    <Subscription number="01" />
                </div>
                <FAQ number="02" items={planFaq} title="Questions about plans." />
            </main>
            <Footer />
        </>
    );
}
>>>>>>> Stashed changes
