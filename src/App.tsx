import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IntegrationsGrid } from './components/IntegrationsGrid';
import { FeatureHighlights } from './components/FeatureHighlights';
import { RoiCalculator } from './components/RoiCalculator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingTable } from './components/PricingTable';
import { FAQAccordion } from './components/FAQAccordion';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#111114] text-zinc-100 font-sans selection:bg-violet-500 selection:text-white antialiased">
      {/* Sticky Header */}
      <Header
        onOpenDemoModal={() => setIsDemoModalOpen(true)}
        onScrollToSection={handleScrollToSection}
      />

      {/* Main Content Sections with alternating rhythm */}
      <main>
        {/* Hero (Dark Section) */}
        <Hero
          onOpenDemoModal={() => setIsDemoModalOpen(true)}
          onScrollToPricing={() => handleScrollToSection('pricing')}
        />

        {/* Integrations Grid (Light Section #F4F4F5) */}
        <IntegrationsGrid />

        {/* Core Feature Highlights (Dark Section #111114) */}
        <FeatureHighlights />

        {/* Interactive ROI Calculator (Light Section #F4F4F5) */}
        <RoiCalculator
          onScrollToPricing={() => handleScrollToSection('pricing')}
        />

        {/* Social Proof & Testimonials (Dark Section #16161C) */}
        <TestimonialsSection />

        {/* 3-Tier Pricing Table (Light Section #F4F4F5) */}
        <PricingTable
          onSelectPlan={(planId) => {
            console.log(`Selected plan: ${planId}`);
            setIsDemoModalOpen(true);
          }}
        />

        {/* FAQ Accordion (Dark Section #111114) */}
        <FAQAccordion />

        {/* Final CTA (Dark Section #111114) */}
        <FinalCTA
          onScrollToPricing={() => handleScrollToSection('pricing')}
          onOpenDemoModal={() => setIsDemoModalOpen(true)}
        />
      </main>

      {/* Footer (Dark Section #0C0C0F) */}
      <Footer />

      {/* Interactive Sandbox & Tour Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
