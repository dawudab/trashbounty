import React, { useState } from 'react';
import { CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { SAMPLE_IMPACT_RECEIPT, MRU_EXCHANGE_RATE } from '../data/mockData';
import { 
  MapPin, 
  Copy, 
  Check, 
  Sparkles
} from 'lucide-react';

interface ImpactReceiptInspectorProps {
  currency: CurrencyType;
}

export const ImpactReceiptInspector: React.FC<ImpactReceiptInspectorProps> = ({ currency }) => {
  const { t } = useLanguage();
  const receipt = SAMPLE_IMPACT_RECEIPT;
  const [activePhoto, setActivePhoto] = useState<'before' | 'staged' | 'dumped' | 'after'>('before');
  const [copiedHash, setCopiedHash] = useState(false);

  const fmt = (usd: number) => {
    if (currency === 'MRU') {
      return `${Math.round(usd * MRU_EXCHANGE_RATE).toLocaleString()} MRU`;
    }
    return `$${usd.toFixed(2)}`;
  };

  const handleCopyHash = () => {
    navigator.clipboard?.writeText(receipt.cryptographicSignature);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 3000);
  };

  const photoStages = [
    {
      id: 'before' as const,
      label: '1. Before (Scouted)',
      url: receipt.evidence.beforePhoto,
      tag: 'Scouted by Validator',
      timestamp: '10:14 GMT',
      desc: 'GPS-locked initial photo showing high concentration of plastic debris and illegal dumping.',
    },
    {
      id: 'staged' as const,
      label: '2. Staged (Labor)',
      url: receipt.evidence.stagedPhoto,
      tag: 'In-Zone Geofence Active',
      timestamp: '12:40 GMT',
      desc: '12 heavy-duty sealed sacks staged on clean curb by verified cleaners.',
    },
    {
      id: 'dumped' as const,
      label: '3. Landfill (Delivery)',
      url: receipt.evidence.landfillPhoto,
      tag: 'CET Landfill Geofence',
      timestamp: '13:58 GMT',
      desc: 'Empty truck bed photographed physically inside CET de Tevragh Zeina municipal landfill.',
    },
    {
      id: 'after' as const,
      label: '4. After (Cleaned)',
      url: receipt.evidence.afterPhoto,
      tag: 'Final Validator Audit',
      timestamp: '14:15 GMT',
      desc: 'Completely cleared public pathway inspected and verified prior to payout release.',
    },
  ];

  return (
    <section id="evidence" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.evidence.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.evidence.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.evidence.desc}
          </p>
        </div>

        {/* The Receipt Mockup Container */}
        <div className="bg-stone-950 border border-stone-800 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl">
          
          {/* Header of Receipt */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 sm:pb-8 border-b border-stone-800 gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-mono text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {t.evidence.receiptBadge}
                </span>
                <span className="text-xs font-mono text-stone-500">#{receipt.receiptId}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                {receipt.locationName}
              </h3>
              <p className="text-xs text-stone-400 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{receipt.district}, Nouakchott · {receipt.completedAt}</span>
              </p>
            </div>

            <div className="text-left rtl:text-right md:text-right bg-stone-900 border border-stone-800 p-3 sm:p-4 rounded-xl w-full md:w-auto">
              <span className="text-xs text-stone-400 block mb-0.5">{t.evidence.disbursedLabel}</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-400 font-mono">
                {fmt(receipt.totalFundedUSD)}
              </span>
              <span className="text-[10px] text-stone-500 block">{t.evidence.zeroWaste}</span>
            </div>
          </div>

          {/* 4-Stage Photographic Chain of Evidence */}
          <div className="py-6 sm:py-8 border-b border-stone-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-1">
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono">
                {t.evidence.chainTitle}
              </h4>
              <span className="text-xs text-stone-400">{t.evidence.clickToInspect}</span>
            </div>

            {/* Stage Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-6">
              {photoStages.map((stage) => {
                const isSelected = activePhoto === stage.id;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActivePhoto(stage.id)}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left rtl:text-right transition-all ${
                      isSelected
                        ? 'bg-stone-800 border-emerald-500 shadow-md text-white'
                        : 'bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono mb-1">
                      <span className="font-bold truncate">{stage.label}</span>
                      <span className="text-stone-500 hidden sm:inline">{stage.timestamp}</span>
                    </div>
                    <div className="text-[10px] text-emerald-400 truncate">
                      {stage.tag}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Photo Inspector Canvas */}
            {(() => {
              const current = photoStages.find((s) => s.id === activePhoto)!;
              return (
                <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden grid md:grid-cols-12 gap-0">
                  <div className="md:col-span-8 h-64 sm:h-80 md:h-96 bg-stone-950 relative overflow-hidden flex items-center justify-center">
                    <img
                      src={current.url}
                      alt={current.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 bg-stone-950/90 backdrop-blur border border-stone-800 text-white text-xs px-2.5 py-1 rounded font-mono">
                      {current.label}
                    </div>
                    <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 bg-stone-950/90 backdrop-blur border border-stone-800 text-emerald-400 text-xs px-2.5 py-1 rounded font-mono">
                      GPS: 18.1098° N, -15.9812° W
                    </div>
                  </div>

                  <div className="md:col-span-4 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-xs font-mono text-emerald-400 font-semibold block mb-1">
                        {t.evidence.auditLog}
                      </span>
                      <h5 className="font-bold text-white text-sm sm:text-base mb-2 font-['Outfit']">
                        {current.label}
                      </h5>
                      <p className="text-xs text-stone-300 leading-relaxed mb-4">
                        {current.desc}
                      </p>
                      <div className="bg-stone-950 p-3 rounded-lg border border-stone-800 text-[11px] font-mono text-stone-400 space-y-1">
                        <div><strong className="text-stone-300">Timestamp:</strong> {receipt.completedAt}</div>
                        <div><strong className="text-stone-300">Validator ID:</strong> {receipt.breakdown.validatorWorker.nniMasked}</div>
                        <div><strong className="text-stone-300">Accuracy:</strong> ±2.4m GPS Lock</div>
                      </div>
                    </div>

                    <div className="text-[10px] text-stone-500">
                      SHA256 signature recorded on distributed civic registry.
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Granular Recipient Ledger Breakdown */}
          <div className="pt-6 sm:pt-8">
            <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">
              {t.evidence.ledgerTitle}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Cleaners Split */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-emerald-400 uppercase font-mono">
                    Cleaners (54%)
                  </span>
                  <span className="text-sm font-bold text-white font-mono">
                    {fmt(receipt.breakdown.cleanersTotalUSD)}
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  {receipt.breakdown.cleanerWorkers.map((w, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-stone-950/60 p-2 rounded border border-stone-800/60">
                      <div>
                        <div className="font-semibold text-stone-200">{w.name}</div>
                        <div className="text-[10px] text-stone-500 font-mono">{w.walletType} · {w.phoneMasked}</div>
                      </div>
                      <span className="font-mono text-emerald-400 font-semibold">{fmt(w.amountUSD)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Driver Split */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-amber-400 uppercase font-mono">
                    Driver (22%)
                  </span>
                  <span className="text-sm font-bold text-white font-mono">
                    {fmt(receipt.breakdown.driverTotalUSD)}
                  </span>
                </div>
                <div className="bg-stone-950/60 p-3 rounded border border-stone-800/60 space-y-1.5 text-xs">
                  <div className="font-semibold text-stone-200">{receipt.breakdown.driverWorker.name}</div>
                  <div className="text-[11px] text-stone-400">Plate: {receipt.breakdown.driverWorker.vehiclePlate}</div>
                  <div className="text-[11px] text-stone-400">Haul: {receipt.breakdown.driverWorker.loads} Full Loads to CET</div>
                  <div className="pt-2 border-t border-stone-800 text-[10px] text-stone-500">
                    {receipt.landfillVerification.facility}
                  </div>
                </div>
              </div>

              {/* Validator & Platform Split */}
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-purple-400 uppercase font-mono">
                      Validator (20%) & Ops (4%)
                    </span>
                    <span className="text-sm font-bold text-white font-mono">
                      {fmt(receipt.breakdown.validatorTotalUSD + receipt.breakdown.platformFeeUSD)}
                    </span>
                  </div>
                  <div className="bg-stone-950/60 p-3 rounded border border-stone-800/60 text-xs space-y-2 mb-2">
                    <div className="flex justify-between">
                      <span className="text-stone-300">{receipt.breakdown.validatorWorker.name}</span>
                      <span className="text-purple-400 font-mono">{fmt(receipt.breakdown.validatorWorker.amountUSD)}</span>
                    </div>
                    <div className="text-[10px] text-stone-500">{receipt.breakdown.validatorWorker.roleStatus}</div>
                  </div>
                  <div className="bg-stone-950/60 p-2 rounded border border-stone-800/60 text-xs flex justify-between">
                    <span className="text-stone-400">Platform (4%)</span>
                    <span className="text-stone-300 font-mono">{fmt(receipt.breakdown.platformFeeUSD)}</span>
                  </div>
                </div>

                {/* Cryptographic Signature Footer */}
                <div className="pt-3 border-t border-stone-800 flex items-center justify-between text-[10px] sm:text-[11px] font-mono">
                  <span className="text-stone-500 truncate mr-2">Hash: {receipt.cryptographicSignature.slice(0, 16)}...</span>
                  <button
                    onClick={handleCopyHash}
                    className="text-emerald-400 hover:text-emerald-300 shrink-0 flex items-center gap-1"
                  >
                    {copiedHash ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedHash ? t.evidence.copied : t.evidence.copyHash}</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
