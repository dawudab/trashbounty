import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const RoadmapSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.roadmap.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.roadmap.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.roadmap.desc}
          </p>
        </div>

        {/* 3 Phases Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.roadmap.phases.map((item, idx) => (
            <div
              key={idx}
              className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-emerald-500/40 transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 p-4 font-mono text-3xl font-bold text-stone-800/40 pointer-events-none">
                0{idx + 1}
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                    {item.phase}
                  </span>
                  <span className="text-xs text-stone-400 font-mono">
                    {item.timeline}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] mb-2">
                  {item.title}
                </h3>

                <div className="text-xs font-mono text-amber-400 mb-4">
                  {item.budget}
                </div>

                <p className="text-xs text-stone-300 mb-6 font-medium leading-relaxed">
                  {item.focus}
                </p>

                <ul className="space-y-3 mb-8">
                  {item.points.map((pt, pIdx) => (
                    <li key={pIdx} className="text-xs text-stone-400 flex items-start gap-2.5 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-stone-800 text-xs font-mono text-stone-300 flex items-center justify-between">
                <span className="text-stone-500 text-[10px]">{t.roadmap.kpiLabel}</span>
                <span className="text-emerald-400 font-semibold text-right rtl:text-left">{item.milestone}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
