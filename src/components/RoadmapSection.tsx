import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const RoadmapSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="roadmap" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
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
              <div className="absolute top-0 end-0 p-4 font-mono text-3xl font-bold text-stone-800/40 pointer-events-none">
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
                <span className="text-emerald-400 font-semibold text-end">{item.milestone}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pilot Scorecard */}
        <div className="mt-10 sm:mt-14 bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                {t.roadmap.scorecardTag}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">{t.roadmap.scorecardTitle}</h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-1">{t.roadmap.scorecardDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
            {t.roadmap.scorecardKpis.map((kpi, kIdx) => (
              <div key={kIdx} className="bg-stone-950 border border-stone-800 rounded-xl p-4 flex gap-3">
                <span className="font-mono text-xs font-bold text-emerald-400 shrink-0">{String(kIdx + 1).padStart(2, '0')}</span>
                <div>
                  <div className="text-sm font-semibold text-white mb-0.5">{kpi.label}</div>
                  <div className="text-[11px] text-stone-500 leading-snug">{kpi.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-stone-950/80 border border-emerald-500/20 rounded-xl text-xs text-stone-300 leading-relaxed">
            <strong className="text-emerald-400">{t.roadmap.expansionUnitTitle}: </strong>
            {t.roadmap.expansionUnitFormula}
          </div>
        </div>

        {/* 7-Day City Launch Sprint */}
        <div className="mt-8 sm:mt-10 bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">{t.ops.sprintTag}</span>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">{t.ops.sprintTitle}</h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-1 mb-6">{t.ops.sprintDesc}</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
            {t.ops.sprintDays.map((d) => (
              <li key={d.day} className="bg-stone-950 border border-stone-800 rounded-xl p-3">
                <div className="text-[11px] font-mono font-bold text-emerald-400 mb-1">{d.day}</div>
                <div className="text-xs font-semibold text-white mb-1">{d.title}</div>
                <div className="text-[11px] text-stone-500 leading-snug">{d.desc}</div>
              </li>
            ))}
          </ol>
        </div>

        {/* Multi-City Path */}
        <div className="mt-8 sm:mt-10 bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8">
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">{t.ops.citiesTag}</span>
          <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">{t.ops.citiesTitle}</h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-1 mb-6">{t.ops.citiesDesc}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {t.ops.cities.map((city, i) => (
              <div
                key={city.name}
                className={`rounded-xl p-4 border ${i === 0 ? 'bg-emerald-950/30 border-emerald-500/40' : 'bg-stone-950 border-stone-800 border-dashed'}`}
              >
                <div className={`text-[11px] font-mono font-bold mb-1 ${i === 0 ? 'text-emerald-400' : 'text-stone-500'}`}>{city.status}</div>
                <div className="text-sm font-semibold text-white">{city.name}</div>
                <div className="text-[11px] text-stone-500 mt-1">{city.note}</div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-stone-500 mt-4">{t.ops.citiesDisclaimer}</p>
        </div>

      </div>
    </section>
  );
};
