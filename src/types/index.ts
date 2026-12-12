export type RoleType = 'poster' | 'scout' | 'cleaner' | 'driver' | 'validator';

export type CurrencyType = 'USD' | 'MRU';

export type JobTier = 'small' | 'medium' | 'large';

/** The 11 ordered states every job moves through, from first report to settled worker pay. */
export type JobStatus =
  | 'reported'
  | 'screened'
  | 'costed'
  | 'funded'
  | 'claimed'
  | 'cleaned'
  | 'picked_up'
  | 'accepted_at_disposal'
  | 'reviewed'
  | 'payout_issued'
  | 'payout_settled';

/** Exception paths a job can enter from any state. */
export type JobException = 'paused' | 'disputed' | 'cancelled';

export interface BountyItem {
  id: string;
  title: string;
  district: 'Tevragh-Zeina' | 'Ksar' | 'Sebkha' | 'El Mina' | 'Dar-Naïm' | 'Arafat';
  coordinates: {
    lat: number;
    lng: number;
  };
  tier: JobTier;
  targetBountyUSD: number;
  fundedBountyUSD: number;
  status: JobStatus | JobException;
  scouted: boolean;
  scoutedDate: string;
  beforeImageUrl: string;
  stagedImageUrl?: string;
  dumpedImageUrl?: string;
  afterImageUrl?: string;
  estimatedBags: number;
  cleanersAssigned: number;
  cleanersLimit: number;
  description: string;
}

/** One role's line on a public receipt. Never carries names, phone numbers, plates or wallet IDs. */
export interface PayoutLine {
  role: Exclude<RoleType, 'poster'> | 'platform';
  percent: number;
  amountUSD: number;
  recipients: number;
  status: 'settled' | 'issued' | 'approved_unpaid' | 'retained';
}

/** A chain-of-custody checkpoint. Capture time (on device) and sync time (on server) are kept apart for offline capture. */
export interface CustodyCheckpoint {
  stage: 'staged' | 'picked_up' | 'accepted';
  bags: number;
  refused: number;
  capturedAt: string;
  syncedAt: string;
}

/**
 * Public, privacy-redacted Impact Receipt.
 * Excludes exact GPS pins, worker names/faces, licence plates, raw proof files and wallet/bank identifiers.
 */
export interface ImpactReceipt {
  receiptId: string;
  jobId: string;
  isSynthetic: boolean;
  city: string;
  zone: string;
  completedAt: string;
  tier: JobTier;
  scouted: boolean;
  totalFundedUSD: number;
  statuses: {
    work: 'verified_complete' | 'pending';
    disposal: 'accepted' | 'partially_refused' | 'pending';
    payout: 'pending' | 'issued' | 'settled';
  };
  evidence: {
    beforePhoto: string;
    stagedPhoto: string;
    disposalPhoto: string;
    afterPhoto: string;
  };
  stageTimes: [string, string, string, string];
  custody: CustodyCheckpoint[];
  facilityTicket: {
    reference: string;
    facility: string;
    verified: boolean;
  };
  payouts: PayoutLine[];
  ledger: {
    fundsReceivedUSD: number;
    settledOutflowsUSD: number;
    approvedUnpaidUSD: number;
    unusedHeldUSD: number;
  };
  timeline: { status: JobStatus; at: string }[];
  integrityHash: string;
}

export interface FaqItem {
  id: string;
  category: 'donors' | 'workers' | 'security' | 'mauritania';
  question: string;
  answer: string;
}
