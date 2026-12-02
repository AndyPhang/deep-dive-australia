/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExpeditionsSection } from './components/ExpeditionsSection';
import { ConditionsCalendarSection } from './components/ConditionsCalendarSection';
import { SafetyFleetSection } from './components/SafetyFleetSection';
import { EquipmentSection } from './components/EquipmentSection';
import { LogbookGallerySection } from './components/LogbookGallerySection';
import {
  ConciergeFooterSection,
  InquiryPrefill,
} from './components/ConciergeFooterSection';
import { DiveDeparture } from './data/expeditionsData';

export default function App() {
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReserveExpedition = (expeditionTitle: string) => {
    setInquiryPrefill({
      expedition: expeditionTitle,
      preferredDate: '',
      notes: `Requesting private berth availability and dive profile briefing for ${expeditionTitle}.`,
      timestamp: Date.now(),
    });
    scrollToSection('#inquiries');
  };

  const handleHoldSpot = (departure: DiveDeparture) => {
    setInquiryPrefill({
      expedition: departure.expeditionName,
      preferredDate: departure.date,
      notes: `Holding spot on ${departure.vessel} departing ${departure.date} for ${departure.site} ($${departure.priceAud.toLocaleString('en-AU')} AUD).`,
      timestamp: Date.now(),
    });
    scrollToSection('#inquiries');
  };

  return (
    <div className="min-h-screen bg-[#0B132B] text-[#F0F4F8]">
      <Navbar onBookClick={() => scrollToSection('#inquiries')} />

      <main>
        <HeroSection
          onExploreClick={() => scrollToSection('#expeditions')}
          onConditionsClick={() => scrollToSection('#conditions')}
        />

        <ExpeditionsSection onReserveExpedition={handleReserveExpedition} />

        <ConditionsCalendarSection onHoldSpot={handleHoldSpot} />

        <SafetyFleetSection />

        <EquipmentSection />

        <LogbookGallerySection />
      </main>

      <ConciergeFooterSection prefill={inquiryPrefill} />
    </div>
  );
}
