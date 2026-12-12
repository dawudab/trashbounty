import { BountyItem, ImpactReceipt, JobStatus, JobTier } from '../types';

/**
 * Everything in this file is a SYNTHETIC FIXTURE for the interactive pilot blueprint.
 * No figure here is a live deployed financial guarantee until local partner sign-off and pilot reconciliation.
 */

export const MRU_EXCHANGE_RATE = 39.5; // 1 USD = 39.5 Mauritanian Ouguiya (MRU), illustrative

export const formatMoney = (usd: number, currency: 'USD' | 'MRU') =>
  currency === 'MRU' ? `${Math.round(usd * MRU_EXCHANGE_RATE).toLocaleString('en-US')} MRU` : `$${usd.toFixed(2)}`;

/** The 11 ordered job states. Paused / Disputed / Cancelled are exception paths that can branch from any of them. */
export const JOB_TIMELINE: JobStatus[] = [
  'reported',
  'screened',
  'costed',
  'funded',
  'claimed',
  'cleaned',
  'picked_up',
  'accepted_at_disposal',
  'reviewed',
  'payout_issued',
  'payout_settled',
];

/* ------------------------------------------------------------------ */
/* 5-role escrow rules                                                 */
/* ------------------------------------------------------------------ */

export const ESCROW_RULES = {
  platformPct: 4,
  oversightCapPct: 20, // Scout % + Validator % may never exceed this
  validatorMinPct: 10,
  validatorMaxPct: 17,
  driverBasePct: 15,
  driverStepPct: 5,
  driverMaxPct: 25,
  offlineGraceMinutes: 15,
  scoutMaxActiveUnfundedPosts: 3,
  scoutDedupRadiusM: 25,
  scoutStrikeLimit: 3,
} as const;

export const TIER_RULES: Record<
  JobTier,
  { scoutPct: number; bagsMin: number; bagsMax: number | null; maxCleaners: number; maxDrivers: number; defaultBounty: number }
> = {
  small: { scoutPct: 3, bagsMin: 1, bagsMax: 5, maxCleaners: 3, maxDrivers: 1, defaultBounty: 20 },
  medium: { scoutPct: 4, bagsMin: 6, bagsMax: 15, maxCleaners: 5, maxDrivers: 2, defaultBounty: 45 },
  large: { scoutPct: 5, bagsMin: 16, bagsMax: null, maxCleaners: 10, maxDrivers: 3, defaultBounty: 100 },
};

export const tierForBags = (bags: number): JobTier =>
  bags <= TIER_RULES.small.bagsMax! ? 'small' : bags <= TIER_RULES.medium.bagsMax! ? 'medium' : 'large';

export interface SplitInput {
  totalUSD: number;
  tier: JobTier;
  scouted: boolean;
  validatorPct: number;
  loads: number;
  cleaners: number;
}

