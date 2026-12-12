import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Ghost, Truck, ShieldAlert, WifiOff, LockKeyhole, Compass, AlertTriangle, Hand, Scale, CheckSquare, Users2 } from 'lucide-react';

export const SecurityArchitecture: React.FC = () => {
  const { t } = useLanguage();
  const icons = [Ghost, Truck, Compass, ShieldAlert, WifiOff];

  return (
    <section id="security" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.security.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.security.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.security.desc}
          </p>
        </div>

        {/* Security Defense Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10">
          {t.security.items.map((item, idx) => {
            const Icon = icons[idx] || Ghost;
            return (
              <div
                key={idx}
                className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 hover:border-stone-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5 sm:mb-6">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-stone-800 flex items-center justify-center text-white shrink-0">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold text-stone-400 bg-stone-950 px-3 py-1 rounded-full border border-stone-800">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] mb-3">
                    {item.title}
                  </h3>

                  <div className="mb-4 p-3 bg-stone-950/80 rounded-xl border border-stone-800/80 text-xs">
                    <span className="font-bold text-red-400 block mb-0.5">{item.threatTitle}</span>
                    <span className="text-stone-400 leading-relaxed">{item.threat}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                    {item.solution}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800 text-xs font-mono text-emerald-400 flex items-center gap-2">
                  <LockKeyhole className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.techSpec}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Worker Safety & Eligible Waste Guardrails */}
        <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider mb-1">
                {t.security.safetyTag}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] mb-2">
                {t.security.safetyTitle}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {t.security.safetyDesc}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full lg:w-auto shrink-0 text-xs">
            {t.security.safetyRules.map((rule, rIdx) => (
              <div key={rIdx} className="bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-stone-300 font-medium">
                {rule}
              </div>
            ))}
          </div>
        </div>

        {/* Stop-Work & Worker Protection */}
        <div className="mt-8 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-stone-900 border border-red-500/30 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                <Hand className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">{t.ops.stopTag}</div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{t.ops.stopTitle}</h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-4">{t.ops.stopDesc}</p>
            <div className="text-[11px] font-mono font-semibold text-stone-400 uppercase mb-2">{t.ops.stopTriggersLabel}</div>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {t.ops.stopTriggers.map((trig) => (
                <span key={trig} className="text-xs px-2.5 py-1 rounded-lg bg-red-950/40 border border-red-500/30 text-red-200">
                  {trig}
                </span>
              ))}
            </div>
            <div className="text-[11px] font-mono font-semibold text-stone-400 uppercase mb-2">{t.ops.stopProtectionsLabel}</div>
            <ul className="space-y-1.5">
              {t.ops.stopProtections.map((pr) => (
                <li key={pr} className="text-xs text-stone-300 flex items-start gap-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pr}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-stone-900 border border-purple-500/30 rounded-2xl p-6 flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Users2 className="w-5 h-5 text-purple-400" />
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">{t.ops.separationTitle}</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">{t.ops.separationDesc}</p>
            </div>
            <div className="bg-stone-900 border border-amber-500/30 rounded-2xl p-6 flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Scale className="w-5 h-5 text-amber-400" />
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">{t.ops.disposalTitle}</h3>
              </div>
              <div className="space-y-2.5">
                {t.ops.disposalLayers.map((l) => (
                  <div key={l.title} className="text-xs">
                    <div className="font-semibold text-amber-300">{l.title}</div>
                    <div className="text-stone-400">{l.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 6-Gate Route Readiness */}
        <div className="mt-8 bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">{t.ops.gatesTag}</div>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] mb-2">{t.ops.gatesTitle}</h3>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">{t.ops.gatesDesc}</p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {t.ops.gates.map((gate, i) => (
              <li key={gate.name} className="bg-stone-950 border border-stone-800 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-6 h-6 rounded-full bg-emerald-600/20 text-emerald-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm font-bold text-white">{gate.name}</span>
                </div>
                <ul className="space-y-1.5">
                  {gate.items.map((item) => (
                    <li key={item} className="text-xs text-stone-400 flex items-start gap-2 leading-snug">
                      <CheckSquare className="w-3.5 h-3.5 text-emerald-500/70 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
};
