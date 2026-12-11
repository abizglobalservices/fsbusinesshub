import { useEffect } from 'react';
import useReveal from './hooks/useReveal.js';
import LoadingScreen from './components/LoadingScreen.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FloatingButtons from './components/FloatingButtons.jsx';
import Hero from './sections/Hero.jsx';
import SpecialOffer from './sections/SpecialOffer.jsx';
import FlagCarousel from './sections/FlagCarousel.jsx';
import Services from './sections/Services.jsx';
import HowItWorks from './sections/HowItWorks.jsx';
import VisaServices from './sections/VisaServices.jsx';
import WhyUs from './sections/WhyUs.jsx';
import Testimonials from './sections/Testimonials.jsx';
import Stats from './sections/Stats.jsx';
import Packages from './sections/Packages.jsx';
import Paperwork from './sections/Paperwork.jsx';
import Cta from './sections/Cta.jsx';
import Contact from './sections/Contact.jsx';
import Disclaimer from './sections/Disclaimer.jsx';

export default function App() {
  useReveal();

  /* Smooth anchor scrolling with fixed-header offset, as before. */
  useEffect(() => {
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offsetPosition = target.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      <LoadingScreen />
      <Header />
      <main>
        <Hero />
        <SpecialOffer />
        <FlagCarousel />
        <Services />
        <HowItWorks />
        <VisaServices />
        <WhyUs />
        <Testimonials />
        <Stats />
        <Packages />
        <Paperwork />
        <Cta />
        <Contact />
        <Disclaimer />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
