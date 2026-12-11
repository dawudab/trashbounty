import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Ghost, Truck, ShieldAlert, WifiOff, LockKeyhole } from 'lucide-react';

export const SecurityArchitecture: React.FC = () => {
  const { t } = useLanguage();
  const icons = [Ghost, Truck, ShieldAlert, WifiOff];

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

        {/* 4 Security Defense Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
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

      </div>
    </section>
  );
};
