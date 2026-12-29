import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import { Team } from './components/Team';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { FAQ } from './components/FAQ';
import { Portfolio } from './components/Portfolio';
import { Results } from './components/Results';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const handleOpenContact = (serviceOrProject?: string) => {
    if (serviceOrProject) {
      setPreselectedService(serviceOrProject);
    } else {
      setPreselectedService('');
    }
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setPreselectedService('');
  };

  const handleExploreWork = () => {
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020408] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Global Navbar */}
      <Navbar onOpenContact={() => handleOpenContact()} />

      {/* Main Content Sections */}
      <main className="relative">
        {/* 1. Hero Section */}
        <Hero 
          onOpenContact={() => handleOpenContact()} 
          onExploreWork={handleExploreWork} 
        />

        {/* 2. Statistics Counter Section */}
        <Stats />

        {/* 3. About Section */}
        <About onOpenContact={() => handleOpenContact()} />

        {/* Team Section */}
        <Team />

        {/* 4. Services Section */}
        <Services onOpenContact={(svc) => handleOpenContact(svc)} />

        {/* Process Section */}
        <Process />

        {/* 5. Portfolio Section */}
        <Portfolio onOpenContact={(proj) => handleOpenContact(proj)} />

        {/* 6. Results / Case Studies Section */}
        <Results onOpenContact={() => handleOpenContact()} />

        {/* 7. Testimonials Section */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* 8. Call to Action (CTA) */}
        <CTA onOpenContact={() => handleOpenContact()} />
      </main>

      {/* Global Footer */}
      <Footer onOpenContact={() => handleOpenContact()} />

      {/* Floating Scroll To Top */}
      <ScrollToTop />
      <WhatsAppButton />

      {/* Interactive Contact / Audit Booking Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        preselectedService={preselectedService}
      />
    </div>
  );
}
