import React, { useState } from 'react';
import { CurrencyType, PayoutLine } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_IMPACT_RECEIPT, formatMoney } from '../data/mockData';
import {
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  Truck,
  Recycle,
  Wallet,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Package,
  Scale,
  FlaskConical,
} from 'lucide-react';

interface ImpactReceiptInspectorProps {
  currency: CurrencyType;
}

const ROLE_TONE: Record<PayoutLine['role'], string> = {
  cleaner: 'text-emerald-400',
  driver: 'text-amber-400',
  validator: 'text-purple-400',
  scout: 'text-cyan-400',
  platform: 'text-stone-300',
};

export const ImpactReceiptInspector: React.FC<ImpactReceiptInspectorProps> = ({ currency }) => {
  const { t, isRTL } = useLanguage();
  const e = t.evidence;
  const receipt = SAMPLE_IMPACT_RECEIPT;
  const [activePhoto, setActivePhoto] = useState<0 | 1 | 2 | 3>(0);
  const [copiedHash, setCopiedHash] = useState(false);

  const fmt = (usd: number) => formatMoney(usd, currency);
  const FlowArrow = isRTL ? ArrowLeft : ArrowRight;

  const handleCopyHash = () => {
    navigator.clipboard?.writeText(receipt.integrityHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 3000);
  };

  const photos = [receipt.evidence.beforePhoto, receipt.evidence.stagedPhoto, receipt.evidence.disposalPhoto, receipt.evidence.afterPhoto];
  const photoStages = photos.map((url, i) => ({ url, time: receipt.stageTimes[i], ...e.stages[i] }));
  const current = photoStages[activePhoto];

  const { ledger } = receipt;
  const discrepancy = ledger.fundsReceivedUSD - (ledger.settledOutflowsUSD + ledger.approvedUnpaidUSD + ledger.unusedHeldUSD);
  const balanced = Math.abs(discrepancy) < 0.005;

  const statusBadges = [
    { icon: CheckCircle2, label: e.statusWork, value: e.statusWorkValue },
    { icon: Recycle, label: e.statusDisposal, value: e.statusDisposalValue },
    { icon: Wallet, label: e.statusPayout, value: e.statusPayoutValue },
  ];

  const custodyIcons = { staged: Package, picked_up: Truck, accepted: Scale };

  return (
    <section id="evidence" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">{e.tagline}</p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {e.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">{e.desc}</p>
        </div>

        <div className="bg-stone-950 border border-stone-800 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6 sm:space-y-8">

          {/* Receipt Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-stone-800 gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {e.receiptBadge}
                </span>
                {receipt.isSynthetic && (
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-xs text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    <FlaskConical className="w-3 h-3" />
                    {t.ops.blueprintBadge}
                  </span>
                )}
                <span className="text-xs font-mono text-stone-500" dir="ltr">#{receipt.receiptId}</span>
              </div>
              <h3 className="text-lg sm:text-2xl font-bold text-white font-['Outfit']">
                {e.jobIdLabel}: <span className="font-mono" dir="ltr">{receipt.jobId}</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>
                  {e.zoneLabel}: {receipt.zone} {e.zoneGeneralized} · {receipt.city}
                </span>
              </p>
              <p className="text-[11px] text-stone-500 mt-1">
                {e.completedLabel}: <span dir="ltr">{receipt.completedAt}</span> · {e.tierLabel}
              </p>
            </div>

            <div className="text-start md:text-end bg-stone-900 border border-stone-800 p-3 sm:p-4 rounded-xl w-full md:w-auto shrink-0">
              <span className="text-xs text-stone-400 block mb-0.5">{e.disbursedLabel}</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">{fmt(receipt.totalFundedUSD)}</span>
            </div>
          </div>

          {/* Multi-Stage Status Badges */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {statusBadges.map((b) => (
                <div key={b.label} className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30">
                  <b.icon className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs text-stone-300">
                    <span className="text-stone-400">{b.label}: </span>
                    <strong className="text-emerald-300">{b.value}</strong>
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-stone-500 mt-2">{e.issuedVsSettled}</p>
          </div>

          {/* Photo Evidence Chain */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-1">
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono">{e.chainTitle}</h4>
              <span className="text-xs text-stone-400">{e.clickToInspect}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-4">
              {photoStages.map((stage, i) => {
                const isSelected = activePhoto === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActivePhoto(i as 0 | 1 | 2 | 3)}
                    aria-pressed={isSelected}
                    className={`p-2.5 sm:p-3 rounded-xl border text-start transition-all ${
                      isSelected
                        ? 'bg-stone-800 border-emerald-500 shadow-md text-white'
                        : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono mb-1 gap-1">
                      <span className="font-bold truncate">{stage.label}</span>
                      <span className="text-stone-500 hidden sm:inline" dir="ltr">{stage.time}</span>
                    </div>
                    <div className="text-[10px] text-emerald-400 truncate">{stage.tag}</div>
                  </button>
                );
              })}
            </div>

            <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden grid md:grid-cols-12">
              <div className="md:col-span-8 h-56 sm:h-72 md:h-80 bg-stone-950 relative overflow-hidden">
                <img src={current.url} alt={current.label} className="w-full h-full object-cover" />
                <div className="absolute top-3 start-3 bg-stone-950/90 backdrop-blur border border-stone-800 text-white text-xs px-2.5 py-1 rounded font-mono">
                  {current.label}
                </div>
                <div className="absolute bottom-3 start-3 bg-stone-950/90 backdrop-blur border border-stone-800 text-amber-300 text-[11px] px-2.5 py-1 rounded font-mono flex items-center gap-1.5">
                  <EyeOff className="w-3.5 h-3.5 shrink-0" />
                  {e.redactedOverlay}
                </div>
              </div>

              <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-emerald-400 font-semibold block mb-1">{e.auditLog}</span>
                  <h5 className="font-bold text-white text-sm sm:text-base mb-2 font-['Outfit']">{current.label}</h5>
                  <p className="text-xs text-stone-300 leading-relaxed mb-4">{current.desc}</p>
                  <div className="bg-stone-950 p-3 rounded-lg border border-stone-800 text-[11px] font-mono text-stone-400 space-y-1">
                    <div>
                      <strong className="text-stone-300">{e.jobIdLabel}:</strong> <span dir="ltr">{receipt.jobId}</span>
                    </div>
                    <div>
                      <strong className="text-stone-300">{e.capturedLabel}:</strong> <span dir="ltr">{current.time} GMT</span>
                    </div>
                    <div>
                      <strong className="text-stone-300">{e.zoneLabel}:</strong> {receipt.zone}
                    </div>
                    {activePhoto === 2 && (
                      <div>
                        <strong className="text-stone-300">{e.facilityTicketLabel}:</strong> <span dir="ltr">#{receipt.facilityTicket.reference}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chain of Custody & Quantity Reconciliation */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">{e.custodyTitle}</h4>
            <div className="flex flex-col md:flex-row items-stretch gap-2">
              {receipt.custody.map((cp, i) => {
                const Icon = custodyIcons[cp.stage];
                return (
                  <React.Fragment key={cp.stage}>
                    <div className="flex-1 bg-stone-900 border border-stone-800 rounded-xl p-3.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-stone-200 mb-1.5">
                        <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                        {e.custodyStages[cp.stage]}
                      </div>
                      <div className="text-base sm:text-lg font-bold text-white font-mono">
                        {e.bagsUnit.replace('{n}', String(cp.bags))}
                      </div>
                      {cp.stage === 'accepted' && (
                        <div className="text-[11px] text-emerald-400 font-mono">({e.refusedUnit.replace('{n}', String(cp.refused))})</div>
                      )}
                      <div className="mt-2 text-[10px] text-stone-500 font-mono">
                        {e.capturedLabel} <span dir="ltr">{cp.capturedAt}</span> · {e.syncedLabel} <span dir="ltr">{cp.syncedAt}</span>
                      </div>
                    </div>
                    {i < receipt.custody.length - 1 && (
                      <div className="flex items-center justify-center text-stone-600" aria-hidden="true">
                        <FlowArrow className="w-4 h-4 hidden md:block" />
                        <ArrowDown className="w-4 h-4 md:hidden" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            <div className="mt-3 inline-flex flex-wrap items-center gap-2 text-xs bg-stone-900 border border-stone-800 rounded-lg px-3 py-2">
              <Scale className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-stone-300">
                {e.facilityTicketLabel} <span className="font-mono text-amber-300" dir="ltr">#{receipt.facilityTicket.reference}</span> ·{' '}
                {receipt.facilityTicket.facility}
              </span>
              {receipt.facilityTicket.verified && <span className="text-emerald-400 font-semibold">· {e.facilityVerified}</span>}
            </div>
          </div>

          {/* 5-Way Payout Breakdown + Ledger Check */}
          <div className="grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7">
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">{e.ledgerTitle}</h4>
              <div className="bg-stone-900 border border-stone-800 rounded-xl divide-y divide-stone-800">
                {receipt.payouts.map((p) => (
                  <div key={p.role} className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm">
                    <div className="min-w-0">
                      <div className={`font-semibold ${ROLE_TONE[p.role]}`}>
                        {e.roleLabels[p.role]} <span className="font-mono text-stone-400">({p.percent}%)</span>
                      </div>
                      <div className="text-[10px] sm:text-[11px] text-stone-500">
                        {p.recipients > 0 && <>{e.recipientsUnit.replace('{n}', String(p.recipients))} · </>}
                        {e.payoutStatus[p.status]}
                      </div>
                    </div>
                    <span className="font-mono font-bold text-white">{fmt(p.amountUSD)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">{e.ledgerCheckTitle}</h4>
              <div className={`rounded-xl border p-4 text-xs space-y-2 ${balanced ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-red-950/30 border-red-500/40'}`}>
                <p className="text-[11px] text-stone-400 leading-relaxed">{e.ledgerFormula}</p>
                {[
                  [e.fundsReceived, ledger.fundsReceivedUSD],
                  [e.settledOutflows, ledger.settledOutflowsUSD],
                  [e.approvedUnpaid, ledger.approvedUnpaidUSD],
                  [e.unusedHeld, ledger.unusedHeldUSD],
                ].map(([label, val]) => (
                  <div key={label as string} className="flex justify-between gap-2">
                    <span className="text-stone-300">{label}</span>
                    <span className="font-mono text-white">{fmt(val as number)}</span>
                  </div>
                ))}
                <div className="flex justify-between gap-2 pt-2 border-t border-stone-800 font-bold">
                  <span className="text-stone-200">{e.discrepancyLabel}</span>
                  <span className={`font-mono ${balanced ? 'text-emerald-400' : 'text-red-400'}`}>
                    {fmt(Math.abs(discrepancy))} {balanced && `✓ ${e.discrepancyOk}`}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 11-Step Job Timeline */}
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono mb-3">{e.timelineTitle}</h4>
            <ol className="flex flex-wrap gap-1.5">
              {receipt.timeline.map((step, i) => (
                <li
                  key={step.status}
                  className="flex items-center gap-1.5 text-[10px] sm:text-[11px] bg-stone-900 border border-stone-800 rounded-lg px-2 py-1"
                >
                  <span className="font-mono text-emerald-400">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-stone-200">{t.ops.statuses[step.status]}</span>
                  <span className="font-mono text-stone-500" dir="ltr">{step.at}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Privacy Redaction Banner */}
          <div className="p-4 sm:p-5 rounded-xl border border-amber-500/30 bg-amber-950/20 flex flex-col sm:flex-row gap-3 sm:items-start">
            <EyeOff className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-bold text-amber-300 mb-1">{e.privacyTitle}</div>
              <p className="text-xs text-stone-300 mb-2">{e.privacyDesc}</p>
              <ul className="flex flex-wrap gap-1.5">
                {e.privacyItems.map((item) => (
                  <li key={item} className="text-[11px] text-amber-200 bg-stone-950/70 border border-amber-500/20 rounded-md px-2 py-0.5">
                    ✕ {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Integrity Hash */}
          <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
            <span className="text-stone-500 truncate">
              {e.hashLabel} <span dir="ltr">{receipt.integrityHash.slice(0, 18)}…</span>
            </span>
            <div className="flex items-center gap-3">
              <span className="text-stone-600 font-sans hidden md:inline">{e.signatureNote}</span>
              <button
                type="button"
                onClick={handleCopyHash}
                className="text-emerald-400 hover:text-emerald-300 shrink-0 flex items-center gap-1"
              >
                {copiedHash ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedHash ? e.copied : e.copyHash}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
