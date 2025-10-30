import Header from '@/components/Header'
import Hero from '@/components/Hero'
import BasicServices from '@/components/BasicServices'
import AdditionalServices from '@/components/AdditionalServices'
import PriceCalculator from '@/components/PriceCalculator'
import About from '@/components/About'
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
      <ClientVoices />
      <FAQ />
      <Footer />
    </main>
  )
}
