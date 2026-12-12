import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Building2, Wallet, HeartHandshake, AlertCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export const ThreePillars: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="vision" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.pillars.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.pillars.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.pillars.desc}
          </p>
        </div>

        {/* 3 Core Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 sm:mb-6">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-medium text-emerald-400 uppercase tracking-wider mb-1">
                {t.pillars.p1Tag}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] mb-2 sm:mb-3">
                {t.pillars.p1Title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                {t.pillars.p1Desc}
              </p>
            </div>
            <div className="pt-4 border-t border-stone-700/60 text-xs text-stone-400 font-mono flex items-center justify-between">
              <span>{t.pillars.p1Footer}</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-6 sm:p-8 hover:border-amber-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-5 sm:mb-6">
                <Wallet className="w-6 h-6" />
              </div>
              <div className="text-xs font-medium text-amber-400 uppercase tracking-wider mb-1">
                {t.pillars.p2Tag}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] mb-2 sm:mb-3">
                {t.pillars.p2Title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                {t.pillars.p2Desc}
              </p>
            </div>
            <div className="pt-4 border-t border-stone-700/60 text-xs text-stone-400 font-mono flex items-center justify-between">
              <span>{t.pillars.p2Footer}</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="bg-stone-800/80 border border-stone-700/80 rounded-2xl p-6 sm:p-8 hover:border-blue-500/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5 sm:mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div className="text-xs font-medium text-blue-400 uppercase tracking-wider mb-1">
                {t.pillars.p3Tag}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] mb-2 sm:mb-3">
                {t.pillars.p3Title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                {t.pillars.p3Desc}
              </p>
            </div>
            <div className="pt-4 border-t border-stone-700/60 text-xs text-stone-400 font-mono flex items-center justify-between">
              <span>{t.pillars.p3Footer}</span>
            </div>
          </div>

        </div>

        {/* Plain-language promises for donors and workers */}
        <div className="mt-8 sm:mt-12 grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2 bg-stone-950 border border-emerald-500/30 rounded-2xl p-5">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-3">{t.ops.donorMsgTag}</div>
            <ol className="flex flex-col sm:flex-row gap-3">
              {t.ops.donorSteps.map((step, i) => (
                <li key={step.title} className="flex-1 flex gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <div>
                    <div className="text-sm font-bold text-white">{step.title}</div>
                    <div className="text-xs text-stone-400 leading-snug">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-3 bg-stone-950 border border-amber-500/30 rounded-2xl p-5">
            <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-3">{t.ops.workerMsgTag}</div>
            <ol className="flex flex-col sm:flex-row gap-3">
              {t.ops.workerSteps.map((step, i) => (
                <li key={step.title} className="flex-1 flex gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <div>
                    <div className="text-sm font-bold text-white">{step.title}</div>
                    <div className="text-xs text-stone-400 leading-snug">{step.desc}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Local Nuance Callout */}
        <div className="mt-8 sm:mt-12 bg-stone-800/40 border border-stone-700/60 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 sm:gap-4">
            <AlertCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              <strong className="text-white block sm:inline sm:mr-1">{t.pillars.calloutTitle}</strong>
              {t.pillars.calloutDesc}
            </div>
          </div>
          <a
            href="#workflow"
            className="shrink-0 text-xs sm:text-sm font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1.5"
          >
            <span>{t.pillars.calloutLink}</span>
            <ArrowIcon className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
