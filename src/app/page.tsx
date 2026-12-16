import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import BasicServices from '@/components/BasicServices';
import HowItWorks from '@/components/HowItWorks';
import WhyUs from '@/components/WhyUs';
import BookingFlow from '@/components/booking/BookingFlow';
import RecurringTeaser from '@/components/RecurringTeaser';
import Reviews from '@/components/Reviews';
import Samples from '@/components/Samples';
import OurStory from '@/components/OurStory';
import Standards from '@/components/Standards';
import FAQ from '@/components/FAQ';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';
import { faq } from '@/content/faq';
import { faqJsonLd } from '@/lib/seo';

export default function Home() {
    return (
        <>
            <Header />
            <main id="main">
                <Hero />
                <Marquee
                    label="What we're about"
                    items={['No calls', 'No waiting', 'No guesswork', 'Your price in seconds', 'Condos only', 'Downtown only', 'No awkward small talk', 'Two cleaners if you\u2019re in a hurry', 'We bring the toys', 'You don\u2019t have to be home']}
                />
                <BasicServices number="01" />
                <HowItWorks number="02" />
                <BookingFlow number="03" />
                <WhyUs number="04" />
                <Standards number="05" />
                <RecurringTeaser number="06" />
                <Reviews number="07" />
                <Samples number="08" />
                <OurStory number="09" />
                <FAQ number="10" />
                <FinalCta />
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />
        </>
    );
}
