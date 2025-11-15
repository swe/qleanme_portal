'use client';

import { useState } from 'react';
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
import DiscountPopup from '@/components/DiscountPopup'

export default function Home() {
  const [isDiscountPopupOpen, setIsDiscountPopupOpen] = useState(false);
  const [popupClicked, setPopupClicked] = useState(false);

  // Автоматическое открытие через 20 секунд (закомментировано)
  // useEffect(() => {
  //   if (!popupClicked) {
  //     const timer = setTimeout(() => {
  //       setIsDiscountPopupOpen(true);
  //     }, 20000);
  
  //     return () => clearTimeout(timer);
  //   }
  // }, [popupClicked]);

  const handleDiscountCardClick = () => {
    setPopupClicked(true);
    setIsDiscountPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsDiscountPopupOpen(false);
  };

  return (
    <main>
      <Header />
      <Hero onDiscountCardClick={handleDiscountCardClick} />
      <BasicServices />
      <AdditionalServices />
      <PriceCalculator />
      <Subscription />
      <About />
      <ClientVoices />
      <FAQ />
      <Footer />
      <DiscountPopup isOpen={isDiscountPopupOpen} onClose={handleClosePopup} />
    </main>
  )
}