export interface SplitResult {
  pct: { platform: number; scout: number; validator: number; driver: number; cleaner: number };
  amt: { platform: number; scout: number; validator: number; driver: number; cleaner: number };
  maxValidatorPct: number;
  loads: number;
  cleaners: number;
  perDriver: number;
  perCleaner: number;
  sumPct: number;
  sumAmt: number;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

/**
 * Splits a bounty across the 5 roles. Guarantees:
 *  - Platform fixed at 4%
 *  - Scout 0% (direct donor post) or 3% / 4% / 5% by tier
 *  - Validator ≥ 10%, ≤ 17%, and Scout + Validator ≤ 20%
 *  - Drivers 15% + 5% per extra load, ≤ 25%
 *  - Cleaners receive the remainder (always 51%–71%, always the largest share)
 * Amounts are computed in whole cents; cleaners absorb rounding so the ledger always sums to the bounty.
 */
export function computeSplit(input: SplitInput): SplitResult {
  const r = ESCROW_RULES;
  const tier = TIER_RULES[input.tier];
  const scout = input.scouted ? tier.scoutPct : 0;
  const maxValidatorPct = Math.min(r.validatorMaxPct, r.oversightCapPct - scout);
  const validator = clamp(Math.round(input.validatorPct), r.validatorMinPct, maxValidatorPct);
  const loads = clamp(Math.round(input.loads), 1, tier.maxDrivers);
  const driver = Math.min(r.driverMaxPct, r.driverBasePct + (loads - 1) * r.driverStepPct);
  const cleaner = 100 - r.platformPct - scout - validator - driver;
  const cleaners = clamp(Math.round(input.cleaners), 1, tier.maxCleaners);

  const totalCents = Math.round(input.totalUSD * 100);
  const cents = (p: number) => Math.round((totalCents * p) / 100);
  const platformC = cents(r.platformPct);
  const scoutC = cents(scout);
  const validatorC = cents(validator);
  const driverC = cents(driver);
  const cleanerC = totalCents - platformC - scoutC - validatorC - driverC;

  const amt = {
    platform: platformC / 100,
    scout: scoutC / 100,
    validator: validatorC / 100,
    driver: driverC / 100,
    cleaner: cleanerC / 100,
  };

  return {
    pct: { platform: r.platformPct, scout, validator, driver, cleaner },
    amt,
    maxValidatorPct,
    loads,
    cleaners,
    perDriver: amt.driver / loads,
    perCleaner: amt.cleaner / cleaners,
    sumPct: r.platformPct + scout + validator + driver + cleaner,
    sumAmt: (platformC + scoutC + validatorC + driverC + cleanerC) / 100,
  };
}

/* ------------------------------------------------------------------ */
/* Synthetic bounty fixtures                                           */
/* ------------------------------------------------------------------ */

export const SAMPLE_BOUNTIES: BountyItem[] = [
  {
    id: 'NKC-PILOT-02',
    title: 'Ksar District Market Back-Alley',
    district: 'Ksar',
    coordinates: { lat: 18.0924, lng: -15.9682 },
    tier: 'medium',
    targetBountyUSD: 45,
    fundedBountyUSD: 45,
    status: 'claimed',
    scouted: true,
    scoutedDate: 'Today, 08:30',
    beforeImageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=700&q=80',
    stagedImageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=700&q=80',
    estimatedBags: 12,
    cleanersAssigned: 4,
    cleanersLimit: 5,
    description: 'Plastic bottles and market packaging obstructing pedestrian access behind the market extension.',
  },
  {
    id: 'NKC-PILOT-03',
    title: 'Sebkha Storm Drain Basin',
    district: 'Sebkha',
    coordinates: { lat: 18.0645, lng: -15.9891 },
    tier: 'large',
    targetBountyUSD: 100,
    fundedBountyUSD: 65,
    status: 'costed',
    scouted: true,
    scoutedDate: 'Yesterday, 16:15',
    beforeImageUrl: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=700&q=80',
    estimatedBags: 28,
    cleanersAssigned: 0,
    cleanersLimit: 10,
    description: 'Wind-blown polythene bags and degraded cartons clogging an open seasonal drainage channel.',
  },
  {
    id: 'NKC-PILOT-01',
    title: 'Tevragh-Zeina Residential Corridor',
    district: 'Tevragh-Zeina',
    coordinates: { lat: 18.1098, lng: -15.9812 },
    tier: 'medium',
    targetBountyUSD: 50,
    fundedBountyUSD: 50,
    status: 'payout_settled',
    scouted: true,
    scoutedDate: '2 days ago',
    beforeImageUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=700&q=80',
    stagedImageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=700&q=80',
    dumpedImageUrl: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=700&q=80',
    afterImageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80',
    estimatedBags: 12,
    cleanersAssigned: 3,
    cleanersLimit: 5,
    description: 'Corner litter pile cleared and handed off at the approved receiving facility with a facility ticket.',
  },
];

/* ------------------------------------------------------------------ */
/* Synthetic, privacy-redacted Impact Receipt                          */
/* ------------------------------------------------------------------ */

const RECEIPT_SPLIT = computeSplit({ totalUSD: 50, tier: 'medium', scouted: true, validatorPct: 16, loads: 2, cleaners: 3 });

export const SAMPLE_IMPACT_RECEIPT: ImpactReceipt = {
  receiptId: 'IR-NKC-PILOT-01',
  jobId: 'NKC-PILOT-01',
  isSynthetic: true,
  city: 'Nouakchott',
  zone: 'Tevragh-Zeina',
  completedAt: '2026-10-08 14:22 GMT',
  tier: 'medium',
  scouted: true,
  totalFundedUSD: 50,
  statuses: {
    work: 'verified_complete',
    disposal: 'accepted',
    payout: 'settled',
  },
  evidence: {
    beforePhoto: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
    stagedPhoto: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
    disposalPhoto: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=600&q=80',
    afterPhoto: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
  },
  stageTimes: ['10:14', '12:40', '13:58', '14:15'],
  custody: [
    { stage: 'staged', bags: 12, refused: 0, capturedAt: '12:40', syncedAt: '12:41' },
    { stage: 'picked_up', bags: 12, refused: 0, capturedAt: '13:05', syncedAt: '13:19' },
    { stage: 'accepted', bags: 12, refused: 0, capturedAt: '13:58', syncedAt: '13:58' },
  ],
  facilityTicket: {
    reference: 'RCV-4082',
    facility: 'CET de Tevragh Zeina',
    verified: true,
  },
  payouts: [
    { role: 'cleaner', percent: RECEIPT_SPLIT.pct.cleaner, amountUSD: RECEIPT_SPLIT.amt.cleaner, recipients: 3, status: 'settled' },
    { role: 'driver', percent: RECEIPT_SPLIT.pct.driver, amountUSD: RECEIPT_SPLIT.amt.driver, recipients: 1, status: 'settled' },
    { role: 'validator', percent: RECEIPT_SPLIT.pct.validator, amountUSD: RECEIPT_SPLIT.amt.validator, recipients: 1, status: 'settled' },
    { role: 'scout', percent: RECEIPT_SPLIT.pct.scout, amountUSD: RECEIPT_SPLIT.amt.scout, recipients: 1, status: 'settled' },
    { role: 'platform', percent: RECEIPT_SPLIT.pct.platform, amountUSD: RECEIPT_SPLIT.amt.platform, recipients: 0, status: 'retained' },
  ],
  ledger: {
    fundsReceivedUSD: 50,
    settledOutflowsUSD: 50,
    approvedUnpaidUSD: 0,
    unusedHeldUSD: 0,
  },
  timeline: [
    { status: 'reported', at: '10-06 09:12' },
    { status: 'screened', at: '10-06 11:40' },
    { status: 'costed', at: '10-06 12:05' },
    { status: 'funded', at: '10-07 18:30' },
    { status: 'claimed', at: '10-08 09:55' },
    { status: 'cleaned', at: '10-08 12:40' },
    { status: 'picked_up', at: '10-08 13:05' },
    { status: 'accepted_at_disposal', at: '10-08 13:58' },
    { status: 'reviewed', at: '10-08 14:15' },
    { status: 'payout_issued', at: '10-08 14:18' },
    { status: 'payout_settled', at: '10-08 14:22' },
  ],
  integrityHash: '0x8f2d5c317b901e6a45d04c9e8310ba2b1f862340',
};
