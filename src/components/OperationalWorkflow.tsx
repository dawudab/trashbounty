import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { JOB_TIMELINE } from '../data/mockData';
import { 
  Camera,
  Lock, 
  Trash2, 
  Truck, 
  ClipboardCheck, 
  QrCode, 
  ShieldCheck, 
  ArrowRight,
  ArrowLeft,
  PauseCircle,
  AlertOctagon,
  XCircle
} from 'lucide-react';

export const OperationalWorkflow: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const icons = [Camera, Lock, Trash2, Truck, ClipboardCheck, QrCode];

  return (
    <section id="workflow" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.workflow.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.workflow.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-400 leading-relaxed">
            {t.workflow.desc}
          </p>
        </div>

        {/* Step Selector Pills - responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 mb-8 sm:mb-10">
          {t.workflow.steps.map((item, idx) => {
            const Icon = icons[idx] || Lock;
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`p-3 sm:p-4 rounded-xl text-left rtl:text-right border transition-all flex flex-col justify-between ${
                  isActive
                    ? 'bg-stone-800 border-emerald-500 text-white shadow-md'
                    : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-mono font-bold ${isActive ? 'text-emerald-400' : 'text-stone-500'}`}>
                    {item.step}
                  </span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-stone-500'}`} />
                </div>
                <div className="font-semibold text-xs sm:text-sm leading-tight text-stone-200">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Display */}
        {(() => {
          const current = t.workflow.steps[activeStep];
          const CurrentIcon = icons[activeStep] || Lock;
          return (
            <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 sm:p-8 lg:p-10 shadow-xl">
              <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                
                <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                      <CurrentIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold block">
                        {t.workflow.stageLabel} {current.step}
                      </span>
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white font-['Outfit']">
                        {current.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm md:text-base text-stone-300 leading-relaxed">
                    {current.details}
                  </p>

                  <div className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 sm:p-4 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] sm:text-xs font-bold text-white uppercase tracking-wider mb-1">
                        {t.workflow.securityTitle}
                      </div>
                      <div className="text-xs text-stone-400 leading-relaxed">
                        {current.securityLock}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-stone-800 text-xs gap-3">
                    <span className="text-stone-400">
                      {t.workflow.primaryActor}: <strong className="text-white">{current.actor}</strong>
                    </span>
                    <button
                      onClick={() => setActiveStep((prev) => (prev + 1) % t.workflow.steps.length)}
                      className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      <span>{t.workflow.nextStep}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Visual Sandbox for the Step */}
                <div className="lg:col-span-5 bg-stone-950 border border-stone-800 rounded-xl p-4 sm:p-6 font-mono text-xs text-stone-300">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-800">
                    <span className="text-stone-500">{t.workflow.systemLog}</span>
                    <span className="text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      STAGE_{current.step}_ACTIVE
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="p-2.5 bg-stone-900 rounded border border-stone-800/80">
                      <span className="text-stone-500 block text-[10px]">GEO_LOCK_STATUS</span>
                      <span className="text-emerald-300 text-[11px] sm:text-xs">
                        18.0924° N, 15.9682° W · Geofence radius: 30m
                      </span>
                    </div>

                    <div className="p-2.5 bg-stone-900 rounded border border-stone-800/80">
                      <span className="text-stone-500 block text-[10px]">VERIFICATION_REQUIREMENT</span>
                      <span className="text-amber-300 text-[11px] sm:text-xs">
                        {current.systemReq}
                      </span>
                    </div>

                    <div className="p-2.5 bg-stone-900 rounded border border-stone-800/80">
                      <span className="text-stone-500 block text-[10px]">ESCROW_STATE</span>
                      <span className="text-stone-300 text-[11px] sm:text-xs">
                        {activeStep === 0 ? 'SCOUT_PIN: 0%_UPFRONT · AWAITING_FUNDING' : activeStep === 3 ? 'DISPOSAL_PROOF: CHECK_IN + FACILITY_TICKET' : 'PILOT_ESCROW_POOL: SECURE_PENDING'}
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })()}

        {/* 11-Step Ordered Job Timeline */}
        <div className="mt-10 sm:mt-12">
          <div className="max-w-3xl mb-5">
            <p className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">{t.ops.timelineTag}</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] mb-1">{t.ops.timelineTitle}</h3>
            <p className="text-xs sm:text-sm text-stone-400">{t.ops.timelineDesc}</p>
          </div>
          <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-11 gap-2">
            {JOB_TIMELINE.map((status, i) => (
              <li key={status} className="relative bg-stone-900 border border-stone-800 rounded-xl p-2.5">
                <div className="font-mono text-[10px] font-bold text-emerald-400">{String(i + 1).padStart(2, '0')}</div>
                <div className="text-[11px] sm:text-xs font-semibold text-stone-200 leading-tight">{t.ops.statuses[status]}</div>
              </li>
            ))}
          </ol>
          <p className="mt-4 mb-2 text-[11px] text-stone-400 font-mono uppercase tracking-wider">{t.ops.exceptionsLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {t.ops.exceptions.map((ex, i) => {
              const Icon = [PauseCircle, AlertOctagon, XCircle][i] ?? PauseCircle;
              return (
                <div key={ex.name} className="flex items-start gap-2.5 bg-stone-950 border border-dashed border-amber-500/30 rounded-xl p-3">
                  <Icon className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <span className="font-semibold text-amber-300">{ex.name}</span>
                    <span className="text-stone-400"> — {ex.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
