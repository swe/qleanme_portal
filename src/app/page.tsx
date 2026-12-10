import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BasicServices from '@/components/BasicServices';
import BookingFlow from '@/components/booking/BookingFlow';
import Reviews from '@/components/Reviews';
import Samples from '@/components/Samples';
import MeetTheTeam from '@/components/MeetTheTeam';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import { faq } from '@/content/faq';
import { foundersReady } from '@/content/site';
import { faqJsonLd } from '@/lib/seo';

export default function Home() {
    return (
        <>
            <Header />
            <main id="main">
                <Hero />
                <BasicServices number="01" />
                <BookingFlow number="02" />
                <Reviews number="03" />
                <Samples number="04" />
                <MeetTheTeam number="05" />
                <FAQ number={foundersReady ? '06' : '05'} />
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />
        </>
    );
}
