<<<<<<< Updated upstream
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import BasicServices from '@/components/BasicServices'
import AdditionalServices from '@/components/AdditionalServices'
import PriceCalculator from '@/components/PriceCalculator'
import About from '@/components/About'
import MeetTheTeam from '@/components/MeetTheTeam'
import ClientVoices from '@/components/ClientVoices'
import Subscription from '@/components/Subscription'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <BasicServices />
      <AdditionalServices />
      <PriceCalculator />
      <Subscription />
      <About />
      <MeetTheTeam />
      <ClientVoices />
      <FAQ />
      <Footer />
    </main>
  )
=======
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BasicServices from '@/components/BasicServices';
import HowItWorks from '@/components/HowItWorks';
import WhyUs from '@/components/WhyUs';
import BookingFlow from '@/components/booking/BookingFlow';
import RecurringTeaser from '@/components/RecurringTeaser';
import Reviews from '@/components/Reviews';
import Samples from '@/components/Samples';
import MeetTheTeam from '@/components/MeetTheTeam';
import FAQ from '@/components/FAQ';
import FinalCta from '@/components/FinalCta';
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
                <HowItWorks number="02" />
                <BookingFlow number="03" />
                <WhyUs number="04" />
                <RecurringTeaser number="05" />
                <Reviews number="06" />
                <Samples number="07" />
                <MeetTheTeam number="08" />
                <FAQ number={foundersReady ? '09' : '08'} />
                <FinalCta />
            </main>
            <Footer />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faq)) }} />
        </>
    );
>>>>>>> Stashed changes
}
