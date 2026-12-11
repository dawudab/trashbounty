import React, { useState } from 'react';
import { CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MRU_EXCHANGE_RATE } from '../data/mockData';
import { Calculator, Users, Truck, ShieldCheck, Server } from 'lucide-react';

interface EscrowCalculatorProps {
  currency: CurrencyType;
}

export const EscrowCalculator: React.FC<EscrowCalculatorProps> = ({ currency }) => {
  const { t } = useLanguage();
  
  // Configurable parameters
  const [totalBountyUSD, setTotalBountyUSD] = useState<number>(100);
  const [isScoutedByValidator, setIsScoutedByValidator] = useState<boolean>(true);
  const [cleanersCount, setCleanersCount] = useState<number>(5);
  const [truckLoads, setTruckLoads] = useState<number>(2);

  // Helper currency format
  const fmt = (usd: number) => {
    if (currency === 'MRU') {
      return `${Math.round(usd * MRU_EXCHANGE_RATE).toLocaleString()} MRU`;
    }
    return `$${usd.toFixed(2)}`;
  };

  // Preset handlers
  const applyPreset = (preset: 'small' | 'medium' | 'large' | 'mega') => {
    if (preset === 'small') {
      setTotalBountyUSD(15);
      setIsScoutedByValidator(true);
      setCleanersCount(2);
      setTruckLoads(1);
    } else if (preset === 'medium') {
      setTotalBountyUSD(45);
      setIsScoutedByValidator(true);
      setCleanersCount(4);
      setTruckLoads(2);
    } else if (preset === 'large') {
      setTotalBountyUSD(100);
      setIsScoutedByValidator(true);
      setCleanersCount(6);
      setTruckLoads(2);
    } else if (preset === 'mega') {
      setTotalBountyUSD(250);
      setIsScoutedByValidator(true);
      setCleanersCount(10);
      setTruckLoads(3);
    }
  };

  // Math calculation according to Prospectus
  const pctPlatform = 4;
  const pctValidator = isScoutedByValidator ? 20 : 10;
  
  let pctDriver = 15 + ((truckLoads - 1) * 5);
  if (pctDriver > 25) pctDriver = 25;

  const pctCleaner = 100 - pctPlatform - pctValidator - pctDriver;

  const amtPlatform = totalBountyUSD * (pctPlatform / 100);
  const amtValidator = totalBountyUSD * (pctValidator / 100);
  const amtDriver = totalBountyUSD * (pctDriver / 100);
  const amtCleanerTotal = totalBountyUSD * (pctCleaner / 100);
  const amtCleanerEach = amtCleanerTotal / Math.max(1, cleanersCount);

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.calculator.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.calculator.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.calculator.desc}
          </p>
        </div>

        {/* Preset Selectors */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10 text-xs">
          <span className="text-stone-400 font-medium">{t.calculator.presetsLabel}</span>
          <button
            onClick={() => applyPreset('small')}
            className={`px-3 py-1.5 rounded-lg font-semibold border transition-all ${
              totalBountyUSD === 15 && cleanersCount === 2
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
            }`}
          >
            {t.calculator.presetSmall}
          </button>
          <button
            onClick={() => applyPreset('medium')}
            className={`px-3 py-1.5 rounded-lg font-semibold border transition-all ${
              totalBountyUSD === 45 && cleanersCount === 4
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
            }`}
          >
            {t.calculator.presetMedium}
          </button>
          <button
            onClick={() => applyPreset('large')}
            className={`px-3 py-1.5 rounded-lg font-semibold border transition-all ${
              totalBountyUSD === 100 && cleanersCount === 6
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
            }`}
          >
            {t.calculator.presetLarge}
          </button>
          <button
            onClick={() => applyPreset('mega')}
            className={`px-3 py-1.5 rounded-lg font-semibold border transition-all ${
              totalBountyUSD === 250
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
            }`}
          >
            {t.calculator.presetMega}
          </button>
        </div>

        {/* Main Calculator Layout */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-12">
          
          {/* Controls Column (5 cols) */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-stone-800 bg-stone-900/60 space-y-6 sm:space-y-8">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-400" />
              <span>{t.calculator.configTitle}</span>
            </h3>

            {/* Total Bounty Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {t.calculator.bountyPoolLabel}
                </label>
                <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">
                  {fmt(totalBountyUSD)}
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="500"
                step="5"
                value={totalBountyUSD}
                onChange={(e) => setTotalBountyUSD(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                <span>Min: $15</span>
                <span>Max: $500</span>
              </div>
            </div>

            {/* Validator Scouting Toggle */}
            <div className="p-3.5 sm:p-4 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between">
              <div>
                <label className="text-xs font-bold text-stone-200 block">
                  {t.calculator.scoutedLabel}
                </label>
                <p className="text-[10px] sm:text-[11px] text-stone-400">
                  {isScoutedByValidator 
                    ? t.calculator.scoutedTrue 
                    : t.calculator.scoutedFalse}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  type="checkbox"
                  checked={isScoutedByValidator}
                  onChange={(e) => setIsScoutedByValidator(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-stone-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            {/* Cleaners Count Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {t.calculator.cleanersLabel}
                </label>
                <span className="text-base sm:text-lg font-bold text-white font-mono">
                  {cleanersCount}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={cleanersCount}
                onChange={(e) => setCleanersCount(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <p className="text-[10px] sm:text-[11px] text-stone-500 mt-1">
                {t.calculator.cleanersHelp}
              </p>
            </div>

            {/* Truck Loads Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {t.calculator.truckLoadsLabel}
                </label>
                <span className="text-base sm:text-lg font-bold text-amber-400 font-mono">
                  {truckLoads}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                step="1"
                value={truckLoads}
                onChange={(e) => setTruckLoads(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <p className="text-[10px] sm:text-[11px] text-stone-500 mt-1">
                {t.calculator.truckLoadsHelp}
              </p>
            </div>

          </div>

          {/* Results Column (7 cols) */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                  {t.calculator.splitTitle}
                </h3>
                <span className="text-[10px] sm:text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
                  {t.calculator.splitBadge}
                </span>
              </div>

              {/* Dynamic Visual Ratio Bar */}
              <div className="h-9 sm:h-10 w-full rounded-xl overflow-hidden flex font-mono text-[10px] sm:text-[11px] font-bold text-white border border-stone-700 mb-6 shadow-inner bg-stone-950">
                <div
                  className="bg-emerald-600 flex items-center justify-center transition-all duration-300 overflow-hidden px-1"
                  style={{ width: `${pctCleaner}%` }}
                >
                  {pctCleaner}%
                </div>
                <div
                  className="bg-amber-600 flex items-center justify-center transition-all duration-300 overflow-hidden px-1"
                  style={{ width: `${pctDriver}%` }}
                >
                  {pctDriver}%
                </div>
                <div
                  className="bg-purple-600 flex items-center justify-center transition-all duration-300 overflow-hidden px-1"
                  style={{ width: `${pctValidator}%` }}
                >
                  {pctValidator}%
                </div>
                <div
                  className="bg-stone-700 flex items-center justify-center transition-all duration-300 overflow-hidden px-1"
                  style={{ width: `${pctPlatform}%` }}
                >
                  4%
                </div>
              </div>

              {/* Detailed Stakeholder Payout Rows */}
              <div className="space-y-3">
                
                {/* Cleaners Row */}
                <div className="p-3.5 sm:p-4 bg-emerald-950/30 border border-emerald-500/30 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-white flex items-center gap-2">
                        {t.calculator.cleanersPool} ({pctCleaner}%)
                      </div>
                      <div className="text-[10px] sm:text-xs text-stone-400">
                        {t.calculator.cleanersSplitHelp} ({cleanersCount})
                      </div>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left">
                    <div className="text-base sm:text-lg font-bold text-emerald-400 font-mono">
                      {fmt(amtCleanerTotal)}
                    </div>
                    <div className="text-[10px] sm:text-xs font-semibold text-emerald-300 font-mono">
                      {fmt(amtCleanerEach)} / {t.calculator.eachWorker}
                    </div>
                  </div>
                </div>

                {/* Driver Row */}
                <div className="p-3.5 sm:p-4 bg-amber-950/30 border border-amber-500/30 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-white">
                        {t.calculator.driverPool} ({pctDriver}%)
                      </div>
                      <div className="text-[10px] sm:text-xs text-stone-400">
                        {t.calculator.driverHelp} ({truckLoads})
                      </div>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left">
                    <div className="text-base sm:text-lg font-bold text-amber-400 font-mono">
                      {fmt(amtDriver)}
                    </div>
                  </div>
                </div>

                {/* Validator Row */}
                <div className="p-3.5 sm:p-4 bg-purple-950/30 border border-purple-500/30 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-white">
                        {t.calculator.validatorPool} ({pctValidator}%)
                      </div>
                      <div className="text-[10px] sm:text-xs text-stone-400">
                        {isScoutedByValidator ? t.calculator.validatorHelpTrue : t.calculator.validatorHelpFalse}
                      </div>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left">
                    <div className="text-base sm:text-lg font-bold text-purple-400 font-mono">
                      {fmt(amtValidator)}
                    </div>
                  </div>
                </div>

                {/* Platform Fee Row */}
                <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-stone-800 text-stone-400 flex items-center justify-center shrink-0">
                      <Server className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-stone-300">
                        {t.calculator.platformFee}
                      </div>
                      <div className="text-[10px] text-stone-500">
                        {t.calculator.platformHelp}
                      </div>
                    </div>
                  </div>
                  <div className="text-right rtl:text-left font-mono font-bold text-stone-300 text-xs sm:text-sm">
                    {fmt(amtPlatform)}
                  </div>
                </div>

              </div>
            </div>

            <div className="pt-3 border-t border-stone-800 text-[10px] sm:text-[11px] text-stone-400 flex flex-col sm:flex-row justify-between gap-1.5">
              <span>{t.calculator.footerCashless}</span>
              <span className="font-mono text-emerald-400">{t.calculator.footerSameDay}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
