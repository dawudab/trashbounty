export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  nav: {
    vision: string;
    howItWorks: string;
    simulator: string;
    security: string;
    evidence: string;
    faq: string;
    prospectusBtn: string;
    demoBtn: string;
    civicSubtitle: string;
  };
  hero: {
    kickerLoc: string;
    kickerProtocol: string;
    kickerMobile: string;
    titleLine1: string;
    titleLine2: string;
    desc: string;
    ctaDemo: string;
    ctaCalculator: string;
    ctaProspectus: string;
    statLabor: string;
    statLaborLabel: string;
    statPayout: string;
    statPayoutLabel: string;
    statEvidence: string;
    statEvidenceLabel: string;
    statTiers: string;
    statTiersLabel: string;
  };
  pillars: {
    tagline: string;
    title: string;
    desc: string;
    p1Tag: string;
    p1Title: string;
    p1Desc: string;
    p1Footer: string;
    p2Tag: string;
    p2Title: string;
    p2Desc: string;
    p2Footer: string;
    p3Tag: string;
    p3Title: string;
    p3Desc: string;
    p3Footer: string;
    calloutTitle: string;
    calloutDesc: string;
    calloutLink: string;
  };
  workflow: {
    tagline: string;
    title: string;
    desc: string;
    stageLabel: string;
    securityTitle: string;
    primaryActor: string;
    nextStep: string;
    systemLog: string;
    steps: {
      step: string;
      title: string;
      actor: string;
      summary: string;
      details: string;
      securityLock: string;
      systemReq: string;
    }[];
  };
  demo: {
    tagline: string;
    title: string;
    desc: string;
    simulatorActive: string;
    allActionsLive: string;
    status4G: string;
    roles: {
      id: string;
      name: string;
      tagline: string;
      desc: string;
    }[];
    poster: {
      title: string;
      subtitle: string;
      badge: string;
      lotTitle: string;
      scoutedBy: string;
      fundedTag: string;
      leftTag: string;
      fundAction: string;
      fundedFull: string;
      receiptNotice: string;
      receiptDesc: string;
      paymentMethods: string;
    };
    cleaner: {
      title: string;
      zoneTag: string;
      poolTag: string;
      inGeofence: string;
      outGeofence: string;
      trackingActive: string;
      graceActive: string;
      toggleGps: string;
      timeInZone: string;
      teamActive: string;
      stagedBags: string;
      scanQrBtn: string;
      paidAlert: string;
      securityNote: string;
    };
    driver: {
      title: string;
      truckInfo: string;
      dualTitle: string;
      cp1Title: string;
      cp1Desc: string;
      cp2Title: string;
      cp2Desc: string;
      destination: string;
      haulLoad: string;
      btnCapture: string;
      deliveredDone: string;
      deliveredNote: string;
    };
    validator: {
      title: string;
      clearance: string;
      scoutBtn: string;
      verifyBtn: string;
      qrBoxTitle: string;
      regeneratesIn: string;
      commissionNote: string;
    };
  };
  calculator: {
    tagline: string;
    title: string;
    desc: string;
    presetsLabel: string;
    presetSmall: string;
    presetMedium: string;
    presetLarge: string;
    presetMega: string;
    configTitle: string;
    bountyPoolLabel: string;
    scoutedLabel: string;
    scoutedTrue: string;
    scoutedFalse: string;
    cleanersLabel: string;
    cleanersHelp: string;
    truckLoadsLabel: string;
    truckLoadsHelp: string;
    splitTitle: string;
    splitBadge: string;
    cleanersPool: string;
    cleanersSplitHelp: string;
    eachWorker: string;
    driverPool: string;
    driverHelp: string;
    validatorPool: string;
    validatorHelpTrue: string;
    validatorHelpFalse: string;
    platformFee: string;
    platformHelp: string;
    footerCashless: string;
    footerSameDay: string;
  };
  evidence: {
    tagline: string;
    title: string;
    desc: string;
    receiptBadge: string;
    disbursedLabel: string;
    zeroWaste: string;
    chainTitle: string;
    clickToInspect: string;
    auditLog: string;
    ledgerTitle: string;
    copyHash: string;
    copied: string;
  };
  security: {
    tagline: string;
    title: string;
    desc: string;
    items: {
      title: string;
      badge: string;
      threatTitle: string;
      threat: string;
      solution: string;
      techSpec: string;
    }[];
  };
  vetting: {
    tagline: string;
    title: string;
    desc: string;
    coreResp: string;
    locksTitle: string;
    clearanceLabel: string;
    tiers: {
      role: string;
      target: string;
      frictionLevel: string;
      responsibility: string;
      requirements: string[];
      financialAccess: string;
    }[];
  };
  roadmap: {
    tagline: string;
    title: string;
    desc: string;
    kpiLabel: string;
    phases: {
      phase: string;
      timeline: string;
      title: string;
      budget: string;
      focus: string;
      points: string[];
      milestone: string;
    }[];
  };
  faq: {
    tagline: string;
    title: string;
    desc: string;
    searchPlaceholder: string;
    clear: string;
    notFound: string;
    contactTitle: string;
    contactDesc: string;
    contactAction: string;
    cats: {
      all: string;
      donors: string;
      workers: string;
      security: string;
      mauritania: string;
    };
    items: {
      id: string;
      category: 'donors' | 'workers' | 'security' | 'mauritania';
      question: string;
      answer: string;
    }[];
  };
  prospectus: {
    officialBadge: string;
    title: string;
    printBtn: string;
    pageLabel: string;
    prevBtn: string;
    nextBtn: string;
  };
  footer: {
    desc: string;
    location: string;
    archTitle: string;
    trustTitle: string;
    docTitle: string;
    prospectusLink: string;
    contactInquiries: string;
    rights: string;
    integrations: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      vision: 'Vision',
      howItWorks: 'How It Works',
      simulator: 'App Demo',
      security: 'Security',
      evidence: 'Evidence',
      faq: 'FAQ',
      prospectusBtn: 'Prospectus',
      demoBtn: 'Try Demo',
      civicSubtitle: 'Civic Gig-Economy Protocol',
    },
    hero: {
      kickerLoc: 'Nouakchott, Mauritania',
      kickerProtocol: 'Civic Gig-Economy Escrow',
      kickerMobile: 'Bankily & Masrvi Enabled',
      titleLine1: 'Cleaning our city.',
      titleLine2: 'Empowering our people.',
      desc: 'A decentralized gig-economy marketplace turning urban cleanup into a profitable civic endeavor. Smart escrow pairs with strict GPS geofencing and Bankily/Masrvi mobile payouts to align global Sadaqah & Zakat with Nouakchott’s grassroots labor force.',
      ctaDemo: 'Test Live App Demo',
      ctaCalculator: 'Simulate Escrow Splits',
      ctaProspectus: 'Read Full Prospectus →',
      statLabor: '51% – 71%',
      statLaborLabel: 'Laborer Payout Share',
      statPayout: 'Same-Day',
      statPayoutLabel: 'Bankily & Masrvi Fiat',
      statEvidence: '100% Verifiable',
      statEvidenceLabel: 'Photo Chain-of-Evidence',
      statTiers: '4-Tiered',
      statTiersLabel: 'Friction & Vetting Model',
    },
    pillars: {
      tagline: 'Strategic Alignment',
      title: 'A single mechanism solving multiple urban crises',
      desc: 'Nouakchott faces high sanitation strain due to rapid demographic expansion across desert terrain. By engineering decentralized bounties backed by smart escrow, we align global capital with grassroots labor.',
      p1Tag: 'Pillar 01',
      p1Title: 'Civic Infrastructure',
      p1Desc: 'Rather than waiting months for municipal routing, citizens are economically empowered as a rapid-response sanitation brigade. Cash bounties on verified dumping clusters turn littered alleyways into safe, clean public thoroughfares.',
      p1Footer: 'Rapid decentralized dispatch · 100% Geofenced',
      p2Tag: 'Pillar 02',
      p2Title: 'Economic Empowerment',
      p2Desc: 'Creates dignified, immediate daily work for urban youths and laborers who lack formal resumes or bank accounts. Direct integration with Mauritanian mobile money (Bankily & Masrvi) guarantees same-day cash liquidity right to their phones.',
      p2Footer: 'Direct Bankily / Masrvi APIs · 0 Bank Overhead',
      p3Tag: 'Pillar 03',
      p3Title: 'Modern Sadaqah & Zakat',
      p3Desc: 'Traditional charities often suffer from opaque administrative losses. Our smart escrow pipeline issues a verifiable "Impact Receipt" with GPS coordinates, before/after photographs, and exact proof of recipient wallet payouts.',
      p3Footer: 'Tamleek Direct Ownership · Zero Leakage',
      calloutTitle: 'Why Nouakchott?',
      calloutDesc: 'Coastal desert winds accelerate the spread of lightweight polyethylene waste across unpaved residential lanes. By pairing local mobile money with localized geofences, we turn an environmental hazard into immediate distributed wealth.',
      calloutLink: 'Explore 5-Stage Lifecycle →',
    },
    workflow: {
      tagline: 'Execution Protocol',
      title: 'The 5-Stage Operational Lifecycle',
      desc: 'From scouted dump site to clean street and instant mobile wallet disbursement: how the space-time protocol operates seamlessly on the ground.',
      stageLabel: 'Stage Execution',
      securityTitle: 'Cryptographic & Fraud Guardrail',
      primaryActor: 'Primary Actor',
      nextStep: 'Next Step',
      systemLog: 'SYSTEM STATE LOG',
      steps: [
        {
          step: '01',
          title: 'Post & Lock',
          actor: 'The Poster / Donor',
          summary: 'Bounty created & funds locked in smart escrow.',
          details: 'A bounty is placed on a problem area—either scouted by a certified Validator or manually requested by a local merchant. Funds are locked in smart escrow (Stripe, Crypto, or Bankily). The job goes live on the live Nouakchott map.',
          securityLock: 'Funds are cryptographically held; cannot be drained without completed audit chain.',
          systemReq: 'Valid Payment Gateway Settlement (Zero Friction)',
        },
        {
          step: '02',
          title: 'Clean & Stage',
          actor: 'The Cleaners',
          summary: 'Cleaners enter GPS geofence, bag and stage debris.',
          details: 'Vetted cleaners claim the job and move inside the geofence perimeter. Their devices track "time-in-zone". Laborers collect litter into heavy-duty sacks and stage them at the designated curb collection point.',
          securityLock: 'Device GPS must remain inside the 30m geofence; leaving early forfeits earnings.',
          systemReq: 'Time-in-zone ≥ 30 mins + IMEI Hardware Binding',
        },
        {
          step: '03',
          title: 'Transport & Haul',
          actor: 'The Driver',
          summary: 'Truck dispatched, loaded, and routed to CET landfill.',
          details: 'A registered driver with carte grise accepts the haul dispatch. They photograph the loaded truck bed at the site, haul the bags directly to the CET de Tevragh Zeina municipal landfill, and photograph the empty truck inside the landfill geofence.',
          securityLock: 'Delivery release is locked until GPS coordinates verify physical arrival inside the official landfill.',
          systemReq: 'CET de Tevragh Zeina Landfill coordinate match + empty bed photo',
        },
        {
          step: '04',
          title: 'On-Site Validation',
          actor: 'The Validator',
          summary: 'Validator inspects cleared zone and confirms complete.',
          details: 'A high-friction vetted Validator physically visits the cleaned location. They verify that no residual debris remains, review bag counts, and inspect before/after alignment.',
          securityLock: 'Algorithmic Blind Dispatch prevents self-collusion or friend-favoritism.',
          systemReq: 'On-site clean sweep confirmation + photo audit',
        },
        {
          step: '05',
          title: 'Instant Mobile Payout',
          actor: 'Cleaners & Drivers',
          summary: 'Validator generates dynamic QR; splits release to wallets.',
          details: 'The Validator generates a single-use cryptographic QR code on their screen. Present cleaners and drivers scan it with their app. The smart contract instantly releases automated Bankily and Masrvi mobile transfers.',
          securityLock: 'Zero paper cash handled; zero middleman skim; full immutable transaction hash logged.',
          systemReq: 'One-time QR scan · Instant direct fiat release',
        },
      ],
    },
    demo: {
      tagline: 'Interactive Prototype Sandbox',
      title: 'Experience the Ecosystem',
      desc: 'Four specialized roles operating in concert through smart escrow and mobile money. Select any role below to test drive the live mobile experience.',
      simulatorActive: 'Interactive Simulator Mode Active',
      allActionsLive: 'All click actions live',
      status4G: '4G · RIM',
      roles: [
        {
          id: 'poster',
          name: '1. The Poster / Donor',
          tagline: 'Global Sadaqah & Local Merchants',
          desc: 'Scroll the "Donation Zone" to fund scouted cleanups globally via Stripe/Crypto, or post a private bounty locally. Receive verifiable photo impact receipts.',
        },
        {
          id: 'cleaner',
          name: '2. The Cleaner',
          tagline: 'Grassroots Urban Workforce',
          desc: 'Find bounties on the live map, maintain GPS presence inside the zone, bag & stage trash, and scan the Validator QR to get paid instantly to Bankily/Masrvi.',
        },
        {
          id: 'driver',
          name: '3. The Driver',
          tagline: 'Municipal Landfill Logistics',
          desc: 'Accept dispatch pings, load staged bags, and drive to CET de Tevragh Zeina. Dual geofencing ensures proof of delivery before funds release.',
        },
        {
          id: 'validator',
          name: '4. The Validator',
          tagline: 'High-Friction Field Auditor',
          desc: 'Scout dump sites for the Donation Zone, inspect completed cleanups on-site, and generate single-use QR payouts. Earn up to 20% audit commission.',
        },
      ],
      poster: {
        title: 'Donation Zone',
        subtitle: 'Nouakchott Public Cleanups',
        badge: 'Sadaqah',
        lotTitle: 'Ksar District Market Back-Alley',
        scoutedBy: 'Scouted by Fatima T. (Val-04)',
        fundedTag: 'Funded',
        leftTag: 'Left',
        fundAction: 'Fund Remaining',
        fundedFull: '✓ Funded Full Bounty',
        receiptNotice: 'Impact Receipt Available',
        receiptDesc: 'Tevragh-Zeina Rue 42 Cleaned',
        paymentMethods: 'Bankily · Masrvi · Stripe · Crypto',
      },
      cleaner: {
        title: 'Active Assignment',
        zoneTag: 'Zone Ksar-081',
        poolTag: 'Cleaner Pool',
        inGeofence: 'Inside 30m Geofence',
        outGeofence: 'Outside Geofence!',
        trackingActive: 'Active GPS Tracking',
        graceActive: 'Grace Period: 14m left',
        toggleGps: 'Toggle GPS',
        timeInZone: 'Time inside zone',
        teamActive: 'Team Active',
        stagedBags: 'Bags Staged',
        scanQrBtn: 'Scan Validator Final QR Code',
        paidAlert: 'Bankily Payout Sent! Deposited directly.',
        securityNote: 'Hardware IMEI Bound · Bankily ID: +222 46••••89',
      },
      driver: {
        title: 'Dispatch Logistics',
        truckInfo: 'Truck: Isuzu 3.5t (4928-AA)',
        dualTitle: 'Dual Checkpoint Enforcement',
        cp1Title: '1. Staging Site Pickup',
        cp1Desc: 'Loaded photo verified · Ksar',
        cp2Title: '2. CET Municipal Landfill',
        cp2Desc: 'CET de Tevragh Zeina geofence',
        destination: 'Destination: CET Tevragh Zeina',
        haulLoad: '2 Full Truckloads',
        btnCapture: 'Simulate Empty Truck Photo at Landfill',
        deliveredDone: '✓ Landfill Delivery Confirmed!',
        deliveredNote: 'Released to Driver Masrvi account.',
      },
      validator: {
        title: 'Validator Hub',
        clearance: 'Level 2 Certified · 20% Scout',
        scoutBtn: 'Scout New Site',
        verifyBtn: 'Verify Site',
        qrBoxTitle: 'Time-Decaying Release QR',
        regeneratesIn: 'Regenerates in:',
        commissionNote: 'Commission: 20% on scouted & verified cleanups',
      },
    },
    calculator: {
      tagline: 'Mathematical Fairness',
      title: 'Smart Escrow & Dynamic Economics',
      desc: 'To prevent overcrowding and ensure dignity, our smart contract dynamically calculates payouts based on verified time-in-zone, vehicle loads, and active labor. The system mathematically guarantees physical laborers take the lion’s share (51%–71%).',
      presetsLabel: 'T-Shirt Presets:',
      presetSmall: 'Level 1: Corner Scatter ($15)',
      presetMedium: 'Level 2: Alleyway ($45)',
      presetLarge: 'Level 3: Empty Lot ($100)',
      presetMega: 'Mega Commercial Zone ($250)',
      configTitle: 'Configure Parameters',
      bountyPoolLabel: 'Total Bounty Pool',
      scoutedLabel: 'Scouted by Validator?',
      scoutedTrue: '20% commission (Scouted, posted & audited)',
      scoutedFalse: '10% commission (Audit only on private job)',
      cleanersLabel: 'Verified Cleaners in Geofence',
      cleanersHelp: 'Pool divided equally among workers who maintain GPS presence and scan final QR.',
      truckLoadsLabel: 'Haul Truckloads Required',
      truckLoadsHelp: 'Drivers earn 15% base + 5% per extra full truckload to CET landfill (capped at 25%).',
      splitTitle: 'Escrow Split Distribution',
      splitBadge: '100% Fully Distributed',
      cleanersPool: 'Cleaners Labor Pool',
      cleanersSplitHelp: 'Divided equally among verified cleaners',
      eachWorker: 'each',
      driverPool: 'Driver Haul Pool',
      driverHelp: 'Covers truckloads to CET de Tevragh Zeina',
      validatorPool: 'Validator Audit Fee',
      validatorHelpTrue: 'Scouted, photographed, and verified on-site',
      validatorHelpFalse: 'On-site verification only',
      platformFee: 'Platform Infrastructure (4%)',
      platformHelp: 'Google Maps API costs, SMS OTPs, Bankily gateway fees',
      footerCashless: 'Automatic Settlement: Zero cash handling on site',
      footerSameDay: 'Same-Day Bankily / Masrvi Disbursal',
    },
    evidence: {
      tagline: 'Radical Sadaqah Transparency',
      title: 'The Cryptographic "Impact Receipt"',
      desc: 'When a remote donor funds a cleanup, they don’t get an ambiguous marketing brochure. They receive an immutable, GPS-audited Chain of Evidence showing exactly which street was cleared, and which local workers received the fiat payout down to the penny.',
      receiptBadge: 'VERIFIED IMPACT RECEIPT',
      disbursedLabel: 'Total Escrow Disbursed',
      zeroWaste: 'Zero Administrative Waste',
      chainTitle: 'Photographic Chain of Evidence (100% Immutable)',
      clickToInspect: 'Click a stage to inspect',
      auditLog: 'STAGE AUDIT LOG',
      ledgerTitle: 'Direct Beneficiary Settlement Ledger',
      copyHash: 'Copy Hash',
      copied: 'Copied!',
    },
    security: {
      tagline: 'Zero-Trust Protocol',
      title: 'Security & Fraud Prevention Architecture',
      desc: 'In a cash-incentivized gig economy, malicious actors naturally seek loopholes. We engineered space-time cryptographic handoffs to ensure zero funds are leaked or misappropriated.',
      items: [
        {
          title: 'The "Ghost Worker" Defense',
          badge: 'Time-and-Space Lock',
          threatTitle: 'Threat Scenario:',
          threat: 'A worker accepts a bounty on their phone, leaves the neighborhood, and expects an automated slice of the escrow.',
          solution: 'Cleaners must continuously maintain device GPS presence inside the 30-meter site geofence. More critically, the final payout split unlocks ONLY when the worker physically presents their phone to scan the Validator’s on-site QR code at job completion. Leaving early forfeits your share—which mathematically rolls over to the workers who completed the cleanup.',
          techSpec: 'GPS Radius ≤ 30m · Live Socket Heartbeat · End-of-job dynamic QR handoff',
        },
        {
          title: 'The "Dump & Run" Defense',
          badge: 'The Double Checkpoint',
          threatTitle: 'Threat Scenario:',
          threat: 'A truck driver loads bags at the site but illegally dumps them in a vacant lot two streets over rather than paying fuel to reach the official landfill.',
          solution: 'Drivers are not compensated for miles traveled; compensation is strictly milestone-gated on landfill arrival. Drivers must upload: 1) A GPS-tagged photo of the loaded truck bed at the cleanup site, and 2) A photo of the empty truck physically inside the geofenced perimeter of the official municipal landfill (CET de Tevragh Zeina). The "Delivered" payout trigger remains hard-locked until coordinates match.',
          techSpec: 'Landfill Geofence: CET Tevragh Zeina (18.1329° N, 15.9388° W) · Strict coordinate lock',
        },
        {
          title: 'Validator Collusion Defense',
          badge: 'Algorithmic Blind Dispatch',
          threatTitle: 'Threat Scenario:',
          threat: 'A Validator colludes with friends to submit staging photos of an untouched area and split the escrow payout.',
          solution: 'Validators do not pick their jobs. Algorithmic Blind Dispatch assigns verification audits randomly across the certified pool. In addition, every photographic chain of evidence is published directly to global donors and open auditors. Any discrepancy flagged freezes the Validator’s staked bond and triggers an immediate physical audit by the core team.',
          techSpec: 'Randomized job routing · National NNI identity lock · Staked escrow bond forfeiture',
        },
        {
          title: 'The 15-Minute Offline Grace Window',
          badge: 'Mauritanian Cellular Buffer',
          threatTitle: 'Threat Scenario:',
          threat: 'Cellular network drops (common in outer Nouakchott suburbs like Dar Naïm or Tarhil) cause a hardworking laborer to get disconnected and unfairly lose their pay.',
          solution: 'When GPS or cellular signal fluctuates, the app doesn’t immediately forfeit the worker. Instead, a local 15-minute countdown starts. The worker’s device cryptographically logs local timestamps and steps. If connection restores or the final QR code is scanned within the 15-minute window, the worker receives 100% of their earned share.',
          techSpec: 'Local cryptographic time-stamping · Offline QR scanner buffer · Zero punitive dropouts',
        },
      ],
    },
    vetting: {
      tagline: 'Trust & Onboarding Architecture',
      title: 'Tiered Friction & Vetting Model',
      desc: 'Trust is paramount. The platform operates on a graduated friction model: the barrier to entry matches the exact degree of financial control and payout authorization each specific role exercises.',
      coreResp: 'Core Responsibility:',
      locksTitle: 'Security Verification Locks:',
      clearanceLabel: 'FINANCIAL CLEARANCE:',
      tiers: [
        {
          role: 'The Poster (Donor)',
          target: 'International Donors, Diaspora, Local Businesses, Civic Groups',
          frictionLevel: 'Zero Friction',
          responsibility: 'Funds the escrow bounty for verified dumpsites or requests custom civic cleanup.',
          requirements: [
            'Email & SMS OTP authentication',
            'Standard Payment Gateway (Stripe/Crypto) AML verification',
            'Zero KYC friction to enable global micro-donations ($5 - $500)',
          ],
          financialAccess: 'Funding Depositor (No Payout Withdrawal Access)',
        },
        {
          role: 'The Cleaner',
          target: 'Local Youth, Day Laborers, Community Volunteers',
          frictionLevel: 'Low Friction',
          responsibility: 'Performs physical labor of collection, bagging, and curb staging within geofence.',
          requirements: [
            'Mobile phone number linked directly to Bankily or Masrvi ID',
            'Inherits banking KYC already vetted by Mauritanian national banks',
            'One-time anti-spoof liveness selfie upon signup',
            'Hardware IMEI binding (prevents multi-account device farming)',
          ],
          financialAccess: 'Direct Recipient (51% – 71% Labor Pool Split)',
        },
        {
          role: 'The Driver',
          target: 'Licensed Pickup & Light Truck Operators (Hilux, Isuzu, Dyna)',
          frictionLevel: 'Medium Friction',
          responsibility: 'Loads staged sacks and hauls directly to CET de Tevragh Zeina municipal dump.',
          requirements: [
            'Upload of valid Mauritanian Driver\'s License (Permis de Conduire B/C)',
            'Vehicle Registration (Carte Grise) in good standing',
            'Physical vehicle capacity & bed photo verification',
            'Active mobile wallet account for direct haul compensation',
          ],
          financialAccess: 'Direct Recipient (15% – 25% Haul Pool Split)',
        },
        {
          role: 'The Validator',
          target: 'Certified Civic Inspectors, Neighborhood Elders, Vetted Scouts',
          frictionLevel: 'High Friction',
          responsibility: 'Scouts dumping clusters, verifies cleared zones, and generates cryptographic QR payout.',
          requirements: [
            'Official National Identity Card (NNI) upload and background cross-check',
            'In-person or high-resolution live video onboarding interview',
            'Signed legal contract with personal liability bond',
            'Mandatory 10-job probationary shadowing with senior platform auditor',
          ],
          financialAccess: 'Escrow Release Authorization & 10%–20% Audit Fee',
        },
      ],
    },
    roadmap: {
      tagline: 'Execution Strategy',
      title: 'Go-To-Market & Rollout Strategy',
      desc: 'A two-sided marketplace requires liquidity to survive. We utilize a hybrid "Seed-and-Prove" rollout to establish verified ground truth before seeking large-scale global capital.',
      kpiLabel: 'SUCCESS KPI:',
      phases: [
        {
          phase: 'Phase 01',
          timeline: 'Weeks 1 – 2',
          title: 'The Seed Micro-Pilot',
          budget: '$300 Self-Funded Seed',
          focus: 'Validating telemetry & capturing ground-truth media',
          points: [
            'Deploy 15–20 small bounties concentrated in Tevragh-Zeina & Ksar districts',
            'End-to-end testing of GPS geofencing and Bankily/Masrvi instant API webhooks',
            'Capture professional before/after 4K video documentation for global donors',
            'Certify initial cohort of 5 trusted Validators with signed legal agreements',
          ],
          milestone: '15 Problem Sites Cleared · Zero Payout Failures',
        },
        {
          phase: 'Phase 02',
          timeline: 'Weeks 3 – 4',
          title: 'Local Liquidity & Credibility',
          budget: 'Word-of-Mouth Organic Scale',
          focus: 'Solidifying worker supply through guaranteed same-day cash',
          points: [
            'Guaranteeing same-day fiat payouts generates immediate viral worker adoption',
            'Supply follows guaranteed liquidity: onboard 50+ vetted neighborhood cleaners',
            'Establish dedicated dispatch agreement with registered pickup truck drivers',
            'Validate CET de Tevragh Zeina municipal landfill geofence gate logs',
          ],
          milestone: 'Under 15-Minute Job Claim Time · 100% Retained Cleaners',
        },
        {
          phase: 'Phase 03',
          timeline: 'Month 2+',
          title: 'Global Crowdfunding & Brand Sponsorships',
          budget: '$50,000+ Scaled Escrow Liquidity',
          focus: 'Islamic Crowdfunding & Mauritanian Corporate CSR',
          points: [
            'Launch global campaigns on Islamic crowdfunding platforms (LaunchGood, etc.) using Phase 1 dataset as undeniable proof of execution',
            'Partner with Mauritanian telecom companies (Mauritel, Chinguitel, Mattel) and local banks (BPM, BMCI) for "Sponsored Cleanups" near storefronts',
            'Provide corporate sponsors with verifiable impact receipts and co-branded map pins',
            'Engage Nouakchott Regional Council (Région de Nouakchott) for civic integration',
          ],
          milestone: '1,000+ Cleaned City Blocks · Full Urban Sanitation Fleet',
        },
      ],
    },
    faq: {
      tagline: 'Knowledge Base',
      title: 'Frequently Asked Questions',
      desc: 'Everything you need to know about the Nouakchott Trash Bounty model, Islamic charity compliance, mobile money payouts, and space-time verification.',
      searchPlaceholder: 'Search questions (e.g., Bankily, Zakat, Ghost workers, landfill)...',
      clear: 'Clear',
      notFound: 'No questions found matching your search. Try a different keyword.',
      contactTitle: 'Have a specialized civic or research inquiry?',
      contactDesc: 'We collaborate with local municipal authorities in Nouakchott, international Islamic relief agencies, and academic economists studying urban labor incentives.',
      contactAction: 'Connect directly with Project Leadership →',
      cats: {
        all: 'All Questions',
        donors: 'Donors & Sadaqah',
        workers: 'Workers & Mobile Money',
        security: 'Fraud & Technology',
        mauritania: 'Nouakchott Local Context',
      },
      items: [
        {
          id: 'faq-1',
          category: 'donors',
          question: 'How does funding a cleanup qualify as Islamic Charity (Sadaqah / Zakat)?',
          answer: 'In Islamic tradition, removing harmful objects, dirt, and hazards from the public pathway is an explicit form of Sadaqah (Prophetic tradition: "Removing harm from the road is charity"). Furthermore, our platform directly transfers the dominant majority (51%–71%) of escrowed funds to verified vulnerable workers living below the poverty line via same-day mobile money without intermediary NGO overhead, ensuring Zakat compliance through direct ownership (Tamleek).',
        },
        {
          id: 'faq-2',
          category: 'donors',
          question: 'What is the photographic "Chain of Evidence" on the Impact Receipt?',
          answer: 'Every funded bounty requires four immutable photographic proofs before escrow unlocks: 1) Initial GPS-tagged "Before" photo scouted by the Validator, 2) "Staged Bags" photo proving labor execution within the site perimeter, 3) Landfill photo geofenced inside the municipal CET de Tevragh Zeina, and 4) Final cleared "After" inspection. Donors receive this chain with exact mobile transaction hashes.',
        },
        {
          id: 'faq-3',
          category: 'workers',
          question: 'How do Cleaners and Drivers receive pay if they do not have a traditional bank account?',
          answer: 'Mauritania has widespread adoption of mobile money wallets operated by local commercial banks—specifically Bankily (Banque Populaire de Mauritanie) and Masrvi (BMCI). Cleaners simply link their mobile phone number during SMS onboarding. Once the Validator’s final QR code is scanned, funds disburse immediately into their mobile wallet with zero banking friction.',
        },
        {
          id: 'faq-4',
          category: 'security',
          question: 'What stops a "Ghost Worker" from accepting a job, walking away, and collecting pay?',
          answer: 'Our Time-and-Space geofencing requires the Cleaner\'s smartphone to maintain active GPS inside the 30-meter job boundary. More critically, payouts are released exclusively when workers physically present their device on-site to scan the Validator’s dynamic, single-use QR code at the end of the job. Leaving the area prematurely forfeits your share, which automatically rolls over to the workers who remained.',
        },
        {
          id: 'faq-5',
          category: 'security',
          question: 'What stops a driver from dumping trash in the next neighborhood ("Dump & Run")?',
          answer: 'Drivers are not compensated for travel distance; they are compensated strictly for landfill disposal. The platform locks the driver\'s "Delivered" trigger until the device GPS matches the perimeter coordinates of the official Nouakchott landfill (CET de Tevragh Zeina). The driver must upload a photo of their emptied truck bed inside the facility geofence before the delivery milestone completes.',
        },
        {
          id: 'faq-6',
          category: 'security',
          question: 'How is Validator corruption or fake job reporting prevented?',
          answer: 'Validators undergo strict Tier 4 onboarding (National ID NNI verification, video interview, legal contract, and a 10-job shadowed probationary period). Additionally, the system employs Algorithmic Blind Dispatch so validators cannot cherry-pick specific jobs or coordinate with friends. Every photographic record is publicly viewable by global donors; if discrepancies are flagged, the Validator’s account and staked escrow bond are immediately frozen.',
        },
        {
          id: 'faq-7',
          category: 'mauritania',
          question: 'What happens when Mauritanian cellular networks drop or lag in outer districts?',
          answer: 'We engineered an "Offline Grace Period." If a cleaner or driver temporarily loses 3G/4G connectivity, a 15-minute countdown starts. The worker\'s device logs local cryptographic location timestamps. If reconnection or the final QR scan happens within that 15-minute grace window, their payout entitlement remains intact without unfair technical penalties.',
        },
        {
          id: 'faq-8',
          category: 'mauritania',
          question: 'Why start in Nouakchott, and what is the municipal relationship?',
          answer: 'Nouakchott is one of West Africa\'s most rapidly urbanizing capitals, where desert winds frequently distribute lightweight plastic across major avenues and markets. While municipal trucks manage designated collection hubs, informal dumping in alleys and vacant plots outpaces municipal capacity. This platform complements municipal sanitation by acting as a civic rapid-response brigade that feeds the municipal landfill.',
        },
      ],
    },
    prospectus: {
      officialBadge: 'OFFICIAL PROJECT PROSPECTUS',
      title: 'Nouakchott Trash Bounty Platform',
      printBtn: 'Print / Save PDF',
      pageLabel: 'Page',
      prevBtn: '← Previous Page',
      nextBtn: 'Next Page →',
    },
    footer: {
      desc: 'A decentralized, gig-economy marketplace turning urban cleanup into a profitable civic endeavor and a transparent vehicle for global Sadaqah & Zakat.',
      location: 'Nouakchott, Mauritania · West Africa',
      archTitle: 'The Architecture',
      trustTitle: 'Integrity & Trust',
      docTitle: 'Documentation',
      prospectusLink: 'Read Official Project Prospectus →',
      contactInquiries: 'For research grants, municipal partnerships, or corporate CSR sponsorships in Mauritania:',
      rights: 'Nouakchott Trash Bounty Platform. A Civic Technology Initiative for Urban Sanitation Dignity.',
      integrations: 'Integrated with Bankily & Masrvi APIs · CET de Tevragh Zeina Landfill Verified',
    },
  },

  fr: {
    nav: {
      vision: 'Vision',
      howItWorks: 'Fonctionnement',
      simulator: 'Démo App',
      security: 'Sécurité',
      evidence: 'Preuves',
      faq: 'FAQ',
      prospectusBtn: 'Prospectus',
      demoBtn: 'Tester la Démo',
      civicSubtitle: 'Protocole Civique de Salubrité',
    },
    hero: {
      kickerLoc: 'Nouakchott, Mauritanie',
      kickerProtocol: 'Séquestre Civique Gig-Economy',
      kickerMobile: 'Compatible Bankily & Masrvi',
      titleLine1: 'Nettoyer notre ville.',
      titleLine2: 'Valoriser nos citoyens.',
      desc: 'Une place de marché décentralisée transformant la salubrité urbaine en opportunité économique rentable. Un séquestre intelligent couplé au géorepérage GPS et aux paiements mobiles Bankily/Masrvi aligne la Sadaqah et la Zakat mondiales avec la main-d\'œuvre de Nouakchott.',
      ctaDemo: 'Tester la Démo Interactive',
      ctaCalculator: 'Simuler la Répartition',
      ctaProspectus: 'Lire le Prospectus Complet →',
      statLabor: '51% – 71%',
      statLaborLabel: 'Part Garantie aux Éboueurs',
      statPayout: 'Le Jour Même',
      statPayoutLabel: 'Paiements Bankily & Masrvi',
      statEvidence: '100% Vérifiable',
      statEvidenceLabel: 'Chaîne de Preuves Photos',
      statTiers: '4 Niveaux',
      statTiersLabel: 'Filtrage & Contrôle d\'Accès',
    },
    pillars: {
      tagline: 'Alignement Stratégique',
      title: 'Un mécanisme unique répondant à plusieurs crises urbaines',
      desc: 'Nouakchott fait face à une forte pression de salubrité due à son expansion démographique rapide en milieu désertique. En finançant des primes de nettoyage sécurisées par séquestre intelligent, nous connectons les capitaux mondiaux aux travailleurs locaux.',
      p1Tag: 'Pilier 01',
      p1Title: 'Infrastructure Civique',
      p1Desc: 'Au lieu d\'attendre les passages municipaux, les citoyens deviennent une brigade de salubrité à intervention rapide. Les primes sur les dépôts sauvages transforment les ruelles insalubres en espaces publics sains.',
      p1Footer: 'Déploiement décentralisé · 100% Géoréférencé',
      p2Tag: 'Pilier 02',
      p2Title: 'Autonomisation Économique',
      p2Desc: 'Offre un travail quotidien digne et immédiat aux jeunes et travailleurs sans compte bancaire. L\'intégration directe avec Bankily et Masrvi garantit une rémunération en liquide le jour même sur leur téléphone.',
      p2Footer: 'APIs directes Bankily / Masrvi · Zéro intermédiaire',
      p3Tag: 'Pilier 03',
      p3Title: 'Sadaqah & Zakat Modernes',
      p3Desc: 'La charité traditionnelle souffre souvent d\'opacité et de frais administratifs. Notre protocole délivre un "Reçu d\'Impact" certifié par GPS, photos avant/après et preuve de transfert direct aux portefeuilles mobiles des bénéficiaires.',
      p3Footer: 'Propriété directe (Tamleek) · Zéro fuite financière',
      calloutTitle: 'Pourquoi Nouakchott ?',
      calloutDesc: 'Les vents marins et désertiques dispersent rapidement les sacs plastiques dans les ruelles non goudronnées. En alliant paiement mobile et géorepérage, nous transformons un fléau environnemental en revenu immédiat.',
      calloutLink: 'Découvrir le Cycle en 5 Étapes →',
    },
    workflow: {
      tagline: 'Protocole d\'Exécution',
      title: 'Le Cycle Opérationnel en 5 Étapes',
      desc: 'Du repérage du dépôt d\'ordures jusqu\'au paiement mobile instantané : comment notre protocole s\'exécute avec rigueur sur le terrain.',
      stageLabel: 'Exécution d\'Étape',
      securityTitle: 'Garde-fous Cryptographiques & Anti-Fraude',
      primaryActor: 'Acteur Principal',
      nextStep: 'Étape Suivante',
      systemLog: 'JOURNAL SYSTÈME EN TEMPS RÉEL',
      steps: [
        {
          step: '01',
          title: 'Création & Séquestre',
          actor: 'Le Donateur / Commanditaire',
          summary: 'Prime créée et fonds verrouillés sous séquestre.',
          details: 'Une prime est déposée sur une zone signalée par un validateur ou demandée par un commerçant local. Les fonds sont capturés sous séquestre intelligent (Stripe, Crypto ou Bankily). Le chantier apparaît sur la carte en direct.',
          securityLock: 'Les fonds sont verrouillés cryptographiquement et ne peuvent être libérés sans audit complet.',
          systemReq: 'Règlement bancaire confirmé (Zéro friction)',
        },
        {
          step: '02',
          title: 'Collecte & Stockage',
          actor: 'Les Nettoyeurs',
          summary: 'Les éboueurs entrent dans la zone GPS, ensachent et regroupent.',
          details: 'Les travailleurs accrédités acceptent la mission et se rendent dans le périmètre de 30m. L\'application chronomètre leur présence. Les déchets sont mis en sacs résistants et déposés au point de ramassage.',
          securityLock: 'Le GPS du téléphone doit rester dans la zone ; quitter le chantier annule la part du travailleur.',
          systemReq: 'Présence continue ≥ 30 min + Verrouillage matériel IMEI',
        },
        {
          step: '03',
          title: 'Transport vers le CET',
          actor: 'Le Transporteur',
          summary: 'Camionnette déployée, chargée et acheminée vers la décharge.',
          details: 'Un chauffeur enregistré avec carte grise accepte la course. Il photographie la benne pleine sur le site, transporte les sacs jusqu\'au CET de Tevragh Zeina et photographie la benne vide dans l\'enceinte de la décharge.',
          securityLock: 'Le paiement du transport est bloqué tant que les coordonnées GPS ne confirment pas l\'arrivée au CET.',
          systemReq: 'Coordonnées conformes au CET Tevragh Zeina + Photo benne vide',
        },
        {
          step: '04',
          title: 'Audit sur le Terrain',
          actor: 'Le Validateur',
          summary: 'Le validateur certifie la propreté totale du site.',
          details: 'Un validateur assermenté se déplace physiquement sur le lieu. Il constate l\'absence de résidus, vérifie le nombre de sacs collectés et compare l\'état avant/après.',
          securityLock: 'L\'affectation à l\'aveugle empêche la collusion entre amis ou les faux signalements.',
          systemReq: 'Validation physique de propreté + Preuve photographique',
        },
        {
          step: '05',
          title: 'Paiement Mobile Instantané',
          actor: 'Nettoyeurs & Chauffeurs',
          summary: 'Le QR dynamique génère les virements Bankily / Masrvi.',
          details: 'Le validateur affiche un QR code cryptographique à usage unique. Les ouvriers présents le scannent depuis leur téléphone. Le contrat libère instantanément les parts sur leurs portefeuilles Bankily et Masrvi.',
          securityLock: 'Aucun argent liquide manipulé ; aucun prélèvement intermédiaire non autorisé.',
          systemReq: 'Scan unique du QR code · Virement mobile instantané',
        },
      ],
    },
    demo: {
      tagline: 'Simulateur Interactif',
      title: 'Explorez l\'Écosystème',
      desc: 'Quatre rôles complémentaires collaborant en temps réel via séquestre intelligent et argent mobile. Cliquez sur un rôle pour tester son interface.',
      simulatorActive: 'Mode Simulateur Actif',
      allActionsLive: 'Toutes les actions sont cliquables',
      status4G: '4G · RIM',
      roles: [
        {
          id: 'poster',
          name: '1. Le Donateur',
          tagline: 'Sadaqah Mondiale & Commerces Locaux',
          desc: 'Parcourez la "Zone de Dons" pour financer des nettoyages via Stripe/Crypto, ou commandez un assainissement privé. Recevez un reçu d\'impact vérifiable.',
        },
        {
          id: 'cleaner',
          name: '2. L\'Éboueur / Nettoyeur',
          tagline: 'Force Ouvrière Citoyenne',
          desc: 'Repérez les chantiers sur la carte, maintenez votre présence GPS, ensachez les détritus et scannez le QR final pour recevoir votre salaire sur Bankily/Masrvi.',
        },
        {
          id: 'driver',
          name: '3. Le Transporteur',
          tagline: 'Logistique Décharge CET',
          desc: 'Acceptez les courses, chargez les sacs et déposez-les au CET de Tevragh Zeina. Le double contrôle géolocalisé garantit la rétribution.',
        },
        {
          id: 'validator',
          name: '4. Le Validateur',
          tagline: 'Auditeur de Terrain Qualifié',
          desc: 'Repérez les dépôts sauvages pour la zone de dons, inspectez les chantiers terminés et délivrez les QR de paiement. Commission jusqu\'à 20%.',
        },
      ],
      poster: {
        title: 'Zone de Dons',
        subtitle: 'Chantiers Publics de Nouakchott',
        badge: 'Sadaqah',
        lotTitle: 'Ruelle Marché District Ksar',
        scoutedBy: 'Signalé par Fatima T. (Val-04)',
        fundedTag: 'Financé',
        leftTag: 'Restant',
        fundAction: 'Financer le reste',
        fundedFull: '✓ Financement Complété',
        receiptNotice: 'Reçu d\'Impact Disponible',
        receiptDesc: 'Tevragh-Zeina Rue 42 nettoyée',
        paymentMethods: 'Bankily · Masrvi · Stripe · Crypto',
      },
      cleaner: {
        title: 'Mission en Cours',
        zoneTag: 'Zone Ksar-081',
        poolTag: 'Plafond Ouvrier',
        inGeofence: 'Présent dans le rayon de 30m',
        outGeofence: 'Hors de la zone de chantier !',
        trackingActive: 'Suivi GPS Actif',
        graceActive: 'Période de grâce : 14m restantes',
        toggleGps: 'Simuler GPS',
        timeInZone: 'Temps sur le site',
        teamActive: 'Équipe en action',
        stagedBags: 'Sacs prêts',
        scanQrBtn: 'Scanner le QR Code du Validateur',
        paidAlert: 'Virement Bankily Reçu ! Montant crédité immédiatement.',
        securityNote: 'Appareil lié par IMEI · Compte Bankily : +222 46••••89',
      },
      driver: {
        title: 'Logistique Transport',
        truckInfo: 'Véhicule : Isuzu 3.5t (4928-AA)',
        dualTitle: 'Double Contrôle Obligatoire',
        cp1Title: '1. Chargement au Chantier',
        cp1Desc: 'Photo benne pleine vérifiée · Ksar',
        cp2Title: '2. Décharge Municipale CET',
        cp2Desc: 'Périmètre CET de Tevragh Zeina',
        destination: 'Destination : CET Tevragh Zeina',
        haulLoad: '2 Trajets Complets',
        btnCapture: 'Simuler Photo Benne Vide au CET',
        deliveredDone: '✓ Livraison Décharge Validée !',
        deliveredNote: 'Fonds versés sur le compte Masrvi.',
      },
      validator: {
        title: 'Espace Validateur',
        clearance: 'Certification Niveau 2 · 20% Repérage',
        scoutBtn: 'Signaler un Dépôt',
        verifyBtn: 'Auditer le Site',
        qrBoxTitle: 'QR Code Éphémère de Paiement',
        regeneratesIn: 'Régénération dans :',
        commissionNote: 'Commission : 20% sur chantiers repérés et certifiés',
      },
    },
    calculator: {
      tagline: 'Équité Mathématique',
      title: 'Séquestre Intelligent & Économie Dynamique',
      desc: 'Pour éviter la surpopulation et garantir un salaire digne, le contrat calcule la rétribution selon le temps passé, les trajets et le travail physique. Le système assure mathématiquement la part du lion aux ouvriers (51%–71%).',
      presetsLabel: 'Modèles Types :',
      presetSmall: 'Niveau 1 : Coin de rue (15 $)',
      presetMedium: 'Niveau 2 : Ruelle (45 $)',
      presetLarge: 'Niveau 3 : Terrain vague (100 $)',
      presetMega: 'Zone Commerciale Majeure (250 $)',
      configTitle: 'Paramètres du Chantier',
      bountyPoolLabel: 'Montant Total de la Prime',
      scoutedLabel: 'Repéré par un Validateur ?',
      scoutedTrue: '20% de commission (Repéré, publié et audité)',
      scoutedFalse: '10% de commission (Audit seul sur commande privée)',
      cleanersLabel: 'Éboueurs Vérifiés dans la Zone',
      cleanersHelp: 'Partagée équitablement entre ouvriers présents qui scannent le QR final.',
      truckLoadsLabel: 'Nombre de Trajets Camion',
      truckLoadsHelp: '15% de base + 5% par trajet supplémentaire vers le CET (max 25%).',
      splitTitle: 'Répartition du Séquestre',
      splitBadge: '100% Distribué sans fuite',
      cleanersPool: 'Plafond des Éboueurs',
      cleanersSplitHelp: 'Partagé à parts égales entre ouvriers',
      eachWorker: 'par personne',
      driverPool: 'Part du Transporteur',
      driverHelp: 'Couvre le transport jusqu\'au CET Tevragh Zeina',
      validatorPool: 'Honoraires de l\'Auditeur',
      validatorHelpTrue: 'Repéré, photographié et certifié sur place',
      validatorHelpFalse: 'Certification sur place uniquement',
      platformFee: 'Frais d\'Exploitation (4%)',
      platformHelp: 'Cartographie Maps, SMS OTP, passerelles Bankily',
      footerCashless: 'Règlement Automatisé : Zéro manipulation d\'espèces',
      footerSameDay: 'Versement le jour même via Bankily & Masrvi',
    },
    evidence: {
      tagline: 'Transparence Radicale de la Sadaqah',
      title: 'Le "Reçu d\'Impact" Cryptographique',
      desc: 'Lorsqu\'un donateur finance un assainissement, il ne reçoit pas une vague promesse. Il obtient une chaîne de preuves photographiques géolocalisée et certifiée, prouvant la rue nettoyée et le virement exact reçu par chaque travailleur.',
      receiptBadge: 'REÇU D\'IMPACT CERTIFIÉ',
      disbursedLabel: 'Total Décaissé sous Séquestre',
      zeroWaste: 'Zéro Déperdition Administrative',
      chainTitle: 'Chaîne de Preuves Photos (100% Immuable)',
      clickToInspect: 'Cliquez pour examiner une étape',
      auditLog: 'RAPPORT D\'AUDIT D\'ÉTAPE',
      ledgerTitle: 'Registre de Règlement Direct aux Ouvriers',
      copyHash: 'Copier Hash',
      copied: 'Copié !',
    },
    security: {
      tagline: 'Protocole Zéro-Confiance',
      title: 'Architecture de Sécurité & Lutte Anti-Fraude',
      desc: 'Dans une économie de primes, des comportements frauduleux peuvent émerger. Nous avons verrouillé l\'espace et le temps pour empêcher toute déviation de fonds.',
      items: [
        {
          title: 'Protection contre le "Travailleur Fantôme"',
          badge: 'Verrou Spatio-Temporel',
          threatTitle: 'Scénario de Fraude :',
          threat: 'Un ouvrier accepte la mission sur son téléphone, quitte le quartier et réclame sa part automatique.',
          solution: 'Le travailleur doit maintenir sa position GPS dans le rayon de 30m. De plus, la libération des fonds exige impérativement le scan du QR code présenté sur place par le validateur à la fin des travaux. Partir plus tôt annule les gains au profit de ceux qui sont restés.',
          techSpec: 'Rayon GPS ≤ 30m · Ping régulier · QR dynamique en fin de chantier',
        },
        {
          title: 'Protection contre le "Déversement Sauvage"',
          badge: 'Le Double Contrôle',
          threatTitle: 'Scénario de Fraude :',
          threat: 'Un chauffeur ramasse les sacs mais les jette dans un quartier voisin pour économiser le carburant.',
          solution: 'Les chauffeurs ne sont pas payés au kilomètre mais à la livraison effective au CET. Le chauffeur doit fournir une photo de la benne chargée sur le chantier, puis une photo de la benne vide géoréférencée à l\'intérieur de la décharge officielle (CET de Tevragh Zeina).',
          techSpec: 'Zone CET Tevragh Zeina (18.1329° N, 15.9388° W) · Blocage coordonné',
        },
        {
          title: 'Protection contre la Collusion des Auditeurs',
          badge: 'Attribution Aléatoire à l\'Aveugle',
          threatTitle: 'Scénario de Fraude :',
          threat: 'Un validateur s\'entend avec des complices pour simuler un faux chantier et se partager l\'argent.',
          solution: 'Les validateurs ne choisissent pas leurs missions : un algorithme attribue les contrôles de manière aléatoire. De plus, toutes les preuves photos sont publiques. Tout signalement bloque la caution du validateur et déclenche une contre-expertise.',
          techSpec: 'Attribution aléatoire · Identifiant NNI légal · Caution bloquée',
        },
        {
          title: 'Période de Grâce Réseau (15 Minutes)',
          badge: 'Tolérance Fluctuations Mobiles',
          threatTitle: 'Scénario de Déconnexion :',
          threat: 'Une perte temporaire de signal 3G/4G dans les banlieues périphériques risque de pénaliser injustement un travailleur.',
          solution: 'En cas de rupture de signal, un compte à rebours de 15 minutes s\'enclenche en local. L\'appareil enregistre les données de manière chiffrée. Si la connexion est rétablie ou si le QR est scanné dans cet intervalle, la rémunération est totalement préservée.',
          techSpec: 'Horodatage local sécurisé · Scan QR en mémoire cache · Zéro pénalité technique',
        },
      ],
    },
    vetting: {
      tagline: 'Modèle de Confiance & Onboarding',
      title: 'Matrice de Filtrage Gradué',
      desc: 'La confiance est essentielle. La plateforme applique un niveau d\'exigence proportionnel au pouvoir financier et au contrôle des fonds de chaque acteur.',
      coreResp: 'Mission Principale :',
      locksTitle: 'Verrous de Sécurité & Validation :',
      clearanceLabel: 'POUVOIR FINANCIER :',
      tiers: [
        {
          role: 'Le Donateur',
          target: 'Donateurs Internationaux, Diaspora, Commerces, Mécènes',
          frictionLevel: 'Zéro Friction',
          responsibility: 'Approvisionne le séquestre pour nettoyer les sites prioritaires ou demande un assainissement.',
          requirements: [
            'Authentification Email & SMS OTP',
            'Contrôle anti-blanchiment standard (Stripe / Passerelles Crypto)',
            'Zéro lourdeur administrative pour faciliter les micro-dons (5 $ - 500 $)',
          ],
          financialAccess: 'Dépositaire (Aucun accès aux retraits)',
        },
        {
          role: 'L\'Éboueur / Nettoyeur',
          target: 'Jeunes Locaux, Travailleurs Journaliers, Citoyens',
          frictionLevel: 'Faible Friction',
          responsibility: 'Collecte physique, ensachage et mise en dépôt dans le périmètre du chantier.',
          requirements: [
            'Numéro de téléphone lié au compte Bankily ou Masrvi',
            'Hérite du contrôle bancaire national déjà validé par les banques mauritaniennes',
            'Selfie de présence anti-usurpation à l\'inscription',
            'Verrouillage matériel IMEI de l\'appareil (anti-comptes multiples)',
          ],
          financialAccess: 'Bénéficiaire Direct (51% – 71% de la prime)',
        },
        {
          role: 'Le Transporteur',
          target: 'Chauffeurs de camionnettes et pick-ups (Hilux, Isuzu, Dyna)',
          frictionLevel: 'Friction Moyenne',
          responsibility: 'Chargement des sacs et acheminement vers le CET municipal de Tevragh Zeina.',
          requirements: [
            'Permis de conduire mauritanien valide (B ou C)',
            'Carte grise du véhicule en règle',
            'Photos vérifiées de la capacité et de la benne',
            'Compte mobile money actif pour paiement direct du transport',
          ],
          financialAccess: 'Bénéficiaire Direct (15% – 25% de la prime)',
        },
        {
          role: 'Le Validateur',
          target: 'Inspecteurs Civiques Certifiés, Délégués de Quartier',
          frictionLevel: 'Haute Friction',
          responsibility: 'Repérage des décharges, contrôle de conformité et génération du QR de déblocage.',
          requirements: [
            'Numéro National d\'Identification (NNI) officiel vérifié',
            'Entretien d\'admission approfondi en présentiel ou vidéo',
            'Contrat légal signé avec engagement de responsabilité',
            'Période probatoire obligatoire de 10 chantiers sous tutorat',
          ],
          financialAccess: 'Autorisation de Déblocage & Honoraires de 10% à 20%',
        },
      ],
    },
    roadmap: {
      tagline: 'Stratégie de Déploiement',
      title: 'Plan de Lancement & Croissance',
      desc: 'Une place de marché exige de la liquidité pour perdurer. Nous adoptons une approche par étapes : amorcer localement, prouver l\'efficacité, puis solliciter les financements d\'envergure.',
      kpiLabel: 'INDICATEUR DE SUCCÈS :',
      phases: [
        {
          phase: 'Phase 01',
          timeline: 'Semaines 1 – 2',
          title: 'Le Micro-Pilote Pilier',
          budget: '300 $ d\'Auto-Financement Initial',
          focus: 'Validation technique et captation de preuves audiovisuelles',
          points: [
            'Lancement de 15 à 20 chantiers ciblés à Tevragh-Zeina et au Ksar',
            'Test complet du géorepérage et des webhooks de versement Bankily / Masrvi',
            'Production de vidéos 4K avant/après démontrant la réalité du dispositif',
            'Accréditation d\'une première promotion de 5 validateurs assermentés',
          ],
          milestone: '15 Dépôts Supprimés · 0 Défaut de Rémunération',
        },
        {
          phase: 'Phase 02',
          timeline: 'Semaines 3 – 4',
          title: 'Liquidité & Crédibilité Locale',
          budget: 'Croissance Organique & Bouche-à-Oreille',
          focus: 'Fidélisation de la main-d\'œuvre par la garantie du paiement immédiat',
          points: [
            'La garantie d\'un salaire le jour même suscite une adhésion immédiate des ouvriers',
            'L\'offre ouvrière suit la liquidité : intégration de plus de 50 nettoyeurs formés',
            'Accords de transport avec des propriétaires de camionnettes de quartier',
            'Validation des registres de passage à la décharge municipale du CET',
          ],
          milestone: 'Missions réclamées en <15 min · 100% Ouvriers Réembauchés',
        },
        {
          phase: 'Phase 03',
          timeline: 'Mois 2+',
          title: 'Financement Participatif Mondial & Parrainage RSE',
          budget: '50 000 $+ de Liquidité sous Séquestre',
          focus: 'Plateformes Islamiques & Mécénat d\'Entreprises Mauritaniennes',
          points: [
            'Campagnes mondiales sur les plateformes de dons islamiques (LaunchGood, etc.) avec les preuves de la Phase 1',
            'Partenariats avec les opérateurs télécoms (Mauritel, Chinguitel, Mattel) et banques locales pour parrainer le nettoyage de leurs abords',
            'Fourniture de reçus d\'impact certifiés et d\'épingles de marque sur la carte',
            'Collaboration étroite avec la Région de Nouakchott pour intégration institutionnelle',
          ],
          milestone: 'Plus de 1 000 Blocs Assainis · Véritable Brigade Urbaine',
        },
      ],
    },
    faq: {
      tagline: 'Foire Aux Questions',
      title: 'Questions Fréquemment Posées',
      desc: 'Tout comprendre sur le modèle de primes de Nouakchott, la conformité avec la Zakat/Sadaqah, les versements mobiles et les garanties de sécurité.',
      searchPlaceholder: 'Rechercher (ex. Bankily, Zakat, fraude, décharge, CET)...',
      clear: 'Effacer',
      notFound: 'Aucune réponse trouvée. Essayez un autre mot-clé.',
      contactTitle: 'Une demande de partenariat institutionnel ou de recherche ?',
      contactDesc: 'Nous échangeons avec les autorités municipales de Nouakchott, les ONG humanitaires internationales et les chercheurs en économie circulaire.',
      contactAction: 'Contacter la Direction du Projet →',
      cats: {
        all: 'Toutes les Questions',
        donors: 'Donateurs & Sadaqah',
        workers: 'Travailleurs & Mobile Money',
        security: 'Sécurité & Anti-Fraude',
        mauritania: 'Contexte Nouakchott',
      },
      items: [
        {
          id: 'faq-1',
          category: 'donors',
          question: 'En quoi le financement d\'un nettoyage constitue-t-il une aumône islamique (Sadaqah / Zakat) ?',
          answer: 'Dans la tradition islamique, écarter les nuisances et déchets de la voie publique est explicitement une œuvre de bienfaisance ("Écarter une nuisance du chemin est une aumône"). De plus, 51% à 71% des fonds vont directement et immédiatement à des travailleurs précaires vérifiés vivant sous le seuil de pauvreté, garantissant le principe de prise de possession directe (Tamleek) propre à la Zakat sans ponction administrative.',
        },
        {
          id: 'faq-2',
          category: 'donors',
          question: 'Qu\'est-ce que la "Chaîne de Preuves Photographiques" du Reçu d\'Impact ?',
          answer: 'Chaque prime exige 4 photographies infalsifiables avant tout déblocage : 1) La photo initiale horodatée et géolocalisée par le validateur, 2) La photo des sacs remplis sur le site, 3) La photo de livraison à l\'intérieur de la décharge du CET de Tevragh Zeina, et 4) La photo finale attestant de la rue propre. Le donateur reçoit ces preuves avec le hash de virement mobile.',
        },
        {
          id: 'faq-3',
          category: 'workers',
          question: 'Comment les éboueurs et chauffeurs sont-ils payés sans compte bancaire classique ?',
          answer: 'La Mauritanie bénéficie d\'une adoption massive des services de paiement mobile gérés par les banques nationales, notamment Bankily (BPM) et Masrvi (BMCI). Les travailleurs enregistrent simplement leur numéro de mobile. Dès que le QR code final est validé, les fonds tombent immédiatement sur leur portefeuille électronique sans frais d\'ouverture de compte.',
        },
        {
          id: 'faq-4',
          category: 'security',
          question: 'Qu\'est-ce qui empêche un "travailleur fantôme" de s\'inscrire et de partir ?',
          answer: 'Notre suivi exige la présence continue du smartphone dans le périmètre de 30 mètres. Surtout, la rétribution est conditionnée par le scan physique du QR code présenté sur le lieu par le validateur en fin de chantier. Quitter le site avant l\'heure entraîne la perte de sa part, reversée automatiquement aux ouvriers restants.',
        },
        {
          id: 'faq-5',
          category: 'security',
          question: 'Comment empêcher un chauffeur de jeter les déchets dans le quartier voisin ?',
          answer: 'Le transporteur n\'est pas rémunéré au trajet mais à l\'arrivée effective à la décharge municipale. Le bouton de confirmation dans l\'application reste verrouillé tant que le GPS ne correspond pas au polygone du CET de Tevragh Zeina. Une photo de la benne vidée sur place est exigée.',
        },
        {
          id: 'faq-6',
          category: 'security',
          question: 'Comment évite-t-on la complicité ou les faux rapports d\'un validateur ?',
          answer: 'Les validateurs sont soumis à un filtrage strict (pièce d\'identité NNI, entretien, contrat juridique, stage de 10 chantiers). Un algorithme attribue les vérifications au hasard, empêchant les ententes préalables. Enfin, les photos sont publiques ; tout signalement entraîne le gel de la caution du validateur.',
        },
        {
          id: 'faq-7',
          category: 'mauritania',
          question: 'Que se passe-t-il lors des coupures de réseau téléphonique en périphérie ?',
          answer: 'Une période de grâce de 15 minutes est prévue en local. L\'appareil mémorise les données de présence de manière chiffrée. Si le signal revient ou si le QR est scanné dans ces 15 minutes, l\'ouvrier touche 100% de son salaire sans pénalité.',
        },
        {
          id: 'faq-8',
          category: 'mauritania',
          question: 'Pourquoi démarrer à Nouakchott et quelle est la relation avec la commune ?',
          answer: 'Nouakchott connaît une croissance très rapide et les vents désertiques y disséminent les plastiques légers. Les services municipaux assurent les grands axes mais peinent dans les ruelles enclavées. Notre plateforme agit en brigade citoyenne rapide qui alimente la filière municipale jusqu\'au CET.',
        },
      ],
    },
    prospectus: {
      officialBadge: 'PROSPECTUS OFFICIEL DU PROJET',
      title: 'Plateforme de Primes de Salubrité de Nouakchott',
      printBtn: 'Imprimer / Exporter PDF',
      pageLabel: 'Page',
      prevBtn: '← Page Précédente',
      nextBtn: 'Page Suivante →',
    },
    footer: {
      desc: 'Une place de marché décentralisée transformant l\'assainissement urbain en opportunité économique et en canal transparent pour la Sadaqah et la Zakat.',
      location: 'Nouakchott, Mauritanie · Afrique de l\'Ouest',
      archTitle: 'L\'Architecture',
      trustTitle: 'Sécurité & Confiance',
      docTitle: 'Documentation',
      prospectusLink: 'Lire le Prospectus Officiel →',
      contactInquiries: 'Pour partenariats de recherche, conventions municipales ou mécénat RSE :',
      rights: 'Plateforme de Primes de Salubrité de Nouakchott. Initiative civique pour la dignité urbaine.',
      integrations: 'Connecté aux passerelles Bankily & Masrvi · Certifié Décharge CET Tevragh Zeina',
    },
  },

  ar: {
    nav: {
      vision: 'الرؤية',
      howItWorks: 'آلية العمل',
      simulator: 'تجربة التطبيق',
      security: 'الأمان والرقابة',
      evidence: 'سند الأثر',
      faq: 'الأسئلة الشائعة',
      prospectusBtn: 'ملف المشروع',
      demoBtn: 'جرّب المحاكي',
      civicSubtitle: 'بروتوكول الاقتصاد التشاركي للخدمة المدنية',
    },
    hero: {
      kickerLoc: 'نواكشوط، موريتانيا',
      kickerProtocol: 'حساب ضمان ذكي لخدمات النظافة الحضرية',
      kickerMobile: 'دفع فوري عبر بنكيلي ومصرفي',
      titleLine1: 'نظافة لعاصمتنا.',
      titleLine2: 'وكرامة لشبابنا.',
      desc: 'سوق لامركزي يحول تنظيف الشوارع إلى فرصة عمل مربحة للمواطنين وقناة مباشرة وفائقة الشفافية لأموال الزكاة والصدقات العالمية. يربط النظام بين الحساب الذكي المشفر والتتبع الجغرافي الدقيق ودفع الأجور فوريًا عبر محافظ "بنكيلي" و"مصرفي".',
      ctaDemo: 'جرّب المحاكي التفاعلي',
      ctaCalculator: 'احسب توزيع المكافأة',
      ctaProspectus: 'قراءة الوثيقة الرسمية كاملة ←',
      statLabor: '51% – 71%',
      statLaborLabel: 'حصة أجور العمال المباشرة',
      statPayout: 'في نفس اليوم',
      statPayoutLabel: 'عبر بنكيلي ومصرفي فوريًا',
      statEvidence: 'شفافية 100%',
      statEvidenceLabel: 'سلسلة أدلة مصورة مع إحداثيات',
      statTiers: '4 مستويات',
      statTiersLabel: 'نموذج الفرز والأمان المتدرج',
    },
    pillars: {
      tagline: 'المواءمة الاستراتيجية',
      title: 'حل مبتكر يعالج أزمات حضرية واقتصادية متعددة معاً',
      desc: 'تواجه نواكشوط ضغطاً بيئياً ناتجاً عن التوسع العمراني السريع واختلاط الرمال الصحراوية بالنفايات البلاستيكية. من خلال رصد مكافآت مالية فورية على المكبات العشوائية، نربط أموال الخير العالمية بسواعد العمال المحليين.',
      p1Tag: 'الركيزة 01',
      p1Title: 'بنية تحتية مدنية ذاتية',
      p1Desc: 'بدل الانتظار الطويل لمرور شاحنات البلدية، يصبح المواطنون قوة استجابة سريعة لحماية مدينتهم. وضع المكافآت على تجمعات القمامة يحول الأزقة المتروكة إلى فضاءات نظيفة وآمنة للجميع.',
      p1Footer: 'استجابة سريعة لامركزية · تتبع جغرافي 100%',
      p2Tag: 'الركيزة 02',
      p2Title: 'تمكين اقتصادي وكرامة يومية',
      p2Desc: 'خلق فرص عمل يومية ميسرة للشباب والعمال الذين لا يمتلكون حسابات بنكية تقليدية. الربط المباشر مع تطبيقي "بنكيلي" و"مصرفي" يضمن استلام الأجر نقداً في نفس اللحظة فور إتمام المهمة.',
      p2Footer: 'ربط مباشر بمحافظ بنكيلي ومصرفي · بلا أي وسيط',
      p3Tag: 'الركيزة 03',
      p3Title: 'صدقة وزكاة عصرية وشفافة',
      p3Desc: 'تفتقر الصدقات التقليدية عادةً إلى الشفافية وتستنزفها تكاليف الإدارة. يُصدر بروتوكولنا "إيصال أثر" موثقاً بالصور وإحداثيات الموقع وأسماء المستفيدين، محققاً مبدأ التمليك المباشر للفقراء بلا هدر.',
      p3Footer: 'تحقيق التمليك الشرعي · بلا اقتطاعات إدارية',
      calloutTitle: 'لماذا نواكشوط بالذات؟',
      calloutDesc: 'تساهم الرياح الصحراوية والساحلية في نشر الأكياس البلاستيكية في الأحياء الرملية غير المعبدة. ومن خلال الجمع بين المحافظ الإلكترونية والتحديد الجغرافي، نحول هذا الخطر البيئي إلى مصدر دخل كريم ومستدام.',
      calloutLink: 'استكشف مراحل العمل الخمس ←',
    },
    workflow: {
      tagline: 'بروتوكول التنفيذ الميداني',
      title: 'دورة العمل في خمس مراحل تشغيلية',
      desc: 'من رصد المكب العشوائي وحتى نظافة الشارع وصرف الأجر عبر الهاتف: هكذا يعمل النظام الميداني الموثق زمكانياً بدقة متناهية.',
      stageLabel: 'تنفيذ المرحلة',
      securityTitle: 'الضمانات الأمنية ومكافحة الاحتيال',
      primaryActor: 'المسؤول المباشر',
      nextStep: 'المرحلة التالية',
      systemLog: 'سجل النظام اللحظي',
      steps: [
        {
          step: '01',
          title: 'الرصد وقفل الضمان',
          actor: 'المموّل أو المتبرع',
          summary: 'تحديد الموقع وحجز المكافأة في عقد الضمان الذكي.',
          details: 'تُرصد المكافأة على منطقة محددة جغرافياً (سواء عبر مدقق ميداني أو بطلب من تاجر محلي). تُحجز الأموال في الحساب المشفر (عبر البطاقة أو بنكيلي أو العملات الرقمية)، وتظهر المهمة فوراً على خارطة نواكشوط الحية.',
          securityLock: 'الأموال محتجزة مشفرة في الضمان؛ يستحيل صرفها دون استكمال سلسلة التدقيق بالكامل.',
          systemReq: 'تسوية الدفع مؤكدة عبر البوابة (بلا عوائق)',
        },
        {
          step: '02',
          title: 'الجمع والتعبئة الميدانية',
          actor: 'عمال النظافة',
          summary: 'دخول النطاق الجغرافي وتعبئة النفايات في أكياس محكمة.',
          details: 'يقبل العمال المعتمدون المهمة ويتوجهون إلى الموقع المحدد داخل دائرة 30 متراً. يسجل التطبيق مدة بقائهم في الموقع، وتُجمع النفايات في أكياس متينة وتوضع عند نقطة الشحن المحددة على الرصيف.',
          securityLock: 'يجب أن يظل نظام الملاحة داخل نطاق الموقع؛ مغادرة الموقع مبكراً تلغي استحقاق المكافأة.',
          systemReq: 'بقاء متواصل ≥ 30 دقيقة + ربط بمعرف الجهاز IMEI',
        },
        {
          step: '03',
          title: 'النقل إلى مكب تفريغ زينة',
          actor: 'سائق الشاحنة',
          summary: 'شحن الأكياس ونقلها مباشرة إلى المكب البلدي الرسمي.',
          details: 'يصل إشعار لسائق شاحنة مرخص (مع بطاقة رمادية صالحة). يلتقط صورة للشاحنة المحملة في الموقع، وينقل النفايات إلى مركز الطمر الفني (CET) بتفرغ زينة، ويلتقط صورة للشاحنة وهي فارغة داخل المكب.',
          securityLock: 'زر تأكيد التسليم يظل مقفلاً برمجياً حتى تتطابق إحداثيات الهاتف مع موقع مكب تفرغ زينة.',
          systemReq: 'مطابقة إحداثيات مكب CET بتفرغ زينة + صورة الصندوق فارغاً',
        },
        {
          step: '04',
          title: 'المعاينة والتدقيق الميداني',
          actor: 'المدقق المعتمد',
          summary: 'فحص الشارع والتأكد من خلوه التام من القمامة.',
          details: 'يزور مدقق رسمي معتمد الموقع ميدانياً للتأكد من نظافته الشاملة، ومطابقة عدد الأكياس، ومقارنة الموقع بصور ما قبل التنظيف.',
          securityLock: 'التوزيع العشوائي للمدققين يمنع التواطؤ مع المعارف أو رفع تقارير كاذبة.',
          systemReq: 'معاينة ميدانية للنظافة التامة + توثيق مصور للموقع',
        },
        {
          step: '05',
          title: 'الصرف الفوري للأجور',
          actor: 'العمال والسائقون',
          summary: 'مسح رمز الاستجابة السريعة (QR) لتحويل الأجور للمحافظ.',
          details: 'ينشئ المدقق رمز QR ديناميكياً مؤقتاً على شاشته. يقوم العمال والسائقون المتواجدون بمسحه عبر هواتفهم، فيقوم العقد الذكي بإطلاق تحويلات بنكيلي ومصرفي فوراً إلى حساباتهم.',
          securityLock: 'انعدام التعامل بالنقد الورقي تماماً؛ لا وساطة ولا اقتطاع؛ وتوثيق كامل في سجل المعاملات.',
          systemReq: 'مسح فوري لرمز QR · إيداع مالي فوري في المحفظة',
        },
      ],
    },
    demo: {
      tagline: 'محاكي تفاعلي حي',
      title: 'عِش تجربة المنظومة بالكامل',
      desc: 'أربعة أدوار متكاملة تعمل بتناغم تام عبر الضمان الذكي والدفع بالهاتف المحمول. اختر أي دور لاختبار واجهة التطبيق الميدانية.',
      simulatorActive: 'وضع المحاكي التفاعلي مفعّل',
      allActionsLive: 'جميع الأزرار تفاعلية وقابلة للنقر',
      status4G: '4G · شبكة موريتانيا',
      roles: [
        {
          id: 'poster',
          name: '1. المموّل / المتبرع',
          tagline: 'صدقات دولية وتجار محليون',
          desc: 'تصفح "منطقة التبرعات" لتمويل تنظيف المكبات المرصودة حول نواكشوط عبر البطاقة أو العملات الرقمية، أو اطلب تنظيفاً خاصاً واستلم إيصال الأثر الموثق.',
        },
        {
          id: 'cleaner',
          name: '2. عامل النظافة',
          tagline: 'سواعد الشباب وعمال اليومية',
          desc: 'ابحث عن الفرص القريبة على الخريطة، وحافظ على تواجدك داخل النطاق، وعبئ الأكياس، وامسح رمز QR في النهاية لتستلم أجرك في ثوانٍ عبر بنكيلي.',
        },
        {
          id: 'driver',
          name: '3. سائق الشاحنة',
          tagline: 'لوجستيات النقل لمكب النفايات',
          desc: 'استلم طلبات النقل، وحمّل الأكياس، وتوجه إلى مركز الطمر الفني (CET) بتفرغ زينة. يضمن التحقق المزدوج بالأقمار الصناعية صرف أجرتك بأمان.',
        },
        {
          id: 'validator',
          name: '4. المدقق الميداني',
          tagline: 'مفتش رسمي عالي الموثوقية',
          desc: 'ارصد المكبات العشوائية لمنطقة التبرعات، وعاين نظافة المواقع المكتملة، وأصدر رمز الاستجابة السريعة لصرف الأجور. عمولة تصل إلى 20%.',
        },
      ],
      poster: {
        title: 'منطقة التبرعات',
        subtitle: 'مشاريع النظافة العامة في نواكشوط',
        badge: 'صدقة جارية',
        lotTitle: 'زقاق خلفي بسوق مقاطعة القصر',
        scoutedBy: 'رصدته المدققة فاطمة ت. (رقم 04)',
        fundedTag: 'مكتمل التمويل',
        leftTag: 'المتبقي',
        fundAction: 'تمويل المبلغ المتبقي',
        fundedFull: '✓ تم التمويل بالكامل',
        receiptNotice: 'إيصال الأثر جاهز للمعاينة',
        receiptDesc: 'تم إنجاز شارع 42 بتفرغ زينة',
        paymentMethods: 'بنكيلي · مصرفي · بطاقات مصرفية · عملات رقمية',
      },
      cleaner: {
        title: 'المهمة الجارية',
        zoneTag: 'نطاق القصر-081',
        poolTag: 'حصة أجور العمال',
        inGeofence: 'متواجد داخل نطاق 30 متراً',
        outGeofence: 'تنبيه: أنت خارج نطاق العمل!',
        trackingActive: 'التتبع الملاحي نشط',
        graceActive: 'فترة السماح: 14 دقيقة متبقية',
        toggleGps: 'تبديل إشارة الموقع',
        timeInZone: 'الوقت المستغرق في الموقع',
        teamActive: 'فريق العمل الميداني',
        stagedBags: 'الأكياس المعبأة',
        scanQrBtn: 'مسح رمز QR النهائي للمدقق',
        paidAlert: 'تم إيداع الأجر عبر بنكيلي بنجاح في حسابك!',
        securityNote: 'الجهاز مقيد برقم IMEI · حساب بنكيلي: 46••••89 222+',
      },
      driver: {
        title: 'لوجستيات النقل والشحن',
        truckInfo: 'الشاحنة: إيسوزو 3.5 طن (4928-AA)',
        dualTitle: 'نظام التحقق المزدوج الإلزامي',
        cp1Title: '1. شحن الأكياس من موقع العمل',
        cp1Desc: 'تم توثيق صورة الشاحنة محملة · مقاطعة القصر',
        cp2Title: '2. المكب البلدي الرسمي (CET)',
        cp2Desc: 'داخل النطاق الجغرافي لمكب تفرغ زينة',
        destination: 'الوجهة: مكب CET بتفرغ زينة',
        haulLoad: 'حمولتان كاملتان للشاحنة',
        btnCapture: 'محاكاة تصوير الشاحنة فارغة بالمكب',
        deliveredDone: '✓ تم التحقق من التفريغ في المكب بنجاح!',
        deliveredNote: 'تم تحويل أجرة النقل لحساب مصرفي.',
      },
      validator: {
        title: 'بوابة المدقق الميداني',
        clearance: 'اعتماد رسمي مستوى 2 · عمولة رصد 20%',
        scoutBtn: 'رصد مكب جديد',
        verifyBtn: 'معاينة الموقع',
        qrBoxTitle: 'رمز QR اللحظي لصرف الأجور',
        regeneratesIn: 'يتجدد تلقائياً خلال:',
        commissionNote: 'العمولة: 20% على المواقع المرصودة والمعتمدة',
      },
    },
    calculator: {
      tagline: 'عدالة حسابية دقيقة',
      title: 'الضمان الذكي وتوزيع الأجور الديناميكي',
      desc: 'لمنع التزاحم وضمان حصول كل عامل على أجر مجزٍ وكريم، يحسب العقد الذكي المبالغ تلقائياً بناءً على الحضور الميداني الفعلي والحمولات المنقولة. يضمن النظام رياضياً حصول العمال على نصيب الأسد (51% إلى 71%).',
      presetsLabel: 'نماذج جاهزة للمهام:',
      presetSmall: 'مستوى 1: زاوية شارع (15$)',
      presetMedium: 'مستوى 2: زقاق سكني (45$)',
      presetLarge: 'مستوى 3: ساحة فارغة (100$)',
      presetMega: 'منطقة تجارية واسعة (250$)',
      configTitle: 'تخصيص بيانات المهمة',
      bountyPoolLabel: 'إجمالي مكافأة الموقع',
      scoutedLabel: 'هل قام المدقق برصد الموقع بنفسه؟',
      scoutedTrue: 'عمولة 20% (رصد الموقع ونشره وعاينه)',
      scoutedFalse: 'عمولة 10% (معاينة فقط لمهمة خاصة)',
      cleanersLabel: 'عدد عمال النظافة داخل الموقع',
      cleanersHelp: 'تُقسم الحصة بالتساوي بين العمال الذين التزموا بالحضور ومسحوا الرمز النهائي.',
      truckLoadsLabel: 'عدد حمولات الشاحنة المطلوبة',
      truckLoadsHelp: 'يحصل السائق على 15% أساسية + 5% لكل حمولة إضافية لمكب النفايات (بحد أقصى 25%).',
      splitTitle: 'توزيع مبالغ الضمان الذكي',
      splitBadge: 'توزيع كامل بنسبة 100% بلا هدر',
      cleanersPool: 'مجموع أجور عمال النظافة',
      cleanersSplitHelp: 'تُقسم بالتساوي على العمال الميدانيين',
      eachWorker: 'لكل عامل',
      driverPool: 'مجموع أجر النقل والشاحنة',
      driverHelp: 'يشمل تكاليف النقل لمكب تفرغ زينة الرسمي',
      validatorPool: 'أتعاب المدقق الميداني',
      validatorHelpTrue: 'رصد الموقع وصوره وعاينه ميدانياً',
      validatorHelpFalse: 'معاينة ميدانية وتأكيد فقط',
      platformFee: 'تشغيل المنصة والبنية التحتية (4%)',
      platformHelp: 'تكاليف خرائط جوجل والرسائل وبوابات بنكيلي',
      footerCashless: 'صرف إلكتروني آلي: بلا أي تداول ورقي في الميدان',
      footerSameDay: 'إيداع فوري في نفس اللحظة عبر بنكيلي ومصرفي',
    },
    evidence: {
      tagline: 'شفافية الصدقة المطلقة',
      title: 'إيصال الأثر الرقمي المشفر',
      desc: 'عندما يموّل متبرع حملة نظافة من أي مكان في العالم، لا يتلقى وعوداً غامضة؛ بل يستلم سلسلة أدلة مصورة غير قابلة للتعديل تثبت الشارع المنظف والمبالغ الدقيقة التي استلمها كل عامل محلي حتى آخر أوقية.',
      receiptBadge: 'إيصال أثر موثق ورسمي',
      disbursedLabel: 'إجمالي المبلغ المصروف من الضمان',
      zeroWaste: 'صفر هدر إداري أو وساطة',
      chainTitle: 'سلسلة الأدلة المصورة (غير قابلة للتلاعب)',
      clickToInspect: 'اضغط على أي مرحلة لمعاينة تفاصيلها',
      auditLog: 'سجل تدقيق المرحلة',
      ledgerTitle: 'سجل الصرف المباشر للعمال المستفيدين',
      copyHash: 'نسخ البصمة المشفرة',
      copied: 'تم النسخ!',
    },
    security: {
      tagline: 'بروتوكول الأمان الميداني الصارم',
      title: 'هندسة الحماية ومكافحة الاحتيال',
      desc: 'في الاقتصاد القائم على المكافآت المالية، قد يحاول البعض استغلال الثغرات. قمنا بتأمين المعاملات عبر التوثيق الزمكاني والتشفير لضمان عدم ضياع أي أوقية.',
      items: [
        {
          title: 'منع "العمال الوهميين" (القفل الزمكاني)',
          badge: 'قفل زمني ومكاني',
          threatTitle: 'سيناريو الاحتيال المحتمل:',
          threat: 'يقوم شخص بقبول المهمة على هاتفه، ثم يغادر الموقع معتمداً على نيل حصة من الأجر آلياً.',
          solution: 'يجب على العامل البقاء داخل النطاق الميداني البالغ 30 متراً عبر إشارة GPS المستمرة. والأهم من ذلك: لا يُصرف الأجر إلا بحضوره الشخصي في نهاية العمل لمسح رمز QR الذي يظهره المدقق في الموقع. مغادرة المكان مبكراً تسقط حقه فوراً ويعاد توزيع نصيبه على من أتموا العمل.',
          techSpec: 'نطاق جغرافي ≤ 30م · إشارة حية · مسح رمز QR ميداني في الختام',
        },
        {
          title: 'منع "الرمي العشوائي" (التحقق المزدوج)',
          badge: 'نظام النقطتين الإلزامي',
          threatTitle: 'سيناريو الاحتيال المحتمل:',
          threat: 'يقوم سائق الشاحنة بتحميل الأكياس ثم تفريغها في حي مجاور لتوفير الوقود بدل الذهاب للمكب الرسمي.',
          solution: 'لا يحصل السائق على أجر للمسافة، بل يشترط الدفع وصوله الفعلي للمكب. يرفع السائق صورة للأكياس المحملة في الموقع، وصورة أخرى للشاحنة فارغة داخل النطاق الجغرافي لمركز الطمر الفني (CET) بتفرغ زينة. يظل زر استلام الأجر مقفلاً حتى تتطابق الإحداثيات تماماً.',
          techSpec: 'إحداثيات مكب CET بتفرغ زينة (18.1329° N, 15.9388° W) · قفل ملاحي صارم',
        },
        {
          title: 'منع تواطؤ المدققين الميدانيين',
          badge: 'التوزيع العشوائي الخفي',
          threatTitle: 'سيناريو الاحتيال المحتمل:',
          threat: 'يتفق مدقق مع أصدقائه لتلفيق صور نظافة وهمية وتقاسم مكافأة الضمان الذكي.',
          solution: 'لا يستطيع المدقق اختيار مهامه؛ بل يوزع النظام مهام التدقيق عشوائياً. بالإضافة إلى ذلك، تُعرض جميع الصور علناً أمام المتبرعين والمراجعين. وفي حال ثبوت أي تلاعب، يُجمد حساب المدقق وضمانه المالي فوراً مع خضوعه للمساءلة القانونية.',
          techSpec: 'توزيع مهام عشوائي · توثيق برقم الهوية الوطنية (NNI) · حجز تأمين مالي',
        },
        {
          title: 'مهلة الـ 15 دقيقة لانقطاع الشبكة',
          badge: 'مراعاة شبكات الاتصال المحلية',
          threatTitle: 'سيناريو الانقطاع التقني:',
          threat: 'انقطاع إشارة الإنترنت الخلوي (الشائع في بعض أطراف نواكشوط) قد يتسبب في حرمان عامل مجد من حقه دون ذنب.',
          solution: 'عند انقطاع التغطية، لا يُقصى العامل فوراً؛ بل تبدأ مهلة أمان محلية لمدة 15 دقيقة يحفظ خلالها الهاتف بيانات التواجد مشفرة. إذا استعادت الشبكة اتصالها أو تم مسح الرمز خلال هذه النافذة، تُصرف مستحقات العامل كاملة دون أي اقتطاع.',
          techSpec: 'تشفير زمني محلي على الجهاز · مسح QR في وضع الذاكرة المؤقتة · صفر غرامات تقنية',
        },
      ],
    },
    vetting: {
      tagline: 'بنية الثقة وتسجيل المشتركين',
      title: 'نموذج الفرز والتدقيق متعدد المستويات',
      desc: 'الثقة أساس نجاحنا. تعتمد المنصة على نموذج تدقيق تصاعدي: ترتفع شروط التحقق بمقدار الصلاحية المالية التي يتمتع بها كل طرف.',
      coreResp: 'المسؤولية الأساسية:',
      locksTitle: 'ضوابط التحقق والأمان:',
      clearanceLabel: 'الصلاحية المالية:',
      tiers: [
        {
          role: 'المموّل أو المتبرع',
          target: 'المتبرعون الدوليون، جاليات المهجر، التجار، الهيئات الخيرية',
          frictionLevel: 'بلا تعقيد (فوري)',
          responsibility: 'تمويل مكافأة تنظيف المكبات أو طلب تنظيف محدد لحي أو واجهة تجارية.',
          requirements: [
            'توثيق عبر البريد الإلكتروني ورمز OTP للهاتف',
            'فحص بوابات الدفع القياسية لمكافحة غسيل الأموال (Stripe / Crypto)',
            'إجراءات فورية لتسهيل التبرعات الصغيرة (من 5$ إلى 500$)',
          ],
          financialAccess: 'جهة إيداع فقط (لا يمتلك صلاحية سحب أموال)',
        },
        {
          role: 'عامل النظافة',
          target: 'الشباب المحلي، عمال اليومية، المتطوعون المجتمعيون',
          frictionLevel: 'إجراءات ميسرة',
          responsibility: 'الجهد البدني في جمع النفايات وتعبئتها ووضعها عند نقطة الشحن المحددة.',
          requirements: [
            'رقم هاتف مربوط مباشرة بحساب "بنكيلي" أو "مصرفي"',
            'الاستفادة من الفحص المصرفي السابق المعتمد لدى البنوك الوطنية',
            'صورة شخصية (سيلفي) حية لمنع انتحال الشخصية عند التسجيل',
            'ربط الحساب بمعرف الجهاز (IMEI) لمنع إنشاء حسابات وهمية متعددة',
          ],
          financialAccess: 'مستلم مباشر للأجر (51% إلى 71% من المكافأة)',
        },
        {
          role: 'سائق الشاحنة',
          target: 'أصحاب الشاحنات الخفيفة وسيارات النقل (تويوتا هايلوكس، إيسوزو)',
          frictionLevel: 'إجراءات متوسطة',
          responsibility: 'شحن الأكياس ونقلها مباشرة إلى مركز الطمر الفني بتفرغ زينة.',
          requirements: [
            'رخصة قيادة موريتانية سارية المفعول (صنف B أو C)',
            'البطاقة الرمادية للمركبة وتأمينها القانوني',
            'صور واضحة لصندوق الشاحنة وسعته التحميلية',
            'حساب بنكيلي أو مصرفي نشط لاستلام أجور النقل',
          ],
          financialAccess: 'مستلم مباشر لأجرة النقل (15% إلى 25% من المكافأة)',
        },
        {
          role: 'المدقق الميداني',
          target: 'مفتشو النظافة المعتمدون، وجهاء الأحياء، نشطاء المجتمع المدني',
          frictionLevel: 'إجراءات صارمة',
          responsibility: 'رصد المكبات، والتأكد من إتمام النظافة، وإصدار رمز QR لصرف المكافأة.',
          requirements: [
            'الرقم الوطني للتعريف (NNI) والتحقق من السجل المدني',
            'مقابلة شخصية أو مرئية تفصيلية قبل الاعتماد',
            'توقيع عقد قانوني ملزم مع كفالة مسؤولية',
            'فترة تدريب ومرافقة إلزامية لمدة 10 مهام برفقة مشرف خبير',
          ],
          financialAccess: 'صلاحية الإذن بصرف الضمان + عمولة أتعاب 10% إلى 20%',
        },
      ],
    },
    roadmap: {
      tagline: 'خطة التنفيذ والنمو',
      title: 'استراتيجية الإطلاق والتوسع الميداني',
      desc: 'يحتاج أي سوق تشاركي إلى سيولة وانطلاقة واثقة لترسيخ حضوره. نعتمد نهج "البذر والإثبات" للتأكد من نجاح التجربة محلياً قبل التوسع العالمي.',
      kpiLabel: 'مؤشر النجاح الأساسي:',
      phases: [
        {
          phase: 'المرحلة 01',
          timeline: 'الأسبوعان 1 و 2',
          title: 'المشروع التجريبي المصغر',
          budget: 'تمويل ذاتي تأسيسي بقيمة 300$',
          focus: 'التحقق من دقة التتبع الجغرافي وتوثيق التجارب بالفيديو عالي الدقة',
          points: [
            'إطلاق 15 إلى 20 مكافأة صغيرة في منطقتي تفرغ زينة والقصر',
            'اختبار شامل للتحقق الملاحي وتكامل الإيداع التلقائي عبر بنكيلي ومصرفي',
            'توثيق مرئي عالي الجودة (4K) لعمليات التنظيف لتقديمه للمتبرعين حول العالم',
            'اعتماد وتدريب الدفعة الأولى من المدققين (5 مدققين بعقود قانونية)',
          ],
          milestone: 'تنظيف 15 موقعاً ملوثاً بالكامل · صفر أعطال في صرف الأجور',
        },
        {
          phase: 'المرحلة 02',
          timeline: 'الأسبوعان 3 و 4',
          title: 'بناء الثقة والسيولة الميدانية',
          budget: 'توسع عضوي يعتمد على السمعة الميدانية',
          focus: 'جذب العمال وترسيخ انتمائهم بفضل الدفع الفوري المضمون',
          points: [
            'ضمان استلام الأجر في نفس اليوم يولد إقبالاً واسعاً وسريعاً بين الشباب',
            'وفرة العمالة تتبع توفر السيولة: تسجيل أكثر من 50 عاملاً معتمداً في الأحياء',
            'توقيع اتفاقيات شحن مخصصة مع سائقي شاحنات الأحياء المعتمدين',
            'توثيق سجلات تسليم النفايات لدى بوابة مكب تفرغ زينة الرسمي',
          ],
          milestone: 'قبول المهام في أقل من 15 دقيقة · بقاء 100% من العمال المسجلين',
        },
        {
          phase: 'المرحلة 03',
          timeline: 'الشهر الثاني فصاعداً',
          title: 'التوسع العالمي والرعاية المؤسسية',
          budget: 'أكثر من 50,000$ سيولة ضمان متجددة',
          focus: 'منصات التمويل الإسلامي والمسؤولية المجتمعية للشركات الوطنية',
          points: [
            'إطلاق حملات على منصات التمويل الإسلامي العالمية (مثل LaunchGood) استناداً إلى نتائج المرحلة الأولى المثبتة',
            'عقد شراكات مع شركات الاتصالات الموريتانية (موريتل، شنقيتل، ماتل) والبنوك المحلية لرعاية تنظيف محيط مقراتها وفروعها',
            'منح الشركات الراعية إيصالات أثر رسمية وشعارات معتمدة على خريطة النظافة الحية',
            'التنسيق مع جهة نواكشوط والبلديات لدمج البروتوكول ضمن الخطة الحضرية للعاصمة',
          ],
          milestone: 'تنظيف أكثر من 1,000 شارع ومربع سكني · أسطول نظافة شعبي متكامل',
        },
      ],
    },
    faq: {
      tagline: 'مركز المعرفة والتوضيحات',
      title: 'الأسئلة الأكثر تكراراً',
      desc: 'كل ما تود معرفته حول آلية مكافآت تنظيف نواكشوط، ومطابقتها لأحكام الزكاة والصدقة، وسرعة الصرف عبر الهاتف، والضمانات الأمنية.',
      searchPlaceholder: 'ابحث عن إجابة (مثل: بنكيلي، الزكاة، مكب النفايات، الاحتيال)...',
      clear: 'مسح',
      notFound: 'لم نتمكن من العثور على سؤال يطابق بحثك. جرّب كلمة أخرى.',
      contactTitle: 'هل لديك استفسار بحثي أو شراكة مؤسسية؟',
      contactDesc: 'نتعاون مع السلطات البلدية في نواكشوط والمنظمات الإنسانية والباحثين الاقتصاديين في مجالات الاقتصاد التشاركي والتنمية الحضرية.',
      contactAction: 'تواصل مباشرة مع إدارة المشروع ←',
      cats: {
        all: 'جميع الأسئلة',
        donors: 'المتبرعون والصدقة',
        workers: 'العمال والدفع بالهاتف',
        security: 'الأمان ومكافحة التلاعب',
        mauritania: 'خصوصية نواكشوط',
      },
      items: [
        {
          id: 'faq-1',
          category: 'donors',
          question: 'كيف يُعد تمويل النظافة صدقة شرعية مقبولة ومطابقة لمصارف الزكاة؟',
          answer: 'في هدي نبينا صلى الله عليه وسلم، إماطة الأذى عن الطريق من شعب الإيمان وصدقة صريحة ("إماطة الأذى عن الطريق صدقة"). بالإضافة إلى ذلك، فإن المنصة تحول الغالبية الساحقة من الأموال (من 51% إلى 71%) مباشرة إلى عمال بسطاء وفقراء مسجلين يعيشون تحت خط الفقر عبر محافظهم في نفس اليوم، مما يحقق شرط التمليك الشرعي المباشر للزكاة دون أن تستنزفها مصاريف المنظمات الإدارية.',
        },
        {
          id: 'faq-2',
          category: 'donors',
          question: 'ما هي "سلسلة الأدلة المصورة" المرفقة بإيصال الأثر؟',
          answer: 'تتطلب كل مهمة 4 أدلة مصورة غير قابلة للتزوير قبل فك حجز الضمان: 1) صورة أولية للمكب التقطها المدقق ومربوطة بالإحداثيات، 2) صورة الأكياس المعبأة داخل الموقع، 3) صورة تفريغ الشاحنة داخل مكب تفرغ زينة الرسمي، 4) صورة نهائية للشارع وهو نظيف تماماً. يستلم المتبرع هذه السلسلة مرفقة برقم الحوالة المالية وبصمة التشفير.',
        },
        {
          id: 'faq-3',
          category: 'workers',
          question: 'كيف يستلم العمال والسائقون مستحقاتهم إذا لم يكونوا يملكون حسابات بنكية تقليدية؟',
          answer: 'تتميز موريتانيا بانتشار واسع وموثوق لخدمات الدفع عبر الهاتف المحمول من البنوك الوطنية، وأشهرها "بنكيلي" (البنك الشعبي الموريتاني) و"مصرفي" (البنك الموريتاني للتجارة الدولية). يقوم العامل بربط رقم هاتفه فقط، وبمجرد مسح رمز QR في ختام العمل، تُودع الأموال فوراً في محفظته دون الحاجة لأي حساب بنكي معقد.',
        },
        {
          id: 'faq-4',
          category: 'security',
          question: 'ما الذي يمنع "العامل الوهمي" من قبول المهمة والانصراف مع المطالبة بحصته؟',
          answer: 'يشترط النظام التواجد الجغرافي المستمر للهاتف داخل دائرة 30 متراً طيلة فترة العمل. والأهم من ذلك: تحرير المبلغ مشروط بمسح رمز الاستجابة السريعة (QR) الذي يظهره المدقق شخصياً في الموقع لحظة انتهاء العمل. مغادرة الموقع مبكراً تسقط حصة العامل تلقائياً وتمنح للعمال الذين أكملوا تنظيف المكان.',
        },
        {
          id: 'faq-5',
          category: 'security',
          question: 'كيف نضمن عدم رمي السائق للأكياس في حي مجاور توفيراً للوقود؟',
          answer: 'لا يُحاسب السائق على المسافة المقطوعة، بل على وصوله الفعلي للمكب المعتمد. يظل زر تأكيد الوصول مقفلاً في التطبيق حتى تتطابق إحداثيات GPS مع المحيط الجغرافي لمركز الطمر الفني (CET) بتفرغ زينة، ويلتزم السائق بالتقاط صورة لصندوق الشاحنة وهو فارغ تماماً هناك.',
        },
        {
          id: 'faq-6',
          category: 'security',
          question: 'كيف يُمنع تواطؤ المدقق أو تقديمه لتقارير وهمية لاقتسام المكافأة؟',
          answer: 'يخضع المدققون لتدقيق صارم (رقم وطني NNI، مقابلة شخصية، عقد قانوني ملزم، فترة تجربة لـ 10 مهام). كما يوزع النظام المهام عشوائياً بحيث لا يعرف المدقق المهمة مسبقاً، وتُنشر جميع الصور بشفافية تامة أمام المتبرعين والمجتمع، مع تجميد فوري للضمان المالي للمدقق عند أي بلاغ مشبوه.',
        },
        {
          id: 'faq-7',
          category: 'mauritania',
          question: 'ماذا يحدث إذا انقطعت شبكة الهاتف المحمول في أطراف العاصمة أثناء العمل؟',
          answer: 'صممنا ميزة "مهلة السماح لـ 15 دقيقة". إذا ضعفت شبكة 3G/4G، يبدأ عداد أمان تنازلي على هاتف العامل ويسجل بيانات التحرك محلياً بتشفير آمن. وإذا عادت التغطية أو تم مسح الرمز خلال هذه الدقائق، يحصل العامل على كامل أجره دون أي خصم.',
        },
        {
          id: 'faq-8',
          category: 'mauritania',
          question: 'لماذا البداية من نواكشوط وما هي العلاقة مع السلطات البلدية؟',
          answer: 'تعد نواكشوط من أسرع العواصم نمواً، وتتسبب الرياح الصحراوية في بعثرة الأكياس في الأحياء السكنية. وبينما تركز شاحنات البلدية على المحاور الكبرى، تشكل منصتنا قوة استجابة شعبية رديفة وسريعة تتولى تنظيف الأزقة الداخلية ونقل النفايات إلى المكب البلدي الرسمي مباشرة.',
        },
      ],
    },
    prospectus: {
      officialBadge: 'ملف المشروع الرسمي والوثيقة المرجعية',
      title: 'منصة مكافآت تنظيف نواكشوط',
      printBtn: 'طباعة / حفظ كملف PDF',
      pageLabel: 'الصفحة',
      prevBtn: '← الصفحة السابقة',
      nextBtn: 'الصفحة التالية ←',
    },
    footer: {
      desc: 'سوق لامركزي يحول تنظيف الشوارع إلى فرصة عمل مربحة للمواطنين وقناة موثوقة وفائقة الشفافية لأموال الزكاة والصدقات في نواكشوط، موريتانيا.',
      location: 'نواكشوط، موريتانيا · غرب إفريقيا',
      archTitle: 'هندسة المنظومة',
      trustTitle: 'الأمان والرقابة',
      docTitle: 'الوثائق والاتصال',
      prospectusLink: 'قراءة الوثيقة الرسمية للمشروع ←',
      contactInquiries: 'للاستفسارات البحثية أو الشراكات البلدية ورعاية المسؤولية المجتمعية:',
      rights: 'منصة مكافآت تنظيف نواكشوط. مبادرة تقنية مدنية لكرامة العمل ونظافة العاصمة.',
      integrations: 'ربط مباشر مع تطبيقي بنكيلي ومصرفي · معتمد لدى مركز الطمر الفني بتفرغ زينة',
    },
  },
};
