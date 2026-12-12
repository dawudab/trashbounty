import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check } from 'lucide-react';

export const VettingMatrix: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="vetting" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.vetting.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.vetting.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.vetting.desc}
          </p>
        </div>

        {/* 5 Tiers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {t.vetting.tiers.map((tier, idx) => (
            <div
              key={idx}
              className="bg-stone-950 border border-stone-800 rounded-2xl p-5 flex flex-col justify-between hover:border-stone-700 transition-colors"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-stone-500 font-bold">
                    TIER 0{idx + 1}
                  </span>
                  <span className={`text-[10px] sm:text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
                    idx === 0
                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/30'
                      : idx === 1
                      ? 'bg-cyan-950/60 text-cyan-400 border-cyan-500/30'
                      : idx === 2
                      ? 'bg-blue-950/60 text-blue-400 border-blue-500/30'
                      : idx === 3
                      ? 'bg-amber-950/60 text-amber-400 border-amber-500/30'
                      : 'bg-purple-950/60 text-purple-400 border-purple-500/30'
                  }`}>
                    {tier.frictionLevel}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit'] mb-1">
                  {tier.role}
                </h3>
                <p className="text-xs text-stone-400 mb-4 min-h-[30px]">
                  {tier.target}
                </p>

                <div className="mb-4 text-xs text-stone-300 bg-stone-900/60 p-3 rounded-xl border border-stone-800/80 leading-relaxed">
                  <strong className="text-white block mb-1">{t.vetting.coreResp}</strong>
                  {tier.responsibility}
                </div>

                {/* Vetting Locks Checklist */}
                <div className="space-y-2 mb-6">
                  <span className="text-[11px] font-mono font-semibold text-stone-400 block uppercase">
                    {t.vetting.locksTitle}
                  </span>
                  {tier.requirements.map((req, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2 text-xs text-stone-300 leading-snug">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 text-[11px] font-mono text-stone-400">
                <span className="block text-[10px] text-stone-500">{t.vetting.clearanceLabel}</span>
                <span className="text-stone-200">{tier.financialAccess}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
