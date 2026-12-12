import React, { useState } from 'react';
import { RoleType, CurrencyType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { TIER_RULES, computeSplit, formatMoney } from '../data/mockData';
import { 
  Globe, 
  Trash2, 
  Truck, 
  ShieldCheck, 
  MapPin, 
  Camera, 
  QrCode, 
  CheckCircle, 
  ChevronRight,
  ChevronLeft,
  UserCheck,
  Compass,
  Lock,
  FlaskConical
} from 'lucide-react';

interface InteractiveDeviceDemoProps {
  currency: CurrencyType;
  onOpenReceipt: () => void;
}

export const InteractiveDeviceDemo: React.FC<InteractiveDeviceDemoProps> = ({
  currency,
  onOpenReceipt,
}) => {
  const { t, isRTL } = useLanguage();
  const [activeRole, setActiveRole] = useState<RoleType>('poster');
  
  // Interactive Simulator States
  // Poster State
  const [ksarFunded, setKsarFunded] = useState(20);
  const ksarGoal = 45;
  const [hasFundedKsar, setHasFundedKsar] = useState(false);

  // Cleaner State
  const [cleanerInGeofence, setCleanerInGeofence] = useState(true);
  const [stagedBagsCount, setStagedBagsCount] = useState(8);
  const [cleanerPaidAlert, setCleanerPaidAlert] = useState(false);

  // Driver State
  const [driverStageStatus, setDriverStageStatus] = useState<'dispatched' | 'loaded' | 'at_landfill' | 'delivered'>('loaded');

  // Validator State
  const [validatorQrTime] = useState(48);
  const [isScoutingMode, setIsScoutingMode] = useState(false);

  // Scout State
  const [scoutTier, setScoutTier] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [scoutActivePosts, setScoutActivePosts] = useState(2);
  const [scoutGpsClear, setScoutGpsClear] = useState(true);
  const [scoutSubmitted, setScoutSubmitted] = useState(false);

  // Scout reward preview: tier % of that tier's typical bounty, paid only after verified completion.
  const scoutTierMap = {
    Small: { pct: TIER_RULES.small.scoutPct, payout: (TIER_RULES.small.defaultBounty * TIER_RULES.small.scoutPct) / 100 },
    Medium: { pct: TIER_RULES.medium.scoutPct, payout: (TIER_RULES.medium.defaultBounty * TIER_RULES.medium.scoutPct) / 100 },
    Large: { pct: TIER_RULES.large.scoutPct, payout: (TIER_RULES.large.defaultBounty * TIER_RULES.large.scoutPct) / 100 },
  };

  // The demo Ksar job ($45, Medium, scouted, standard QC, 2 loads, 3 cleaners) uses the same split as the calculator.
  const ksarSplit = computeSplit({ totalUSD: ksarGoal, tier: 'medium', scouted: true, validatorPct: 10, loads: 2, cleaners: 3 });

  const fmt = (usd: number) => formatMoney(usd, currency);

  const handleFundKsar = () => {
    if (!hasFundedKsar) {
      setKsarFunded(45);
      setHasFundedKsar(true);
    } else {
      setKsarFunded(20);
      setHasFundedKsar(false);
    }
  };

  const handleScanValidatorQR = () => {
    if (!cleanerInGeofence) return;
    setCleanerPaidAlert(true);
    setTimeout(() => {
      setCleanerPaidAlert(false);
    }, 4500);
  };

  const roleIcons = {
    poster: Globe,
    scout: Compass,
    cleaner: Trash2,
    driver: Truck,
    validator: ShieldCheck,
  };

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <section id="demo" className="py-16 sm:py-24 bg-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <p className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2 sm:mb-3">
            {t.demo.tagline}
          </p>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] mb-3 sm:mb-4">
            {t.demo.title}
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-stone-300 leading-relaxed">
            {t.demo.desc}
          </p>
          <span className="inline-flex items-center gap-1.5 mt-4 text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full">
            <FlaskConical className="w-3.5 h-3.5" />
            {t.ops.blueprintBadge}
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Role Selectors (Left Column - 6 cols) */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-4">
            {t.demo.roles.map((role) => {
              const roleKey = role.id as RoleType;
              const Icon = roleIcons[roleKey] || Globe;
              const isActive = activeRole === roleKey;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(roleKey)}
                  className={`w-full text-start p-4 sm:p-5 rounded-2xl border transition-all flex items-start gap-4 group focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isActive
                      ? 'bg-stone-800/90 border-emerald-500 shadow-lg shadow-emerald-950/40'
                      : 'bg-stone-900/60 border-stone-800 hover:bg-stone-800/50 hover:border-stone-700 text-stone-400'
                  }`}
                >
                  <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                    isActive 
                      ? 'bg-emerald-600 text-white shadow-md' 
                      : 'bg-stone-800 text-stone-400'
                  }`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1 gap-1">
                      <h3 className={`font-bold text-base sm:text-lg font-['Outfit'] ${isActive ? 'text-white' : 'text-stone-300'}`}>
                        {role.name}
                      </h3>
                      <span className="text-[10px] sm:text-[11px] font-mono text-stone-400">
                        {role.tagline}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                      {role.desc}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="p-3.5 bg-stone-950/60 border border-stone-800 rounded-xl text-xs text-stone-400 flex items-center justify-between">
              <span>{t.demo.simulatorActive}</span>
              <span className="font-mono text-emerald-400">{t.demo.allActionsLive}</span>
            </div>
          </div>

          {/* Interactive Phone Mockup (Right Column - 6 cols) */}
          <div className="lg:col-span-6 flex justify-center w-full">
            
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] h-[640px] sm:h-[680px] bg-stone-950 rounded-[40px] sm:rounded-[44px] p-2.5 sm:p-3 shadow-2xl border-4 border-stone-800 ring-1 ring-stone-700/50 flex flex-col">
              
              {/* Speaker / Camera Notch */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-32 sm:w-36 h-4 sm:h-5 bg-stone-900 rounded-full z-30 flex items-center justify-center gap-3">
                <div className="w-2 h-2 rounded-full bg-stone-950/80"></div>
                <div className="w-8 sm:w-10 h-1 rounded-full bg-stone-800"></div>
              </div>

              {/* Mobile Screen Container */}
              <div className="w-full h-full bg-stone-900 rounded-[32px] sm:rounded-[36px] overflow-hidden flex flex-col text-stone-100 relative pt-7 sm:pt-8 pb-3 px-3.5 sm:px-4 font-sans border border-stone-800">
                
                {/* Status Bar */}
                <div className="flex justify-between items-center text-[10px] text-stone-400 px-1 mb-2.5">
                  <span className="font-mono">14:24</span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <span>{t.demo.status4G}</span>
                    <span className="text-emerald-400 font-bold">● 94%</span>
                  </div>
                </div>

                {/* ----------------- SCREEN: POSTER ----------------- */}
                {activeRole === 'poster' && (
                  <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base font-['Outfit'] text-white">
                          {t.demo.poster.title}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-stone-400">
                          {t.demo.poster.subtitle}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {t.demo.poster.badge}
                      </span>
                    </div>

                    {/* Feed Item */}
                    <div className="bg-stone-800/80 rounded-xl border border-stone-700 overflow-hidden shadow-sm">
                      <div className="h-28 sm:h-32 bg-stone-700 relative overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=500&q=80" 
                          alt="Ksar District Alley" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 start-2 bg-stone-900/90 text-[10px] font-semibold text-stone-200 px-2 py-0.5 rounded">
                          {t.demo.poster.siteTag}
                        </div>
                        <div className="absolute bottom-2 start-2 bg-stone-950/80 text-[10px] font-mono text-emerald-400 px-1.5 py-0.5 rounded">
                          {t.demo.cleaner.zoneTag}
                        </div>
                      </div>

                      <div className="p-3">
                        <div className="flex justify-between items-start mb-1">
                          <h5 className="font-bold text-xs text-white">
                            {t.demo.poster.lotTitle}
                          </h5>
                          <span className="text-xs font-bold text-emerald-400 font-mono">
                            {fmt(ksarGoal)}
                          </span>
                        </div>
                        <p className="text-[10px] sm:text-[11px] text-stone-400 mb-2">
                          {t.demo.poster.scoutedBy}
                        </p>

                        {/* Progress Bar */}
                        <div className="w-full bg-stone-900 rounded-full h-1.5 mb-2 overflow-hidden">
                          <div 
                            className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                            style={{ width: `${(ksarFunded / ksarGoal) * 100}%` }}
                          />
                        </div>

                        <div className="flex justify-between text-[10px] font-mono mb-3">
                          <span className="text-emerald-400 font-bold">{fmt(ksarFunded)} {t.demo.poster.fundedTag}</span>
                          <span className="text-stone-400">{fmt(Math.max(0, ksarGoal - ksarFunded))} {t.demo.poster.leftTag}</span>
                        </div>

                        <button
                          onClick={handleFundKsar}
                          className={`w-full py-2 rounded-lg text-xs font-semibold transition-all shadow-sm ${
                            hasFundedKsar
                              ? 'bg-stone-700 text-stone-300'
                              : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                          }`}
                        >
                          {hasFundedKsar ? t.demo.poster.fundedFull : `${t.demo.poster.fundAction} ${fmt(ksarGoal - 20)}`}
                        </button>
                      </div>
                    </div>

                    {/* Impact Receipt Teaser */}
                    <div 
                      onClick={onOpenReceipt}
                      className="bg-stone-800/60 hover:bg-stone-800 border border-emerald-500/30 rounded-xl p-3 cursor-pointer transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-white">{t.demo.poster.receiptNotice}</div>
                          <div className="text-[10px] text-stone-400">{t.demo.poster.receiptDesc}</div>
                        </div>
                      </div>
                      <ChevronIcon className="w-4 h-4 text-stone-400" />
                    </div>

                    <div className="text-[10px] text-stone-500 text-center pt-1 font-mono">
                      {t.demo.poster.paymentMethods}
                    </div>
                  </div>
                )}

                {/* ----------------- SCREEN: SCOUT ----------------- */}
                {activeRole === 'scout' && (
                  <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar space-y-2.5">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base font-['Outfit'] text-white">
                          {t.demo.scout.title}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-cyan-400">{t.demo.scout.subtitle}</p>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                        {scoutActivePosts} / 3 {t.demo.scout.postsCapLabel}
                      </span>
                    </div>

                    {/* Live Camera Lock Preview */}
                    <div className="h-24 bg-stone-800 rounded-xl border border-stone-700 relative overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=500&q=80"
                        alt="Live Scout Capture"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-stone-950/50" />
                      <div className="absolute top-2 start-2 flex items-center gap-1 bg-stone-950/80 text-[9px] font-mono text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
                        <Lock className="w-2.5 h-2.5" />
                        <span>{t.demo.scout.liveCameraLock}</span>
                      </div>
                      <div className="absolute bottom-2 start-2 text-[9px] font-mono text-stone-200">
                        {t.demo.scout.exifLocked}
                      </div>
                    </div>

                    {/* 25m GPS Deduplication Check */}
                    <div className={`p-2.5 rounded-xl border flex items-center justify-between text-[11px] ${
                      scoutGpsClear
                        ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                        : 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                    }`}>
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate font-medium">
                          {scoutGpsClear ? t.demo.scout.gpsClear : t.demo.scout.gpsDuplicate}
                        </span>
                      </div>
                      <button
                        onClick={() => setScoutGpsClear(!scoutGpsClear)}
                        className="text-[10px] underline font-semibold shrink-0 px-1"
                      >
                        {t.demo.scout.toggleDup}
                      </button>
                    </div>

                    {/* Tier Size Selector */}
                    <div className="bg-stone-800/80 border border-stone-700 rounded-xl p-2.5 space-y-2">
                      <div className="text-[10px] font-bold text-stone-300 uppercase tracking-wider">
                        {t.demo.scout.tierLabel}
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['Small', 'Medium', 'Large'] as const).map((tier) => (
                          <button
                            key={tier}
                            onClick={() => setScoutTier(tier)}
                            className={`py-1.5 px-1 rounded-lg text-[10px] font-bold border transition-all ${
                              scoutTier === tier
                                ? 'bg-cyan-600/20 border-cyan-400 text-cyan-200'
                                : 'bg-stone-900 border-stone-700 text-stone-400 hover:text-stone-200'
                            }`}
                          >
                            <div>{tier === 'Small' ? t.demo.scout.tierSmall : tier === 'Medium' ? t.demo.scout.tierMedium : t.demo.scout.tierLarge}</div>
                            <div className="font-mono text-[9px] text-cyan-400">{scoutTierMap[tier].pct}%</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Pending Conditional Payout Tracker */}
                    <div className="bg-stone-950/80 border border-stone-800 rounded-xl p-2.5 flex items-center justify-between text-xs">
                      <div>
                        <div className="text-[10px] text-stone-400">{t.demo.scout.pendingTracker}</div>
                        <div className="text-[10px] text-stone-500">{t.demo.scout.zeroUpfront}</div>
                      </div>
                      <div className="text-end font-mono">
                        <div className="font-bold text-cyan-400">+{fmt(scoutTierMap[scoutTier].payout)}</div>
                        <div className="text-[9px] text-stone-400">{scoutTierMap[scoutTier].pct}%</div>
                      </div>
                    </div>

                    {/* Submit Action */}
                    <div className="mt-auto pt-1 space-y-1.5">
                      <button
                        onClick={() => {
                          if (!scoutGpsClear || scoutActivePosts >= 3) return;
                          setScoutActivePosts((p) => Math.min(3, p + 1));
                          setScoutSubmitted(true);
                          setTimeout(() => setScoutSubmitted(false), 3500);
                        }}
                        disabled={!scoutGpsClear || scoutActivePosts >= 3}
                        className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          !scoutGpsClear || scoutActivePosts >= 3
                            ? 'bg-stone-800 text-stone-500 cursor-not-allowed'
                            : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md'
                        }`}
                      >
                        <Camera className="w-4 h-4 shrink-0" />
                        <span>{scoutActivePosts >= 3 ? t.demo.scout.capReached : t.demo.scout.submitBtn}</span>
                      </button>
                      {scoutSubmitted && (
                        <div className="text-[10px] text-cyan-300 bg-cyan-950/50 border border-cyan-500/40 rounded-lg p-1.5 text-center">
                          {t.demo.scout.submittedMsg}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ----------------- SCREEN: CLEANER ----------------- */}
                {activeRole === 'cleaner' && (
                  <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base font-['Outfit'] text-white">
                          {t.demo.cleaner.title}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-stone-400">{t.demo.cleaner.zoneTag}</p>
                      </div>
                      <div className="text-end">
                        <span className="text-xs font-bold text-emerald-400 font-mono">{fmt(ksarSplit.amt.cleaner)}</span>
                        <div className="text-[9px] text-stone-500">{t.demo.cleaner.poolTag}</div>
                      </div>
                    </div>

                    {/* Geofence Status Simulation Banner */}
                    <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${
                      cleanerInGeofence
                        ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                        : 'bg-red-950/40 border-red-500/30 text-red-300'
                    }`}>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <div>
                          <span className="font-bold block">
                            {cleanerInGeofence ? t.demo.cleaner.inGeofence : t.demo.cleaner.outGeofence}
                          </span>
                          <span className="text-[10px] opacity-80">
                            {cleanerInGeofence ? t.demo.cleaner.trackingActive : t.demo.cleaner.graceActive}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setCleanerInGeofence(!cleanerInGeofence)}
                        className="text-[10px] font-semibold underline px-1 shrink-0"
                      >
                        {t.demo.cleaner.toggleGps}
                      </button>
                    </div>

                    {/* Staging Metrics */}
                    <div className="bg-stone-800/80 border border-stone-700/80 rounded-xl p-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-stone-400">{t.demo.cleaner.timeInZone}</span>
                        <span className="font-mono font-bold text-white">38m 42s</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-stone-400">{t.demo.cleaner.teamActive}</span>
                        <span className="font-bold text-emerald-400 font-mono">3 / 3</span>
                      </div>
                      <div className="flex justify-between items-center text-xs pt-1 border-t border-stone-700">
                        <span className="text-stone-400">{t.demo.cleaner.stagedBags}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-white">{stagedBagsCount}</span>
                          <button
                            onClick={() => setStagedBagsCount(prev => prev + 1)}
                            className="text-[10px] bg-stone-700 hover:bg-stone-600 px-2 py-0.5 rounded text-white"
                          >
                            +1
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Scan Validator QR */}
                    <div className="mt-auto space-y-2 pt-2">
                      <button
                        onClick={handleScanValidatorQR}
                        disabled={!cleanerInGeofence}
                        className={`w-full py-2.5 sm:py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          !cleanerInGeofence
                            ? 'bg-stone-800 text-stone-500 cursor-not-allowed'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg'
                        }`}
                      >
                        <QrCode className="w-4 h-4 shrink-0" />
                        <span>{t.demo.cleaner.scanQrBtn}</span>
                      </button>

                      {cleanerPaidAlert && (
                        <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-300 p-2.5 rounded-lg text-xs flex items-center gap-2 animate-bounce">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{t.demo.cleaner.paidAlert} ({fmt(ksarSplit.perCleaner)})</span>
                        </div>
                      )}
                    </div>

                    <div className="text-[10px] text-stone-500 text-center">
                      {t.demo.cleaner.securityNote}
                    </div>
                  </div>
                )}

                {/* ----------------- SCREEN: DRIVER ----------------- */}
                {activeRole === 'driver' && (
                  <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base font-['Outfit'] text-white">
                          {t.demo.driver.title}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-stone-400">{t.demo.driver.truckInfo}</p>
                      </div>
                      <span className="text-xs font-bold text-amber-400 font-mono">{fmt(ksarSplit.amt.driver)}</span>
                    </div>

                    {/* Checkpoint Stepper */}
                    <div className="bg-stone-800/80 border border-stone-700 rounded-xl p-3 space-y-3">
                      <div className="text-xs font-bold text-stone-300 uppercase tracking-wider">
                        {t.demo.driver.dualTitle}
                      </div>

                      {/* Checkpoint 1 */}
                      <div className="flex items-start gap-2.5 text-xs">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 text-[10px] font-bold">
                          ✓
                        </div>
                        <div>
                          <div className="font-bold text-white">{t.demo.driver.cp1Title}</div>
                          <div className="text-[10px] text-stone-400">{t.demo.driver.cp1Desc}</div>
                        </div>
                      </div>

                      {/* Checkpoint 2 */}
                      <div className="flex items-start gap-2.5 text-xs">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold ${
                          driverStageStatus === 'delivered' 
                            ? 'bg-emerald-500/20 text-emerald-400' 
                            : 'bg-amber-500/20 text-amber-400 animate-pulse'
                        }`}>
                          {driverStageStatus === 'delivered' ? '✓' : '2'}
                        </div>
                        <div>
                          <div className="font-bold text-white">{t.demo.driver.cp2Title}</div>
                          <div className="text-[10px] text-stone-400">{t.demo.driver.cp2Desc}</div>
                        </div>
                      </div>
                    </div>

                    {/* Driver Action Simulation */}
                    <div className="bg-stone-900 border border-stone-800 rounded-xl p-3 text-xs space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-stone-400">{t.demo.driver.destination}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-400">{t.demo.driver.haulLoad}</span>
                      </div>
                    </div>

                    <div className="mt-auto space-y-2 pt-2">
                      {driverStageStatus !== 'delivered' ? (
                        <button
                          onClick={() => setDriverStageStatus('delivered')}
                          className="w-full py-2.5 sm:py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
                        >
                          <Camera className="w-4 h-4 shrink-0" />
                          <span>{t.demo.driver.btnCapture}</span>
                        </button>
                      ) : (
                        <div className="p-3 bg-emerald-950/40 border border-emerald-500 text-emerald-300 rounded-xl text-xs text-center space-y-1">
                          <div className="font-bold">{t.demo.driver.deliveredDone}</div>
                          <div className="text-[10px] opacity-90">{t.demo.driver.deliveredNote} ({fmt(ksarSplit.amt.driver)})</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ----------------- SCREEN: VALIDATOR ----------------- */}
                {activeRole === 'validator' && (
                  <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <div>
                        <h4 className="font-bold text-sm sm:text-base font-['Outfit'] text-white">
                          {t.demo.validator.title}
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-purple-400">{t.demo.validator.clearance}</p>
                      </div>
                      <span className="text-xs font-bold text-purple-400 font-mono">VAL-04</span>
                    </div>

                    {/* Action Hub */}
                    <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setIsScoutingMode(!isScoutingMode)}
                        className={`p-2 sm:p-2.5 rounded-xl border text-center transition-colors flex flex-col items-center justify-center gap-1 ${
                          isScoutingMode
                            ? 'bg-purple-950/50 border-purple-500 text-purple-300'
                            : 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-750'
                        }`}
                      >
                        <Camera className="w-4 h-4 text-purple-400" />
                        <span className="text-[10px] sm:text-[11px] font-bold">{t.demo.validator.scoutBtn}</span>
                      </button>

                      <button 
                        className="p-2 sm:p-2.5 bg-stone-800 border border-stone-700 rounded-xl text-center hover:bg-stone-750 transition-colors flex flex-col items-center justify-center gap-1"
                      >
                        <UserCheck className="w-4 h-4 text-emerald-400" />
                        <span className="text-[10px] sm:text-[11px] font-bold text-stone-300">{t.demo.validator.verifyBtn}</span>
                      </button>
                    </div>

                    {/* Dynamic QR Payout Box */}
                    <div className="bg-stone-800/80 border-2 border-purple-500/60 rounded-xl p-3 text-center space-y-2">
                      <div className="text-[10px] font-bold text-purple-300 uppercase tracking-wider">
                        {t.demo.validator.qrBoxTitle}
                      </div>

                      <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto bg-white p-2 rounded-lg flex items-center justify-center shadow-inner">
                        <div className="grid grid-cols-6 gap-1 w-full h-full p-1 bg-stone-900 rounded">
                          <div className="bg-white col-span-2 row-span-2 rounded-sm"></div>
                          <div className="bg-white col-span-2"></div>
                          <div className="bg-white col-span-2 row-span-2 rounded-sm"></div>
                          <div className="bg-white col-span-2"></div>
                          <div className="bg-white col-span-2"></div>
                          <div className="bg-white col-span-2"></div>
                          <div className="bg-white col-span-2 row-span-2 rounded-sm"></div>
                          <div className="bg-white col-span-2"></div>
                          <div className="bg-white col-span-2 row-span-2 rounded-sm"></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400 font-mono">
                        <span>{t.demo.validator.regeneratesIn}</span>
                        <span className="text-purple-400 font-bold">{validatorQrTime}s</span>
                      </div>
                    </div>

                    <div className="mt-auto pt-1">
                      <div className="bg-purple-950/30 border border-purple-500/30 rounded-lg p-2 text-[10px] text-purple-300 text-center">
                        {t.demo.validator.commissionNote} ({fmt(ksarSplit.amt.validator)})
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
