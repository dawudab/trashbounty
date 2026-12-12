import React, { useState } from 'react';
import { CurrencyType, JobTier } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ESCROW_RULES, TIER_RULES, computeSplit, formatMoney } from '../data/mockData';
import { Calculator, Users, Truck, ShieldCheck, Server, Compass, CheckCircle2, AlertTriangle, FlaskConical } from 'lucide-react';

interface EscrowCalculatorProps {
  currency: CurrencyType;
}

type Preset = 'small' | 'medium' | 'large' | 'mega';

const PRESETS: Record<Preset, { tier: JobTier; bounty: number; scouted: boolean; validator: number; cleaners: number; loads: number }> = {
  small: { tier: 'small', bounty: 20, scouted: true, validator: 10, cleaners: 2, loads: 1 },
  medium: { tier: 'medium', bounty: 45, scouted: true, validator: 12, cleaners: 4, loads: 2 },
  large: { tier: 'large', bounty: 100, scouted: true, validator: 15, cleaners: 6, loads: 2 },
  mega: { tier: 'large', bounty: 250, scouted: false, validator: 17, cleaners: 10, loads: 3 },
};

const MIN_BOUNTY = 15;
const MAX_BOUNTY = 500;

export const EscrowCalculator: React.FC<EscrowCalculatorProps> = ({ currency }) => {
  const { t } = useLanguage();
  const c = t.calculator;

  const [totalBountyUSD, setTotalBountyUSD] = useState<number>(PRESETS.large.bounty);
  const [jobTier, setJobTier] = useState<JobTier>(PRESETS.large.tier);
  const [isScouted, setIsScouted] = useState<boolean>(PRESETS.large.scouted);
  const [validatorCoordPct, setValidatorCoordPct] = useState<number>(PRESETS.large.validator);
  const [cleanersCount, setCleanersCount] = useState<number>(PRESETS.large.cleaners);
  const [truckLoads, setTruckLoads] = useState<number>(PRESETS.large.loads);

  const fmt = (usd: number) => formatMoney(usd, currency);
  const tierRules = TIER_RULES[jobTier];

  // All 5-role math lives in computeSplit so the calculator, demo and receipt can never disagree.
  const split = computeSplit({
    totalUSD: totalBountyUSD,
    tier: jobTier,
    scouted: isScouted,
    validatorPct: validatorCoordPct,
    loads: truckLoads,
    cleaners: cleanersCount,
  });
  const { pct, amt } = split;

  const applyPreset = (p: Preset) => {
    const cfg = PRESETS[p];
    setJobTier(cfg.tier);
    setTotalBountyUSD(cfg.bounty);
    setIsScouted(cfg.scouted);
    setValidatorCoordPct(cfg.validator);
    setCleanersCount(cfg.cleaners);
    setTruckLoads(cfg.loads);
  };

  const isPresetActive = (p: Preset) => {
    const cfg = PRESETS[p];
    return (
      jobTier === cfg.tier &&
      totalBountyUSD === cfg.bounty &&
      isScouted === cfg.scouted &&
      pct.validator === Math.min(cfg.validator, split.maxValidatorPct) &&
      split.cleaners === cfg.cleaners &&
      split.loads === cfg.loads
    );
  };

  const presetLabels: Record<Preset, string> = {
    small: c.presetSmall,
    medium: c.presetMedium,
    large: c.presetLarge,
    mega: c.presetMega,
  };

  const tierLabel = (tier: JobTier) => (tier === 'small' ? c.tierSmall : tier === 'medium' ? c.tierMedium : c.tierLarge);

  const pctBalanced = split.sumPct === 100;
  const amtBalanced = Math.abs(split.sumAmt - totalBountyUSD) < 0.005;
  const rulesHold = pct.scout + pct.validator <= ESCROW_RULES.oversightCapPct && pct.cleaner >= 51 && pct.cleaner <= 71;
  const allBalanced = pctBalanced && amtBalanced && rulesHold;

  const rows = [
    {
      key: 'cleaner',
      icon: Users,
      tone: 'emerald',
      label: `${c.cleanersPool} (${pct.cleaner}%)`,
      help: `${c.cleanersSplitHelp}: ${split.cleaners}`,
      total: amt.cleaner,
      per: `${fmt(split.perCleaner)} ${c.eachWorker}`,
    },
    {
      key: 'driver',
      icon: Truck,
      tone: 'amber',
      label: `${c.driverPool} (${pct.driver}%)`,
      help: `${c.driverHelp}: ${split.loads}`,
      total: amt.driver,
      per: `${fmt(split.perDriver)} ${c.perDriver}`,
    },
    {
      key: 'validator',
      icon: ShieldCheck,
      tone: 'purple',
      label: `${c.validatorPool} (${pct.validator}%)`,
      help: pct.validator > ESCROW_RULES.validatorMinPct ? c.validatorHelpActive : c.validatorHelpStandard,
      total: amt.validator,
    },
    {
      key: 'scout',
      icon: Compass,
      tone: 'cyan',
      label: `${c.scoutPool} (${pct.scout}%)`,
      help: isScouted ? c.scoutHelpTrue : c.scoutHelpFalse,
      total: amt.scout,
    },
  ] as const;

  const toneClasses: Record<string, { box: string; icon: string; text: string; sub: string }> = {
    emerald: { box: 'bg-emerald-950/30 border-emerald-500/30', icon: 'bg-emerald-500/20 text-emerald-400', text: 'text-emerald-400', sub: 'text-emerald-300' },
    amber: { box: 'bg-amber-950/30 border-amber-500/30', icon: 'bg-amber-500/20 text-amber-400', text: 'text-amber-400', sub: 'text-amber-300' },
    purple: { box: 'bg-purple-950/30 border-purple-500/30', icon: 'bg-purple-500/20 text-purple-400', text: 'text-purple-400', sub: 'text-purple-300' },
    cyan: { box: 'bg-cyan-950/30 border-cyan-500/30', icon: 'bg-cyan-500/20 text-cyan-400', text: 'text-cyan-400', sub: 'text-cyan-300' },
  };

  const bar = [
    { pct: pct.cleaner, cls: 'bg-emerald-600' },
    { pct: pct.driver, cls: 'bg-amber-600' },
    { pct: pct.validator, cls: 'bg-purple-600' },
    { pct: pct.scout, cls: 'bg-cyan-600' },
    { pct: pct.platform, cls: 'bg-stone-700' },
  ].filter((s) => s.pct > 0);

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-stone-950 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {c.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {c.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {c.desc}
          </p>
        </div>

        {/* Pilot blueprint disclosure */}
        <div className="mb-6 sm:mb-8 p-3 sm:p-3.5 rounded-xl border border-amber-500/30 bg-amber-950/20 flex items-start gap-2.5 text-xs text-amber-200/90 max-w-3xl">
          <FlaskConical className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-amber-300">{t.ops.blueprintBadge}.</strong> {t.ops.blueprintNote}
          </span>
        </div>

        {/* Preset Selectors */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10 text-xs">
          <span className="text-stone-400 font-medium">{c.presetsLabel}</span>
          {(Object.keys(PRESETS) as Preset[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => applyPreset(p)}
              aria-pressed={isPresetActive(p)}
              className={`px-3 py-1.5 rounded-lg font-semibold border transition-all ${
                isPresetActive(p)
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                  : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              {presetLabels[p]}
            </button>
          ))}
        </div>

        {/* Main Calculator Layout */}
        <div className="bg-stone-900 border border-stone-800 rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-12">

          {/* Controls Column */}
          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-e border-stone-800 bg-stone-900/60 space-y-6 sm:space-y-7">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-400" />
              <span>{c.configTitle}</span>
            </h3>

            {/* Total Bounty Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="calc-bounty" className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {c.bountyPoolLabel}
                </label>
                <span className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">{fmt(totalBountyUSD)}</span>
              </div>
              <input
                id="calc-bounty"
                type="range"
                min={MIN_BOUNTY}
                max={MAX_BOUNTY}
                step="5"
                value={totalBountyUSD}
                onChange={(e) => setTotalBountyUSD(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-stone-500 font-mono mt-1">
                <span>{c.minLabel}: {fmt(MIN_BOUNTY)}</span>
                <span>{c.maxLabel}: {fmt(MAX_BOUNTY)}</span>
              </div>
            </div>

            {/* Job Size / Tier Selector */}
            <div>
              <span className="text-xs font-semibold text-stone-300 uppercase tracking-wider block mb-2">{c.tierLabel}</span>
              <div className="grid grid-cols-3 gap-2">
                {(['small', 'medium', 'large'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setJobTier(tier)}
                    aria-pressed={jobTier === tier}
                    className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all ${
                      jobTier === tier
                        ? 'bg-cyan-600/20 border-cyan-500 text-cyan-200'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700'
                    }`}
                  >
                    <div className="leading-tight">{tierLabel(tier)}</div>
                    <div className="text-[10px] font-mono text-cyan-400 mt-0.5">
                      {TIER_RULES[tier].scoutPct}% {c.scoutShort}
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-[10px] sm:text-[11px] text-stone-500 mt-1.5 font-mono">
                {c.tierCaps.replace('{c}', String(tierRules.maxCleaners)).replace('{d}', String(tierRules.maxDrivers))}
              </p>
            </div>

            {/* Scouted Toggle */}
            <div className="p-3.5 sm:p-4 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between gap-3">
              <div>
                <label htmlFor="calc-scouted" className="text-xs font-bold text-stone-200 block cursor-pointer">
                  {c.scoutedLabel}
                </label>
                <p className="text-[10px] sm:text-[11px] text-stone-400">
                  {isScouted ? `${c.scoutedTrue} (${pct.scout}%)` : c.scoutedFalse}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input
                  id="calc-scouted"
                  type="checkbox"
                  checked={isScouted}
                  onChange={(e) => setIsScouted(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-stone-800 rounded-full peer-checked:bg-cyan-600 peer-focus-visible:ring-2 peer-focus-visible:ring-cyan-400 transition-colors" />
                <div className="absolute top-0.5 start-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-5 rtl:peer-checked:-translate-x-5" />
              </label>
            </div>

            {/* Validator Coordination Level Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="calc-validator" className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {c.validatorCoordLabel}
                </label>
                <span className="text-base sm:text-lg font-bold text-purple-400 font-mono">{pct.validator}%</span>
              </div>
              <input
                id="calc-validator"
                type="range"
                min={ESCROW_RULES.validatorMinPct}
                max={split.maxValidatorPct}
                step="1"
                value={pct.validator}
                onChange={(e) => setValidatorCoordPct(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-stone-500 mt-1">
                <span>{c.validatorCoordMin}</span>
                <span>
                  {c.validatorCoordMax} ({split.maxValidatorPct}%)
                </span>
              </div>
            </div>

            {/* Active Cleaners Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="calc-cleaners" className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {c.cleanersLabel}
                </label>
                <span className="text-base sm:text-lg font-bold text-white font-mono">
                  {split.cleaners} <span className="text-xs text-stone-500">/ {tierRules.maxCleaners}</span>
                </span>
              </div>
              <input
                id="calc-cleaners"
                type="range"
                min="1"
                max={tierRules.maxCleaners}
                step="1"
                value={split.cleaners}
                onChange={(e) => setCleanersCount(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-stone-800 rounded-lg"
              />
              <p className="text-[10px] sm:text-[11px] text-stone-500 mt-1">{c.cleanersHelp}</p>
            </div>

            {/* Verified Driver Loads Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="calc-loads" className="text-xs font-semibold text-stone-300 uppercase tracking-wider">
                  {c.truckLoadsLabel}
                </label>
                <span className="text-base sm:text-lg font-bold text-amber-400 font-mono">
                  {split.loads} <span className="text-xs text-stone-500">/ {tierRules.maxDrivers}</span>
                </span>
              </div>
              <input
                id="calc-loads"
                type="range"
                min="1"
                max={tierRules.maxDrivers}
                step="1"
                value={split.loads}
                disabled={tierRules.maxDrivers === 1}
                onChange={(e) => setTruckLoads(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-800 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
              />
              <p className="text-[10px] sm:text-[11px] text-stone-500 mt-1">{c.truckLoadsHelp}</p>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">{c.splitTitle}</h3>
                <span className="text-[10px] sm:text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded whitespace-nowrap">
                  {c.splitBadge}
                </span>
              </div>

              {/* Visual Ratio Bar */}
              <div
                dir="ltr"
                className="h-9 sm:h-10 w-full rounded-xl overflow-hidden flex font-mono text-[10px] sm:text-[11px] font-bold text-white border border-stone-700 mb-6 shadow-inner bg-stone-950"
              >
                {bar.map((s, i) => (
                  <div
                    key={i}
                    className={`${s.cls} flex items-center justify-center transition-all duration-300 overflow-hidden px-0.5`}
                    style={{ width: `${s.pct}%` }}
                  >
                    {s.pct}%
                  </div>
                ))}
              </div>

              {/* Stakeholder Payout Rows */}
              <div className="space-y-3">
                {rows.map((r) => {
                  const tone = toneClasses[r.tone];
                  const Icon = r.icon;
                  return (
                    <div key={r.key} className={`p-3.5 sm:p-4 border rounded-xl flex items-center justify-between gap-3 ${tone.box}`}>
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 ${tone.icon}`}>
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-white">{r.label}</div>
                          <div className="text-[10px] sm:text-xs text-stone-400">{r.help}</div>
                        </div>
                      </div>
                      <div className="text-end shrink-0">
                        <div className={`text-base sm:text-lg font-bold font-mono ${tone.text}`}>{fmt(r.total)}</div>
                        {'per' in r && <div className={`text-[10px] sm:text-xs font-semibold font-mono ${tone.sub}`}>{r.per}</div>}
                      </div>
                    </div>
                  );
                })}

                {/* Platform Fee Row */}
                <div className="p-3 bg-stone-950 border border-stone-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-stone-800 text-stone-400 flex items-center justify-center shrink-0">
                      <Server className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-stone-300">{c.platformFee}</div>
                      <div className="text-[10px] text-stone-500">{c.platformHelp}</div>
                    </div>
                  </div>
                  <div className="text-end font-mono font-bold text-stone-300 text-xs sm:text-sm">{fmt(amt.platform)}</div>
                </div>
              </div>

              {/* Reconciliation Check */}
              <div
                className={`mt-4 p-3.5 rounded-xl border text-xs ${
                  allBalanced ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-red-950/30 border-red-500/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    {allBalanced ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    )}
                    {c.reconTitle}
                  </span>
                  <span className={`font-mono font-bold ${allBalanced ? 'text-emerald-400' : 'text-red-400'}`}>
                    {allBalanced ? `✓ ${c.reconOk}` : '✕'}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-1.5 text-[11px] text-stone-300">
                  <div>
                    <span className="text-stone-500">{c.reconPct}: </span>
                    <span dir="ltr" className="font-mono inline-block">
                      {pct.cleaner} + {pct.driver} + {pct.validator} + {pct.scout} + {pct.platform} = <strong className="text-white">{split.sumPct}%</strong>
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500">{c.reconAmt}: </span>
                    <span dir="ltr" className="font-mono inline-block">
                      <strong className="text-white">{fmt(split.sumAmt)}</strong> / {fmt(totalBountyUSD)}
                    </span>
                  </div>
                </div>
                <div className="mt-1.5 text-[10px] text-stone-500">{c.reconRule}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-800 text-[10px] sm:text-[11px] text-stone-400 flex flex-col sm:flex-row justify-between gap-1.5">
              <span>{c.footerCashless}</span>
              <span className="font-mono text-emerald-400">{c.footerSameDay}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
