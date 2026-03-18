import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import {
  HeroSection,
  WhyProgramSection,
  WhatYouLearnSection,
  ThreeStepSection,
  PanIndiaSection,
  SyllabusSection,
  PlacementSuccessSection,
  TestimonialsSection,
  FounderSection,
  NewsMediaSection,
  BooksSection,
  CertificatesSection,
  ContactFormSection
} from './LandingPage';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      <main>
        <HeroSection />
        <WhyProgramSection />
        <WhatYouLearnSection />
        <ThreeStepSection />
        <PanIndiaSection />
        <SyllabusSection />
        <PlacementSuccessSection />
        <TestimonialsSection />
        <FounderSection />
        <NewsMediaSection />
        <BooksSection />
        <CertificatesSection />
        <ContactFormSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
