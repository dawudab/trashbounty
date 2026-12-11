import React from 'react';
import { CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ArrowLeft, MapPin, Coins, Sparkles } from 'lucide-react';

interface HeroProps {
  currency: CurrencyType;
  onOpenProspectus: () => void;
}

export const Hero: React.FC<HeroProps> = ({ currency, onOpenProspectus }) => {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 bg-stone-900 text-stone-100 overflow-hidden border-b border-stone-800">
      {/* Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Subtle ambient glows */}
      <div className="absolute top-1/4 right-5 sm:right-10 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-5 left-5 sm:left-10 w-60 sm:w-80 h-60 sm:h-80 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          
          {/* Civic context kicker */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-400 mb-5 sm:mb-6">
            <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              {t.hero.kickerLoc}
            </span>
            <span className="text-stone-600" aria-hidden="true">·</span>
            <span className="text-stone-300">{t.hero.kickerProtocol}</span>
            <span className="text-stone-600 hidden sm:inline" aria-hidden="true">·</span>
            <span className="text-stone-400 hidden sm:inline">{t.hero.kickerMobile}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-['Outfit'] leading-[1.12] mb-5 sm:mb-6">
            {t.hero.titleLine1}<br />
            <span className="text-emerald-400">{t.hero.titleLine2}</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-stone-300 leading-relaxed mb-8 sm:mb-10 max-w-2xl font-normal">
            {t.hero.desc}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-10 sm:mb-14">
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              <span>{t.hero.ctaDemo}</span>
              <ArrowIcon className="w-4 h-4" />
            </a>

            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 font-semibold text-sm transition-all hover:-translate-y-0.5"
            >
              <Coins className="w-4 h-4 text-emerald-400" />
              <span>{t.hero.ctaCalculator}</span>
            </a>

            <button
              onClick={onOpenProspectus}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-stone-400 hover:text-stone-200 text-xs sm:text-sm font-medium transition-colors"
            >
              {t.hero.ctaProspectus}
            </button>
          </div>

          {/* Operational Guarantees Checklist */}
          <div className="pt-6 sm:pt-8 border-t border-stone-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-xs">
            <div className="bg-stone-900/40 p-2.5 sm:p-0 rounded-lg sm:bg-transparent">
              <div className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{t.hero.statLabor}</div>
              <div className="text-stone-400 font-medium mt-0.5 text-[11px] sm:text-xs">{t.hero.statLaborLabel}</div>
            </div>
            <div className="bg-stone-900/40 p-2.5 sm:p-0 rounded-lg sm:bg-transparent">
              <div className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{t.hero.statPayout}</div>
              <div className="text-stone-400 font-medium mt-0.5 text-[11px] sm:text-xs">{t.hero.statPayoutLabel}</div>
            </div>
            <div className="bg-stone-900/40 p-2.5 sm:p-0 rounded-lg sm:bg-transparent">
              <div className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{t.hero.statEvidence}</div>
              <div className="text-stone-400 font-medium mt-0.5 text-[11px] sm:text-xs">{t.hero.statEvidenceLabel}</div>
            </div>
            <div className="bg-stone-900/40 p-2.5 sm:p-0 rounded-lg sm:bg-transparent">
              <div className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{t.hero.statTiers}</div>
              <div className="text-stone-400 font-medium mt-0.5 text-[11px] sm:text-xs">{t.hero.statTiersLabel}</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
