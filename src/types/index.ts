export type RoleType = 'poster' | 'cleaner' | 'driver' | 'validator';

export type CurrencyType = 'USD' | 'MRU';

export interface BountyItem {
  id: string;
  title: string;
  district: 'Tevragh-Zeina' | 'Ksar' | 'Sebkha' | 'El Mina' | 'Dar-Naïm' | 'Arafat';
  coordinates: {
    lat: number;
    lng: number;
  };
  size: 'Small' | 'Medium' | 'Large';
  targetBountyUSD: number;
  fundedBountyUSD: number;
  status: 'scouted' | 'funding' | 'active_cleaning' | 'transporting' | 'completed';
  scoutedBy: string;
  validatorAvatar: string;
  scoutedDate: string;
  beforeImageUrl: string;
  stagedImageUrl?: string;
  dumpedImageUrl?: string;
  afterImageUrl?: string;
  estimatedBags: number;
  cleanersAssigned: number;
  cleanersLimit: number;
  driverName?: string;
  description: string;
  impactHash?: string;
}

export interface ImpactReceipt {
  receiptId: string;
  bountyId: string;
  locationName: string;
  district: string;
  completedAt: string;
  donorName: string;
  totalFundedUSD: number;
  totalFundedMRU: number;
  evidence: {
    beforePhoto: string;
    stagedPhoto: string;
    landfillPhoto: string;
    afterPhoto: string;
  };
  breakdown: {
    cleanersTotalUSD: number;
    cleanersCount: number;
    cleanerWorkers: { name: string; phoneMasked: string; walletType: string; amountUSD: number }[];
    driverTotalUSD: number;
    driverWorker: { name: string; licenseId: string; vehiclePlate: string; loads: number; amountUSD: number };
    validatorTotalUSD: number;
    validatorWorker: { name: string; nniMasked: string; roleStatus: string; amountUSD: number };
    platformFeeUSD: number;
  };
  landfillVerification: {
    facility: string;
    coordinates: string;
    gateTimestamp: string;
  };
  cryptographicSignature: string;
}

export interface FaqItem {
  id: string;
  category: 'donors' | 'workers' | 'security' | 'mauritania';
  question: string;
  answer: string;
}
