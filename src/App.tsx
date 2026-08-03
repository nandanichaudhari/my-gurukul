import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutStory } from './components/AboutStory';
import { PhilosophyPillars } from './components/PhilosophyPillars';
import { PathwaysExplorer } from './components/PathwaysExplorer';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DailySutraSection } from './components/DailySutraSection';
import { LearningMethodology } from './components/LearningMethodology';
import { CampusSanctuaries } from './components/CampusSanctuaries';
import { CommunityEvents } from './components/CommunityEvents';
import { LineageFaculty } from './components/LineageFaculty';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WisdomSearchModal } from './components/WisdomSearchModal';
import { InquiryModal } from './components/InquiryModal';

export default function App() {
  const [wisdomSearchOpen, setWisdomSearchOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedPathwayForInquiry, setSelectedPathwayForInquiry] = useState<string | undefined>(undefined);

  const handleOpenInquiry = (pathwayName?: string) => {
    setSelectedPathwayForInquiry(pathwayName);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#212B26] font-sans selection:bg-[#C86D51]/20 selection:text-[#2C3E35]">
      {/* Top Fixed Navbar */}
      <Navbar
        onOpenWisdomSearch={() => setWisdomSearchOpen(true)}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Main Storytelling Journey */}
      <main>
        {/* Section 01: Hero */}
        <Hero
          onOpenWisdomSearch={() => setWisdomSearchOpen(true)}
          onOpenInquiry={handleOpenInquiry}
        />

        {/* Section 02: About My Gurukul (Story, Vision, Mission) */}
        <AboutStory />

        {/* Section 03: Our Philosophy & Ethos Pillars */}
        <PhilosophyPillars />

        {/* Section 04: Wisdom Pathways (Curriculum & Programs) */}
        <PathwaysExplorer onOpenInquiry={handleOpenInquiry} />

        {/* Section 05: Why Choose Us (The Gurukul Difference) */}
        <WhyChooseUs />

        {/* Daily Sutra Contemplation */}
        <DailySutraSection />

        {/* Learning Methodology */}
        <LearningMethodology />

        {/* Section 06: Sanctuaries & Global Campuses */}
        <CampusSanctuaries />

        {/* Section 07: Sangha & Community Moments */}
        <CommunityEvents />

        {/* Section 08: Lineage Faculty & Seeker Reflections */}
        <LineageFaculty />

        {/* Section 09: Frequently Asked Questions */}
        <FaqSection />

        {/* Section 10: Admissions & Contact Dialogue */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <WisdomSearchModal
        isOpen={wisdomSearchOpen}
        onClose={() => setWisdomSearchOpen(false)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        preselectedPathway={selectedPathwayForInquiry}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

