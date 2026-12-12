/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CurrencyType } from './types';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ThreePillars } from './components/ThreePillars';
import { OperationalWorkflow } from './components/OperationalWorkflow';
import { InteractiveDeviceDemo } from './components/InteractiveDeviceDemo';
import { EscrowCalculator } from './components/EscrowCalculator';
import { ImpactReceiptInspector } from './components/ImpactReceiptInspector';
import { SecurityArchitecture } from './components/SecurityArchitecture';
import { VettingMatrix } from './components/VettingMatrix';
import { RoadmapSection } from './components/RoadmapSection';
import { FaqSection } from './components/FaqSection';
import { ProspectusModal } from './components/ProspectusModal';
import { BringToCityModal } from './components/BringToCityModal';
import { Footer } from './components/Footer';

function MainApp() {
  const [currency, setCurrency] = useState<CurrencyType>('USD');
  const [isProspectusOpen, setIsProspectusOpen] = useState<boolean>(false);
  const [isCityModalOpen, setIsCityModalOpen] = useState<boolean>(false);
  const { isRTL } = useLanguage();

  const scrollToEvidence = () => {
    const el = document.getElementById('evidence');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen overflow-x-clip bg-stone-900 text-stone-100 flex flex-col selection:bg-emerald-600 selection:text-white ${isRTL ? 'font-arabic' : ''}`}>
      {/* Decluttered Responsive Navigation Bar */}
      <Navbar
        currency={currency}
        onCurrencyToggle={setCurrency}
        onOpenProspectus={() => setIsProspectusOpen(true)}
        onOpenCityModal={() => setIsCityModalOpen(true)}
      />

      {/* Main Sections */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero & Civic Kicker */}
        <Hero
          currency={currency}
          onOpenProspectus={() => setIsProspectusOpen(true)}
        />

        {/* 2. Core Pillars & Nouakchott Crisis Framing */}
        <ThreePillars />

        {/* 3. The 5-Stage Operational Lifecycle */}
        <OperationalWorkflow />

        {/* 4. The Live Interactive 4-Role Prototype Device Sandbox */}
        <InteractiveDeviceDemo
          currency={currency}
          onOpenReceipt={scrollToEvidence}
        />

        {/* 5. Dynamic Smart Escrow & Economic Payout Calculator */}
        <EscrowCalculator currency={currency} />

        {/* 6. Verifiable Chain of Evidence & Impact Receipt Inspector */}
        <ImpactReceiptInspector currency={currency} />

        {/* 7. Watertight Fraud Prevention & Cryptographic Defense */}
        <SecurityArchitecture />

        {/* 8. 4-Tier Onboarding Friction & Vetting Matrix */}
        <VettingMatrix />

        {/* 9. Go-To-Market & Rollout Strategy Roadmap */}
        <RoadmapSection />

        {/* 10. Comprehensive Searchable FAQ */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenProspectus={() => setIsProspectusOpen(true)}
        onOpenCityModal={() => setIsCityModalOpen(true)}
      />

      {/* Full 6-Page Prospectus Reader Modal */}
      <ProspectusModal
        isOpen={isProspectusOpen}
        onClose={() => setIsProspectusOpen(false)}
      />

      {/* Bring Global Trash Bounties to My City Modal */}
      <BringToCityModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
