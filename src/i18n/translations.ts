import type { JobStatus } from '../types';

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
    bringToCityBtn: string;
    civicSubtitle: string;
    moreBtn: string;
    menuLabel: string;
    languageLabel: string;
    currencyLabel: string;
    toggleMenu: string;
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
      siteTag: string;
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
    scout: {
      title: string;
      subtitle: string;
      postsCapLabel: string;
      liveCameraLock: string;
      gpsClear: string;
      gpsDuplicate: string;
      toggleDup: string;
      tierLabel: string;
      tierSmall: string;
      tierMedium: string;
      tierLarge: string;
      pendingTracker: string;
      zeroUpfront: string;
      submitBtn: string;
      capReached: string;
      submittedMsg: string;
      exifLocked: string;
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
    minLabel: string;
    maxLabel: string;
    tierLabel: string;
    tierSmall: string;
    tierMedium: string;
    tierLarge: string;
    tierCaps: string;
    scoutShort: string;
    scoutedLabel: string;
    scoutedTrue: string;
    scoutedFalse: string;
    validatorCoordLabel: string;
    validatorCoordMin: string;
    validatorCoordMax: string;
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
    perDriver: string;
    validatorPool: string;
    validatorHelpActive: string;
    validatorHelpStandard: string;
    scoutPool: string;
    scoutHelpTrue: string;
    scoutHelpFalse: string;
    platformFee: string;
    platformHelp: string;
    reconTitle: string;
    reconPct: string;
    reconAmt: string;
    reconOk: string;
    reconRule: string;
    footerCashless: string;
    footerSameDay: string;
  };
  evidence: {
    tagline: string;
    title: string;
    desc: string;
    receiptBadge: string;
    jobIdLabel: string;
    zoneLabel: string;
    zoneGeneralized: string;
    completedLabel: string;
    disbursedLabel: string;
    tierLabel: string;
    statusWork: string;
    statusWorkValue: string;
    statusDisposal: string;
    statusDisposalValue: string;
    statusPayout: string;
    statusPayoutValue: string;
    issuedVsSettled: string;
    chainTitle: string;
    clickToInspect: string;
    auditLog: string;
    stages: { label: string; tag: string; desc: string }[];
    capturedLabel: string;
    syncedLabel: string;
    redactedOverlay: string;
    custodyTitle: string;
    custodyStages: { staged: string; picked_up: string; accepted: string };
    bagsUnit: string;
    refusedUnit: string;
    facilityTicketLabel: string;
    facilityVerified: string;
    ledgerTitle: string;
    roleLabels: { cleaner: string; driver: string; validator: string; scout: string; platform: string };
    recipientsUnit: string;
    payoutStatus: { settled: string; issued: string; approved_unpaid: string; retained: string };
    ledgerCheckTitle: string;
    ledgerFormula: string;
    fundsReceived: string;
    settledOutflows: string;
    approvedUnpaid: string;
    unusedHeld: string;
    discrepancyLabel: string;
    discrepancyOk: string;
    timelineTitle: string;
    privacyTitle: string;
    privacyDesc: string;
    privacyItems: string[];
    hashLabel: string;
    copyHash: string;
    copied: string;
    signatureNote: string;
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
    safetyTag: string;
    safetyTitle: string;
    safetyDesc: string;
    safetyRules: string[];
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
    scorecardTag: string;
    scorecardTitle: string;
    scorecardDesc: string;
    expansionUnitLabel: string;
    expansionUnitTitle: string;
    expansionUnitFormula: string;
    scorecardKpis: {
      label: string;
      note: string;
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
    closeLabel: string;
    docLabel: string;
    pageTitles: string[];
    summaryTitle: string;
    summary: string[];
    coreTitle: string;
    coreItems: string[];
    adapterTitle: string;
    adapterItems: string[];
    rolesHeaders: string[];
    roles: { role: string; resp: string; vetting: string }[];
    econHeaders: string[];
    econRows: { name: string; pct: string; logic: string }[];
    tiersTitle: string;
    tiers: string[];
    receiptIntro: string;
    contactTitle: string;
    contactDesc: string;
  };
  footer: {
    cityCtaTag: string;
    cityCtaTitle: string;
    cityCtaDesc: string;
    cityCtaBtn: string;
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
  ops: {
    blueprintBadge: string;
    blueprintNote: string;
    donorMsgTag: string;
    donorSteps: { title: string; desc: string }[];
    workerMsgTag: string;
    workerSteps: { title: string; desc: string }[];
    timelineTag: string;
    timelineTitle: string;
    timelineDesc: string;
    statuses: Record<JobStatus, string>;
    exceptionsLabel: string;
    exceptions: { name: string; desc: string }[];
    gatesTag: string;
    gatesTitle: string;
    gatesDesc: string;
    gates: { name: string; items: string[] }[];
    stopTag: string;
    stopTitle: string;
    stopDesc: string;
    stopTriggersLabel: string;
    stopTriggers: string[];
    stopProtectionsLabel: string;
    stopProtections: string[];
    separationTitle: string;
    separationDesc: string;
    disposalTitle: string;
    disposalLayers: { title: string; desc: string }[];
    sprintTag: string;
    sprintTitle: string;
    sprintDesc: string;
    sprintDays: { day: string; title: string; desc: string }[];
    qualificationTitle: string;
    qualificationOrder: string[];
    citiesTag: string;
    citiesTitle: string;
    citiesDesc: string;
    cities: { name: string; status: string; note: string }[];
    citiesDisclaimer: string;
  };
  cityForm: {
    badge: string;
    title: string;
    subtitle: string;
    qualificationLabel: string;
    validationError: string;
    selectPlaceholder: string;
    notProvided: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    roleLabel: string;
    roleOptions: string[];
    collabLabel: string;
    collabOptions: string[];
    readinessLabel: string;
    readinessOptions: string[];
    readinessNone: string;
    payoutLabel: string;
    payoutOptions: string[];
    scopeLabel: string;
    scopeOptions: string[];
    areaLabel: string;
    areaPlaceholder: string;
    directEmailNote: string;
    submitBtn: string;
    submittingBtn: string;
    summaryHeader: string;
    confirmTitle: string;
    confirmDesc: string;
    sendEmailBtn: string;
    copyBtn: string;
    copiedBtn: string;
    editBtn: string;
    closeLabel: string;
    savedNote: string;
    saveFailedNote: string;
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
      bringToCityBtn: 'Launch in My City',
      civicSubtitle: 'Global Civic Cleanup Marketplace',
      moreBtn: 'More',
      menuLabel: 'Menu',
      languageLabel: 'Language',
      currencyLabel: 'Currency',
      toggleMenu: 'Toggle navigation menu',
    },
    hero: {
      kickerLoc: 'Global · Phase 1 Pilot: Nouakchott',
      kickerProtocol: 'Shared Core + City Operating Adapter',
      kickerMobile: 'Bankily, Masrvi & Sedad Ready',
      titleLine1: 'Cleaning our cities.',
      titleLine2: 'Empowering our people.',
      desc: 'Global Trash Bounties is a worldwide civic cleanup marketplace designed for any city struggling with waste—launching its Flagship Phase 1 Pilot in Nouakchott, Mauritania. Smart escrow pairs with live GPS/camera proof and local mobile money rails under transparent pilot accounting.',
      ctaDemo: 'Test 5-Role App Demo',
      ctaCalculator: 'Simulate Escrow Splits',
      ctaProspectus: 'Read Full Prospectus →',
      statLabor: '51% – 71%',
      statLaborLabel: 'Cleaners Payout Share',
      statPayout: 'Same-Day',
      statPayoutLabel: 'Local Mobile Money',
      statEvidence: '100% Verifiable',
      statEvidenceLabel: 'Photo + Weigh-Slip Proof',
      statTiers: '5-Role',
      statTiersLabel: 'Escrow & Vetting Model',
    },
    pillars: {
      tagline: 'Shared Core + City Operating Adapter',
      title: 'One global software core, localized for every city',
      desc: 'Global Trash Bounties pairs a unified global core (live bounty map, GPS/camera proof-of-work, smart escrow ledger, itemized Impact Receipts) with a City Operating Adapter for local disposal partners, mobile money rails (Bankily, Masrvi, Sedad), language, and municipal permissions.',
      p1Tag: 'Pillar 01',
      p1Title: 'Civic Rapid-Response Fleet',
      p1Desc: 'Rather than waiting months for municipal routing, local Scouts and Cleaners are empowered as a rapid-response sanitation brigade. Bounties on verified dumping clusters turn littered alleyways into safe, clean public thoroughfares.',
      p1Footer: '5-Role Coordination · 100% Geofenced',
      p2Tag: 'Pillar 02',
      p2Title: 'Direct Livelihoods & Dignity',
      p2Desc: 'Creates immediate daily work for urban youths and haulers without traditional bank accounts. Pilot payouts route through local mobile money rails (Bankily, Masrvi, Sedad in Nouakchott) under transparent partner verification.',
      p2Footer: 'Local Mobile Money Rails · Zero Bank Overhead',
      p3Tag: 'Pillar 03',
      p3Title: 'Auditable Sadaqah & Zakat',
      p3Desc: 'Traditional charities often suffer from opaque administrative losses. Our pilot escrow pipeline issues an itemized Impact Receipt with GPS coordinates, before/after photos, facility weigh slips, and exact payout splits.',
      p3Footer: 'Tamleek Direct Ownership · Pilot Accounting',
      calloutTitle: 'Flagship Phase 1 Pilot: Nouakchott, Mauritania —',
      calloutDesc: 'Coastal desert winds accelerate the spread of lightweight plastic across unpaved lanes. Our repeatable City Expansion Unit (1 Bounded Route + 1 Local Operating Partner + 1 Confirmed Disposal Receiver + 1 Funded Scope + 1 Public-Safe Impact Report) can be repeated in any city.',
      calloutLink: 'Explore 6-Stage Lifecycle →',
    },
    workflow: {
      tagline: 'Execution Protocol',
      title: 'The 6-Stage Operational Lifecycle',
      desc: 'From a Scout’s live GPS pin to a clean street, a verified disposal handoff, and same-day mobile money: how the space-time protocol operates on the ground.',
      stageLabel: 'Stage Execution',
      securityTitle: 'Fraud & Safety Guardrail',
      primaryActor: 'Primary Actor',
      nextStep: 'Next Step',
      systemLog: 'SYSTEM STATE LOG',
      steps: [
        {
          step: '01',
          title: 'Scout & Pin',
          actor: 'The Scout (or Donor directly)',
          summary: 'Hotspot discovered, live photo captured, tier estimated.',
          details: 'A community Scout spots an uncleaned site, captures a live in-app photo with tamper-resistant GPS + timestamp metadata, estimates the job tier (Small 1–5 bags, Medium 6–15, Large 16+), and pins it to the Donation Zone. Donors can also skip this step and post a bounty directly (0% Scout cut).',
          securityLock: 'Gallery uploads disabled · 25m duplicate-pin lock · max 3 active unfunded posts · 3 strikes = permanent suspension. Scouts earn 0% upfront.',
          systemReq: 'Live camera capture + 25m GPS dedup check + ≤ 3 unfunded posts',
        },
        {
          step: '02',
          title: 'Fund & Lock',
          actor: 'The Poster / Donor',
          summary: 'Donor funds the post; funds held in the pilot escrow pool.',
          details: 'A donor, sponsor, or community pool funds the scouted post or a direct bounty. During the pilot, funds are held in a transparent escrow pool via local rails (Bankily, Masrvi, Sedad in Nouakchott) or card, reconciled under pilot accounting and verified by the local partner.',
          securityLock: 'Funds release only after the full audit chain completes; every movement is itemized on the Impact Receipt.',
          systemReq: 'Confirmed deposit into pilot escrow pool',
        },
        {
          step: '03',
          title: 'Clean & Stage',
          actor: 'The Cleaners',
          summary: 'Cleaners enter the GPS geofence, bag and stage eligible waste.',
          details: 'Vetted cleaners claim the job and work inside the 30m geofence while their devices log time-in-zone. They bag household, market, and street litter into heavy-duty sacks and stage them at the curb point—wearing gloves. Hazardous chemicals, medical/sharps waste, and active highway zones are out of scope.',
          securityLock: 'Device GPS must stay inside the 30m geofence; leaving early forfeits earnings. Ineligible waste is flagged, not handled.',
          systemReq: 'Time-in-zone ≥ 30 mins + device binding + PPE/bag-staging standard',
        },
        {
          step: '04',
          title: 'Haul & Handoff',
          actor: 'The Driver',
          summary: 'Bags hauled to the approved facility with dual-layer proof.',
          details: 'A registered driver photographs the loaded truck at the site, hauls the bags to the approved municipal facility (CET de Tevragh Zeina in Nouakchott), photographs the empty bed inside the facility geofence, and logs a collection ticket, scale weigh slip, or facility handoff receipt.',
          securityLock: 'Dual-layer proof: geofence check-in AND a facility handoff document. No document, no haul payout.',
          systemReq: 'Facility geofence match + weigh slip / handoff receipt',
        },
        {
          step: '05',
          title: 'On-Site Validation',
          actor: 'The Validator',
          summary: 'Validator inspects the site, audits the Scout post, and coordinates dispatch.',
          details: 'A vetted Validator visits the cleaned location, confirms no residual debris remains, checks bag counts against the handoff record, and audits the Scout’s original post. Fake, exaggerated, or hazardous posts are rejected with a strike. For large jobs, the Validator coordinates multi-truck dispatch.',
          securityLock: 'Algorithmic Blind Dispatch prevents self-collusion; Scout + Validator share is capped at 20% combined.',
          systemReq: 'On-site clean sweep confirmation + photo & handoff audit',
        },
        {
          step: '06',
          title: 'QR Payout Release',
          actor: 'Cleaners, Drivers & Scout',
          summary: 'Single-use QR releases the 5-way split to mobile wallets.',
          details: 'The Validator generates a single-use QR code on site. Present cleaners and drivers scan it, releasing the split: Cleaners 51%–71%, Drivers 15%–25%, Validator 10%–17%, Scout 3%–5% (if scouted), Platform 4%. Payouts go same-day to local mobile money.',
          securityLock: 'No cash on site, no middleman skim; every transfer is logged on the Impact Receipt.',
          systemReq: 'One-time QR scan · Same-day mobile money release',
        },
      ],
    },
    demo: {
      tagline: 'Interactive 5-Role Prototype Sandbox',
      title: 'Experience the Ecosystem',
      desc: 'Five specialized roles operating in concert through smart escrow and local mobile money. Select any role below to test drive the live mobile experience.',
      simulatorActive: 'Interactive Simulator Mode Active',
      allActionsLive: 'All click actions live',
      status4G: '4G · RIM',
      roles: [
        {
          id: 'poster',
          name: '1. The Poster / Donor',
          tagline: 'Global Sadaqah & Local Sponsors',
          desc: 'Fund scouted cleanups in the Donation Zone or post a direct bounty. Receive verifiable Impact Receipts with photos, weigh slips, and payout breakdowns.',
        },
        {
          id: 'scout',
          name: '2. The Scout (NEW · 3%–5%)',
          tagline: 'Community Hotspot Discovery',
          desc: 'Spot uncleaned sites, capture live GPS-locked photos, and estimate tier size. Earns 0% upfront—paid 3%–5% only after full verified completion.',
        },
        {
          id: 'cleaner',
          name: '3. The Cleaner (51%–71%)',
          tagline: 'Grassroots Urban Workforce',
          desc: 'Find bounties on the live map, maintain GPS presence inside the 30m zone, bag & stage eligible waste, and scan the Validator QR for same-day payout.',
        },
        {
          id: 'driver',
          name: '4. The Driver (15%–25%)',
          tagline: 'Municipal Landfill & Handoff Logistics',
          desc: 'Accept dispatch pings, haul staged bags to CET de Tevragh Zeina, and log both geofence proof and facility weigh slip / handoff ticket.',
        },
        {
          id: 'validator',
          name: '5. The Validator (10%–17%)',
          tagline: 'QC Auditor & Dispatch Lead',
          desc: 'Inspect completed cleanups, coordinate multi-truck driver escalation when needed, and generate single-use QR payouts.',
        },
      ],
      poster: {
        title: 'Donation Zone',
        subtitle: 'Global Trash Bounties · Nouakchott',
        badge: 'Sadaqah',
        lotTitle: 'Ksar District Market Back-Alley',
        scoutedBy: 'Scouted by a verified Scout (4% on completion)',
        fundedTag: 'Funded',
        leftTag: 'Left',
        fundAction: 'Fund Remaining',
        fundedFull: '✓ Funded Full Bounty',
        receiptNotice: 'Impact Receipt Available',
        receiptDesc: 'Tevragh-Zeina Rue 42 Cleaned',
        paymentMethods: 'Bankily · Masrvi · Sedad · Stripe',
        siteTag: 'Medium site · ~12 bags',
      },
      scout: {
        title: 'Scout Field Mode',
        subtitle: '0% Upfront · Paid on Completion',
        postsCapLabel: 'Unfunded',
        liveCameraLock: 'Live Camera Lock · No Gallery',
        gpsClear: '25m GPS Dedup: Clear (No Overlap)',
        gpsDuplicate: '25m Lock: Existing Pin Nearby!',
        toggleDup: 'Test 25m Lock',
        tierLabel: 'Estimate Job Tier (Scout Cut)',
        tierSmall: 'Small (1–5)',
        tierMedium: 'Medium (6–15)',
        tierLarge: 'Large (16+)',
        pendingTracker: 'Pending Conditional Payout',
        zeroUpfront: 'Unlocks after Validator QR sign-off',
        submitBtn: 'Capture Live Photo & Pin Site',
        capReached: 'Max 3 Active Unfunded Posts Reached',
        submittedMsg: '✓ Pinned to Donation Zone! 3-strike accuracy active.',
        exifLocked: 'Time + GPS locked',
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
        clearance: 'Level 2 Certified · 10%–17% QC',
        scoutBtn: 'Escalation Dispatch',
        verifyBtn: 'Verify Site',
        qrBoxTitle: 'Time-Decaying Release QR',
        regeneratesIn: 'Regenerates in:',
        commissionNote: 'Commission: 10% QC up to 17% Active Dispatch (≤20% w/ Scout)',
      },
    },
    calculator: {
      tagline: 'Mathematical Fairness',
      title: 'Rebalanced 5-Role Escrow Economics',
      desc: 'The escrow splits every bounty across all 5 roles. Scout + Validator together can never exceed 20%, and Cleaners always receive the largest share (51%–71%).',
      presetsLabel: 'Presets:',
      presetSmall: 'Level 1: Small ($20)',
      presetMedium: 'Level 2: Medium ($45)',
      presetLarge: 'Level 3: Large ($100)',
      presetMega: 'Mega Zone ($250)',
      configTitle: 'Configure Parameters',
      bountyPoolLabel: 'Total Bounty Pool',
      minLabel: 'Min',
      maxLabel: 'Max',
      tierLabel: 'Job Size / Tier',
      tierSmall: 'Small (1–5 bags)',
      tierMedium: 'Medium (6–15 bags)',
      tierLarge: 'Large (16+ bags)',
      tierCaps: 'max {c} cleaners · {d} driver(s)',
      scoutShort: 'Scout',
      scoutedLabel: 'Discovered by a Scout?',
      scoutedTrue: 'Yes — Scout earns 3%–5% after completion',
      scoutedFalse: 'No — Direct Donor Post (0% Scout)',
      validatorCoordLabel: 'Validator Coordination Level',
      validatorCoordMin: 'Standard QC (10%)',
      validatorCoordMax: 'Active Dispatch',
      cleanersLabel: 'Active Cleaners',
      cleanersHelp: 'Split by Time-in-Zone among workers who scan the Validator’s final on-site QR (15-minute offline reconnection grace).',
      truckLoadsLabel: 'Verified Driver Loads',
      truckLoadsHelp: '15% for 1 verified load, +5% per additional required load (capped at 25%, one driver per load, max 3 drivers).',
      splitTitle: '5-Way Escrow Split',
      splitBadge: 'Live Breakdown',
      cleanersPool: 'Cleaners Pool',
      cleanersSplitHelp: 'Active cleaners',
      eachWorker: 'avg. per cleaner',
      driverPool: 'Drivers / Haulers Pool',
      driverHelp: 'Verified loads',
      perDriver: 'per driver',
      validatorPool: 'Validator',
      validatorHelpActive: 'Active dispatch & multi-load coordination',
      validatorHelpStandard: 'Standard independent QC & final QR sign-off',
      scoutPool: 'Scout',
      scoutHelpTrue: '0% upfront · paid only after funding, completion and Validator-approved disposal handoff',
      scoutHelpFalse: 'Direct donor post (0% Scout)',
      platformFee: 'Platform Operations (4%)',
      platformHelp: 'Servers, Maps API, SMS verification, support',
      reconTitle: 'Reconciliation Check',
      reconPct: 'Percentages',
      reconAmt: 'Amounts',
      reconOk: 'Balanced',
      reconRule: 'Scout + Validator ≤ 20% · Cleaners ≥ 51%',
      footerCashless: 'No cash handled on site',
      footerSameDay: 'Target: same-day mobile money settlement',
    },
    evidence: {
      tagline: 'Fund a job → See the proof',
      title: 'The Privacy-Redacted Impact Receipt',
      desc: 'Every funded job ends in a public receipt: what was cleaned, where the waste went, and how every dollar was split. Worker identities and exact locations stay private.',
      receiptBadge: 'IMPACT RECEIPT',
      jobIdLabel: 'Job ID',
      zoneLabel: 'Zone',
      zoneGeneralized: 'Sector (Generalized)',
      completedLabel: 'Completed',
      disbursedLabel: 'Total Funded',
      tierLabel: 'Medium job · Scout-discovered',
      statusWork: 'Work',
      statusWorkValue: 'Verified Complete',
      statusDisposal: 'Disposal',
      statusDisposalValue: 'Accepted at Facility',
      statusPayout: 'Crew Payout',
      statusPayoutValue: 'Settled',
      issuedVsSettled: '“Issued” means the transfer was sent; “Settled” means the payment provider confirmed it landed in the worker’s wallet.',
      chainTitle: 'Photo Evidence Chain',
      clickToInspect: 'Select a stage',
      auditLog: 'STAGE AUDIT LOG',
      stages: [
        { label: '1. Before', tag: 'Live camera capture', desc: 'Initial photo captured live in-app by a verified Scout. The 25 m duplicate check passed.' },
        { label: '2. Staged', tag: 'Crew staged bags', desc: '12 tagged bags staged at the approved pickup point by the cleaning crew.' },
        { label: '3. Disposal', tag: 'Facility ticket', desc: 'Load handed off at the approved receiving facility and recorded on a facility ticket.' },
        { label: '4. After', tag: 'Validator review', desc: 'Cleared site reviewed by an independent Validator before payout release.' },
      ],
      capturedLabel: 'Captured',
      syncedLabel: 'Synced',
      redactedOverlay: 'Exact location withheld · zone only',
      custodyTitle: 'Chain of Custody & Quantity Reconciliation',
      custodyStages: { staged: 'Crew Staged', picked_up: 'Hauler Picked Up', accepted: 'Receiver Accepted' },
      bagsUnit: '{n} tagged bags',
      refusedUnit: '{n} refused',
      facilityTicketLabel: 'Facility Ticket',
      facilityVerified: 'Verified Drop-Off',
      ledgerTitle: '5-Way Payout Breakdown',
      roleLabels: { cleaner: 'Cleaners', driver: 'Driver / Hauler', validator: 'Validator', scout: 'Scout', platform: 'Platform Operations' },
      recipientsUnit: '{n} recipient(s)',
      payoutStatus: { settled: 'Settled', issued: 'Issued', approved_unpaid: 'Approved, unpaid', retained: 'Retained' },
      ledgerCheckTitle: 'Zero-Discrepancy Ledger Check',
      ledgerFormula: 'Funds Received = Settled Outflows + Approved Unpaid + Unused Held',
      fundsReceived: 'Funds Received',
      settledOutflows: 'Settled Outflows',
      approvedUnpaid: 'Approved Unpaid',
      unusedHeld: 'Unused Held',
      discrepancyLabel: 'Discrepancy',
      discrepancyOk: 'Balanced',
      timelineTitle: 'Job Timeline',
      privacyTitle: 'Excluded from public receipts',
      privacyDesc: 'To protect workers and their data, public receipts never show:',
      privacyItems: ['Exact GPS pins', 'Worker names or faces', 'License plates', 'Raw proof files', 'Mobile wallet or bank identifiers'],
      hashLabel: 'Integrity hash:',
      copyHash: 'Copy',
      copied: 'Copied!',
      signatureNote: 'The hash fingerprints the full private record, so auditors can check it was not altered.',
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
          title: 'Dual-Layer Waste Handoff Proof',
          badge: 'Geofence + Weigh Slip',
          threatTitle: 'Threat Scenario:',
          threat: 'A truck driver loads bags at the site but illegally dumps them in a vacant lot two streets over rather than paying fuel to reach the official landfill.',
          solution: 'Drivers are compensated strictly for verified landfill disposal. They must upload: 1) A GPS-tagged photo of the loaded truck at the site, 2) An empty-bed photo inside the official CET de Tevragh Zeina geofence, AND 3) A logged collection ticket, scale weigh slip, or approved facility handoff receipt.',
          techSpec: 'CET Geofence + Scale Weigh Slip / Facility Handoff Receipt',
        },
        {
          title: 'Scout Anti-Spam & Live Camera Lock',
          badge: '25m Dedup · 3-Strike Rule',
          threatTitle: 'Threat Scenario:',
          threat: 'A Scout floods the map with duplicate pins, uploads old gallery photos, or submits fake/hazardous piles to farm discovery rewards.',
          solution: 'Scouts earn 0% upfront and are capped at 3 active unfunded posts. Camera roll uploads are disabled (live in-app capture only with EXIF/GPS lock), a 25-meter GPS proximity lock blocks duplicate pins, and Validators enforce a 3-strike permanent suspension for fake or exaggerated posts.',
          techSpec: 'Max 3 unfunded posts · 25m GPS lock · Live camera only · 3-strike ban',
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
      safetyTag: 'Worker Safety & Eligible Waste Guardrails',
      safetyTitle: 'Clear Job Scope & Field Safety Standards',
      safetyDesc: 'Bounties strictly cover household/street litter and bagged municipal waste. Hazardous materials and high-risk traffic zones are excluded unless handled by a specialized licensed partner.',
      safetyRules: [
        '✓ Covered: Household, market & street litter',
        '✕ Excluded: Hazardous chemicals & medical/sharps',
        '✕ Excluded: Active highway traffic zones',
        '✓ Standard: Gloves, heavy-duty bags & curb staging',
      ],
    },
    vetting: {
      tagline: 'Trust & Onboarding Architecture',
      title: '5-Role Tiered Friction & Vetting Model',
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
            'Standard Payment Gateway AML verification',
            'Zero KYC friction to enable global micro-donations ($15 - $500)',
          ],
          financialAccess: 'Funding Depositor (No Payout Withdrawal Access)',
        },
        {
          role: 'The Scout (NEW)',
          target: 'Community Members, Neighborhood Youth, Civic Watchers',
          frictionLevel: 'Low Friction',
          responsibility: 'Discovers trash hotspots, captures live GPS-tagged photos, estimates tier.',
          requirements: [
            'Verified phone number + active account + device binding',
            'Max 3 active unfunded posts & 25m GPS deduplication lock',
            'Live camera lock (gallery uploads disabled)',
            '3-strike permanent suspension for fake or hazardous posts',
          ],
          financialAccess: 'Conditional 3%–5% Cut (0% Upfront; Paid on Completion)',
        },
        {
          role: 'The Cleaner',
          target: 'Local Youth, Day Laborers, Community Volunteers',
          frictionLevel: 'Low Friction',
          responsibility: 'Performs physical labor of collection, bagging, and curb staging within geofence.',
          requirements: [
            'Mobile phone number linked directly to Bankily, Masrvi, or Sedad',
            'Inherits banking KYC vetted by local partner banks',
            'One-time anti-spoof liveness selfie upon signup',
            'Hardware device binding (prevents multi-account farming)',
          ],
          financialAccess: 'Direct Recipient (51% – 71% Labor Pool Split)',
        },
        {
          role: 'The Driver',
          target: 'Licensed Pickup & Light Truck Operators (Hilux, Isuzu, Dyna)',
          frictionLevel: 'Medium Friction',
          responsibility: 'Loads staged sacks and hauls directly to approved municipal dump with weigh slip.',
          requirements: [
            'Upload of valid Driver\'s License (Permis de Conduire B/C)',
            'Vehicle Registration (Carte Grise) in good standing',
            'Physical vehicle bed photo + facility weigh-slip / handoff ticket',
            'Active mobile wallet account for direct haul compensation',
          ],
          financialAccess: 'Direct Recipient (15% – 25% Haul Pool Split)',
        },
        {
          role: 'The Validator',
          target: 'Certified Civic Inspectors, Neighborhood Leads, Vetted Auditors',
          frictionLevel: 'High Friction',
          responsibility: 'Independent QC, driver dispatch escalation, before/after and disposal-ticket review, and final QR payout release.',
          requirements: [
            'Official National Identity Card (NNI) upload and background check',
            'In-person or high-resolution live video onboarding interview',
            'Signed legal contract with personal liability bond',
            'Mandatory 10-job probationary shadowing with senior auditor',
          ],
          financialAccess: 'Escrow Release Authorization & 10%–17% QC Fee',
        },
      ],
    },
    roadmap: {
      tagline: 'Execution Strategy',
      title: 'Go-To-Market & Rollout Strategy',
      desc: 'A two-sided marketplace needs proof before scale. We seed one bounded route, prove it end to end, and publish the results before asking for larger capital.',
      kpiLabel: 'EXIT CRITERIA:',
      phases: [
        {
          phase: 'Phase 01',
          timeline: 'Weeks 1 – 2',
          title: 'Seed Micro-Pilot',
          budget: '~$300 self-funded seed',
          focus: 'Prove one bounded route end to end',
          points: [
            'Pass all 6 Route Readiness Gates before any paid job is listed',
            'Run 3–5 small jobs on one route in Tevragh-Zeina or Ksar',
            'Test offline capture, the facility ticket flow, and Bankily/Masrvi/Sedad settlement',
            'Onboard and shadow the first independent Validators',
          ],
          milestone: 'Every started job reconciled',
        },
        {
          phase: 'Phase 02',
          timeline: 'Weeks 3 – 4',
          title: 'Local Liquidity & Credibility',
          budget: 'Sponsor-funded fixed scope',
          focus: 'Build reliable worker supply and repeat sponsors',
          points: [
            'Expand to a neighborhood route with a fixed-scope local sponsor',
            'Confirm the pickup window and load-refusal plan with the receiving facility',
            'Publish privacy-redacted Impact Receipts for every completed job',
            'Track elapsed time from completion to settled worker pay',
          ],
          milestone: 'Public scorecard published',
        },
        {
          phase: 'Phase 03',
          timeline: 'Month 2+',
          title: 'Grants, Sponsors & City Adapters',
          budget: 'Post-proof impact capital',
          focus: 'Scale only what the pilot proved',
          points: [
            'Approach community grants and Zakat/Sadaqah campaigns with the published pilot data',
            'Offer local businesses sponsored routes with verifiable receipts',
            'Engage municipal sanitation teams so we complement, never displace, existing crews',
            'Research City Operating Adapters for Phase 2 candidate cities',
          ],
          milestone: 'Repeat sponsor renewals',
        },
      ],
      scorecardTag: 'Pilot Scorecard',
      scorecardTitle: 'What We Measure and Publish',
      scorecardDesc: 'Results are reported honestly, including jobs that stalled or failed.',
      expansionUnitLabel: 'Repeatable City Expansion Unit',
      expansionUnitTitle: 'City Expansion Unit',
      expansionUnitFormula: '1 Bounded Route + 1 Local Operating Partner + 1 Confirmed Disposal Receiver + 1 Funded Scope + 1 Public-Safe Impact Report.',
      scorecardKpis: [
        { label: 'Verified Sites Completed', note: 'Every started job stays in the denominator' },
        { label: 'All-In Cost per Verified Cleanup', note: 'Labor, haul, review and 4% operations' },
        { label: 'Waste Handed Off', note: 'Tagged bags and facility tickets' },
        { label: 'Completion → Settled Worker Pay', note: 'Elapsed time until money lands in the wallet' },
        { label: 'Exception Count', note: 'Safety, disposal and payout exceptions' },
        { label: 'Repeat Sponsor Renewal Rate', note: 'Sponsors who fund a second scope' },
      ],
    },
    faq: {
      tagline: 'Knowledge Base',
      title: 'Frequently Asked Questions',
      desc: 'Everything you need to know about the Global Trash Bounties model, the Scout role, Islamic charity compliance, mobile money payouts, and space-time verification.',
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
          answer: 'Every funded bounty requires an auditable chain before escrow unlocks: 1) the Scout’s (or donor’s) live GPS-tagged "Before" photo, 2) a "Staged Bags" photo proving labor inside the site perimeter, 3) the Driver’s geofenced disposal photo plus a collection ticket, scale weigh slip, or facility handoff receipt, and 4) the Validator’s final cleared "After" inspection. Donors receive this chain with the itemized split by role; exact locations, worker identities and wallet details are never published.',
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
          answer: 'Drivers are paid for verified disposal, not distance. The "Delivered" trigger stays locked until device GPS matches the approved facility (CET de Tevragh Zeina in Nouakchott), the driver uploads an empty-bed photo inside the geofence, AND logs a collection ticket, scale weigh slip, or facility handoff receipt. This dual-layer proof gives sponsors and municipalities an auditable disposal record.',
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
        {
          id: 'faq-9',
          category: 'workers',
          question: 'What is a Scout, and how do Scouts get paid?',
          answer: 'Anyone with a verified phone number, an active account, and a bound device can become a Scout. Scouts find uncleaned sites, capture a live in-app photo (gallery uploads are disabled), estimate the job size, and pin it to the Donation Zone. Scouts earn 0% upfront: they receive 3% (Small, 1–5 bags), 4% (Medium, 6–15), or 5% (Large, 16+) only after a donor funds the post, the work is completed, and a Validator signs off. To prevent spam, each Scout can hold at most 3 active unfunded posts, a 25-meter lock blocks duplicate pins, and 3 strikes for fake, exaggerated, or hazardous posts means permanent suspension.',
        },
        {
          id: 'faq-10',
          category: 'workers',
          question: 'What waste is eligible, and how are workers kept safe?',
          answer: 'Bounties cover household, market, and street litter and bagged municipal waste. Hazardous chemicals, medical or sharps waste, and active highway traffic zones are excluded unless handled by a specialized licensed partner. Cleaners work with gloves and heavy-duty bags and stage sacks at a safe curb point for pickup. If a Scout pins ineligible waste, the Validator rejects the post and it counts as a strike.',
        },
        {
          id: 'faq-11',
          category: 'donors',
          question: 'How are funds held during the pilot? Is there a token?',
          answer: 'There is no tradable token and no speculative crypto mechanism. During the Nouakchott pilot, local payment rails, escrow pools, and Zakat/Sadaqah routing operate under transparent pilot accounting with local partner verification. Every bounty is itemized on an Impact Receipt showing the 5-way split: Platform 4%, Scout 0% or 3%–5%, Validator 10%–17%, Drivers 15%–25%, and Cleaners 51%–71%. Donors with specific Zakat questions should also consult their own scholar.',
        },
        {
          id: 'faq-12',
          category: 'mauritania',
          question: 'Can Global Trash Bounties launch in my city?',
          answer: 'Yes. Every city shares the same global core (live bounty map, GPS/camera proof, escrow ledger, Impact Receipts) paired with a local City Operating Adapter for disposal partners, mobile money rails, language, and municipal permissions. A launch starts with one City Expansion Unit: 1 Bounded Route + 1 Local Operating Partner + 1 Confirmed Disposal Receiver + 1 Funded Scope + 1 Public-Safe Impact Report, set up through a 7-Day City Launch Sprint. Use the "Bring Global Trash Bounties to My City" form or email jihad@dawud.dev.',
        },
        {
          id: 'faq-13',
          category: 'workers',
          question: 'What if a worker finds something dangerous on the job?',
          answer: 'Any crew member can call an immediate safety stop for sharps, medical waste, chemicals, unknown containers, floodwater or moving traffic. Stopping never counts as a strike, earned pay is never automatically docked, and the worker keeps the right to report what they found. Earned crew pay is also protected if a disposal ticket is delayed or the receiving facility partly refuses a load. Disputes go through a private appeal channel (non-app or paper) handled by an independent reviewer.',
        },
        {
          id: 'faq-14',
          category: 'donors',
          question: 'Are the numbers, phone screens and receipts on this site live?',
          answer: 'No. They are interactive pilot blueprints built on synthetic data so donors, workers and partners can see exactly how the system is designed to work. Nothing here is a live financial guarantee until a local partner signs off and the pilot is reconciled. Every paid route must first pass the 6 Route Readiness Gates (place, people, waste & custody, money, data & privacy, and a full dry run).',
        },
      ],
    },
    prospectus: {
      officialBadge: 'PROJECT PROSPECTUS',
      title: 'Global Trash Bounties',
      printBtn: 'Print / Save PDF',
      pageLabel: 'Page',
      prevBtn: '← Previous',
      nextBtn: 'Next →',
      closeLabel: 'Close prospectus',
      docLabel: 'PROJECT PROSPECTUS · PAGE',
      pageTitles: [
        'Executive Summary',
        'The 5-Role Marketplace',
        'Smart Escrow Economics',
        'Impact Receipt & Job Lifecycle',
        'Field Operations Playbook',
        'City Launch & Pilot Scorecard',
      ],
      summaryTitle: 'Executive Summary',
      summary: [
        'Global Trash Bounties is a civic cleanup marketplace for any city struggling with uncollected litter. Donors fund specific cleanup jobs; local crews do the work, the waste goes to an approved facility, and everyone sees the proof.',
        'Phase 1 is a flagship pilot in Nouakchott, Mauritania. The calculators, phone screens and receipts on this site are interactive pilot blueprints built on synthetic data. They are not live financial guarantees until a local partner signs off and the pilot is reconciled. There are no tradable tokens and no mandatory hardware sensors.',
      ],
      coreTitle: 'One Shared Global Core',
      coreItems: [
        'Bounty map with scouted and funded jobs',
        'Multi-stage evidence capture (works offline, syncs later)',
        'Reconciliation ledger for every dollar in and out',
        'Privacy-redacted public Impact Receipts',
      ],
      adapterTitle: 'City Operating Adapter',
      adapterItems: [
        'Local operating partner',
        'Confirmed disposal receiver',
        'Local payout rail (Bankily / Masrvi / Sedad in Nouakchott)',
        'Local language',
        'Municipal permissions',
      ],
      rolesHeaders: ['Role', 'Responsibility', 'Vetting'],
      roles: [
        { role: 'Poster / Donor', resp: 'Funds specific scouted jobs or general community pools.', vetting: 'Zero friction: email/OTP + payment gateway AML.' },
        { role: 'Scout (3%–5%)', resp: 'Finds uncleaned sites, captures live GPS-tagged photos, suggests tier size, flags duplicates. 0% upfront.', vetting: 'Low friction: verified phone, account, device binding. Max 3 active unfunded posts, 25 m deduplication, live camera only, 3 strikes.' },
        { role: 'Cleaner (51%–71%)', resp: 'Bags and stages eligible litter at the approved staging point.', vetting: 'Low friction: phone linked to Bankily/Masrvi/Sedad, liveness selfie, IMEI device binding.' },
        { role: 'Driver / Hauler (15%–25%)', resp: 'Picks up staged bags and delivers them to an authorized facility.', vetting: 'Medium friction: driver’s license, carte grise, vehicle photos.' },
        { role: 'Validator (10%–17%)', resp: 'Independent QC, dispatch escalation, before/after and disposal-ticket review, final QR payout release.', vetting: 'High friction: National ID (NNI), live interview, signed agreement, 10-job shadowing.' },
      ],
      econHeaders: ['Stakeholder', 'Share', 'Rule'],
      econRows: [
        { name: 'Platform Operations', pct: '4%', logic: 'Fixed: servers, Maps API, SMS verification, support.' },
        { name: 'Scout', pct: '0% or 3%–5%', logic: '3% Small, 4% Medium, 5% Large; 0% for direct donor posts. Paid only after completion.' },
        { name: 'Validator', pct: '10%–17%', logic: '10% standard QC, up to 17% for active dispatch; Scout + Validator ≤ 20%.' },
        { name: 'Drivers / Haulers', pct: '15%–25%', logic: '15% for 1 load, +5% per extra required load, max 3 drivers.' },
        { name: 'Cleaners', pct: '51%–71%', logic: 'Always the largest share; split by Time-in-Zone at the final QR scan.' },
      ],
      tiersTitle: 'Job Tiers',
      tiers: [
        'Small: 1–5 tagged bags · up to 3 cleaners · 1 driver · Scout 3%',
        'Medium: 6–15 tagged bags · up to 5 cleaners · 2 drivers · Scout 4%',
        'Large: 16+ tagged bags · up to 10 cleaners · 3 drivers · Scout 5%',
      ],
      receiptIntro: 'Synthetic example: a $50 Medium job (NKC-PILOT-01). The donor sees the split by role, the chain of custody and the ledger check — never worker identities.',
      contactTitle: 'Contact',
      contactDesc: 'City launches, sponsorships and municipal partnerships:',
    },
    footer: {
      cityCtaTag: 'Global Expansion',
      cityCtaTitle: 'Bring Global Trash Bounties to My City',
      cityCtaDesc: 'Launch a City Operating Adapter in your neighborhood with local disposal handoffs, mobile money payouts, and verifiable Impact Receipts.',
      cityCtaBtn: 'Bring Global Trash Bounties to My City',
      desc: 'A worldwide civic cleanup marketplace turning urban waste into verified local livelihoods and transparent Sadaqah & Zakat impact—launching Phase 1 in Nouakchott.',
      location: 'Global Core · Phase 1 Pilot: Nouakchott, Mauritania',
      archTitle: 'The Architecture',
      trustTitle: 'Integrity & Trust',
      docTitle: 'Documentation',
      prospectusLink: 'Read Official Project Prospectus →',
      contactInquiries: 'For city launches, municipal partnerships, or corporate sponsorships:',
      rights: 'Global Trash Bounties. A Civic Technology Initiative for Urban Sanitation Dignity.',
      integrations: 'Shared Core + City Operating Adapter · Nouakchott Pilot (Bankily / Masrvi / Sedad)',
    },
    ops: {
      blueprintBadge: 'Interactive Pilot Blueprint · Synthetic Data',
      blueprintNote: 'Figures, phone screens and receipts here are synthetic fixtures for planning. They are not live financial guarantees until local partner sign-off and pilot reconciliation.',
      donorMsgTag: 'For donors',
      donorSteps: [
        { title: 'Fund a job', desc: 'Pick a specific scouted site or a community pool.' },
        { title: 'See the proof', desc: 'Get a receipt with before/after photos, a facility ticket and the exact split.' },
      ],
      workerMsgTag: 'For workers',
      workerSteps: [
        { title: 'What it pays', desc: 'The job card shows your share before you claim it.' },
        { title: 'What it’s safe to collect', desc: 'Household, market and street litter only. Stop if anything looks dangerous.' },
        { title: 'How to get paid', desc: 'Scan the Validator’s QR on site; pay goes to your mobile wallet.' },
      ],
      timelineTag: 'Job Timeline',
      timelineTitle: 'Every job moves through 11 ordered steps',
      timelineDesc: 'Each step is recorded with its capture time and sync time, so work done offline is never lost.',
      statuses: {
        reported: 'Reported',
        screened: 'Screened',
        costed: 'Costed',
        funded: 'Funded',
        claimed: 'Claimed',
        cleaned: 'Cleaned',
        picked_up: 'Picked Up',
        accepted_at_disposal: 'Accepted at Disposal',
        reviewed: 'Reviewed',
        payout_issued: 'Payout Issued',
        payout_settled: 'Payout Settled',
      },
      exceptionsLabel: 'Exception paths',
      exceptions: [
        { name: 'Paused', desc: 'Safety stop, weather, or a pending permission.' },
        { name: 'Disputed', desc: 'Evidence or quantities don’t match; goes to an independent reviewer.' },
        { name: 'Cancelled', desc: 'Unused funds are returned or reassigned, and the decision is logged.' },
      ],
      gatesTag: 'Route Readiness',
      gatesTitle: '6 gates to pass before any paid job is listed',
      gatesDesc: 'A route opens only when every gate is signed off. Each one protects workers, donors, or the neighborhood.',
      gates: [
        { name: 'Place', items: ['Written site or owner permission', 'Verified that no municipal or contractor crew is displaced'] },
        { name: 'People', items: ['Local operating lead plus a named backup', 'Safety briefing in the crew’s preferred language', 'Independent reviewer assigned'] },
        { name: 'Waste & Custody', items: ['Permitted non-hazardous litter list', 'Confirmed pickup window', 'Approved receiving facility with a specimen ticket', 'Load-refusal plan'] },
        { name: 'Money', items: ['Whole job funded and cleared, plus contingency', 'No posting on unconfirmed pledges', 'Clear net worker pay', 'Payment provider fallback'] },
        { name: 'Data & Privacy', items: ['Participant consent', 'Low-bandwidth offline capture queue (capture time vs. sync time)', 'Redaction review before publishing'] },
        { name: 'Dry-Run Rehearsal', items: ['Full normal flow rehearsed end to end', 'Exception drills: duplicate pin, hazard stop, partial load refusal, unknown transfer status, offline signal drop'] },
      ],
      stopTag: 'Worker Protection',
      stopTitle: 'Unconditional Stop-Work Right',
      stopDesc: 'Any crew member can stop the job immediately for safety. They keep the right to report it, and earned pay is never automatically docked.',
      stopTriggersLabel: 'Stop immediately for',
      stopTriggers: ['Sharps', 'Medical waste', 'Chemicals', 'Unknown containers', 'Floodwater', 'Moving traffic'],
      stopProtectionsLabel: 'Protections',
      stopProtections: [
        'Earned pay is protected if a disposal ticket is delayed',
        'Earned pay is protected if the receiver partly refuses a load at the gate',
        'Private appeal channel (non-app or paper) handled by an independent reviewer',
        'A safety stop never counts as a strike',
      ],
      separationTitle: 'Separation of Duties',
      separationDesc: 'No one may validate their own work, approve their own payout, or change ledger totals after acceptance.',
      disposalTitle: 'Dual-Layer Disposal Proof',
      disposalLayers: [
        { title: 'Layer 1 · Hauler evidence', desc: 'Loaded photo at the staging point and an in-app check-in at the approved facility.' },
        { title: 'Layer 2 · Receiver record', desc: 'A facility ticket or weigh slip with the bag count, accepted or refused.' },
      ],
      sprintTag: '7-Day City Launch Sprint',
      sprintTitle: 'From first call to first verified cleanup in a week',
      sprintDesc: 'Every new city follows the same short sprint to set up its City Operating Adapter.',
      sprintDays: [
        { day: 'Day 1', title: 'Partner & route fit', desc: 'Meet the local operator and walk the candidate route.' },
        { day: 'Day 2', title: 'Permissions', desc: 'Site permission and the non-displacement check.' },
        { day: 'Day 3', title: 'Disposal receiver', desc: 'Confirm the facility, pickup window and specimen ticket.' },
        { day: 'Day 4', title: 'Money & payout rail', desc: 'Clear the funding and test a small worker payout.' },
        { day: 'Day 5', title: 'Crew onboarding', desc: 'Safety briefing, consent and device setup.' },
        { day: 'Day 6', title: 'Dry run', desc: 'Rehearse the normal flow and all 5 exception drills.' },
        { day: 'Day 7', title: 'First job & receipt', desc: 'Run one verified job and publish its public-safe receipt.' },
      ],
      qualificationTitle: 'Partner Qualification Order',
      qualificationOrder: [
        'Local Operator & Site Fit',
        'Fixed-Scope Pilot Sponsor',
        'Community Grants',
        'Post-Proof Impact Capital',
      ],
      citiesTag: 'Multi-City Path',
      citiesTitle: 'Phase 1 flagship and Phase 2 research candidates',
      citiesDesc: 'One shared core and a new City Operating Adapter for each city.',
      cities: [
        { name: 'Nouakchott, Mauritania', status: 'Phase 1 · Flagship Pilot', note: 'Bankily / Masrvi / Sedad · Arabic & French' },
        { name: 'Atlanta (West End), USA', status: 'Phase 2 · Research candidate', note: 'Illustrative adapter study' },
        { name: 'Los Angeles, USA', status: 'Phase 2 · Research candidate', note: 'Illustrative adapter study' },
        { name: 'Accra, Ghana', status: 'Phase 2 · Research candidate', note: 'Illustrative adapter study' },
      ],
      citiesDisclaimer: 'Phase 2 cities are illustrative research candidates only. No endorsement by any city or organization is implied.',
    },
    cityForm: {
      badge: 'City Partner Qualification',
      title: 'Bring Global Trash Bounties to My City',
      subtitle: 'New cities launch through a 7-Day City Setup Sprint. We qualify partners in a fixed order so that no worker is put to work on an unfunded or unsafe route.',
      qualificationLabel: 'Partner Qualification Order',
      validationError: 'Please fill in your Full Name, a valid Email Address, and your City & Country.',
      selectPlaceholder: 'Select…',
      notProvided: 'Not provided',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Amina Diallo',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone / WhatsApp (optional)',
      phonePlaceholder: '+222 ...',
      cityLabel: 'City & Country',
      cityPlaceholder: 'e.g., Dakar, Senegal',
      roleLabel: 'Organization / Role Type',
      roleOptions: [
        'Neighborhood / Community Lead',
        'Local Waste Operator / Hauler',
        'Local Business / Corporate Sponsor',
        'NGO / Zakat / Civic Foundation',
        'Municipal / Public Works Representative',
      ],
      collabLabel: 'How would you like to collaborate?',
      collabOptions: [
        'Co-Design a Local Operating Pilot',
        'Sponsor / Underwrite a Defined Cleanup Route',
        'Partner as Licensed Hauler / Receiving Facility',
        'Explore Grant or Institutional Alignment',
      ],
      readinessLabel: 'Readiness: check anything already in place',
      readinessOptions: [
        'We have an approved target route or neighborhood partner',
        'We have access to a licensed/approved disposal receiving facility',
        'We have a local mobile money or instant worker payout rail',
        'We have initial sponsor or grant funding ready to scope',
      ],
      readinessNone: 'None yet',
      payoutLabel: 'Preferred Local Payout Rail',
      payoutOptions: [
        'Mobile Money (Bankily, Wave, M-Pesa, Orange Money, etc.)',
        'Local Bank Transfer',
        'Stablecoin / Crypto',
        'Other',
      ],
      scopeLabel: 'Target Pilot Scope',
      scopeOptions: [
        'Micro-Pilot (3–5 jobs / $300–$1,000)',
        'Neighborhood Route ($1,000–$5,000)',
        'District / Multi-Route Program ($5,000+)',
        'Discovery Conversation First',
      ],
      areaLabel: 'Describe the target area, existing sanitation coverage, and local partners',
      areaPlaceholder: 'Which streets or neighborhood? Who collects waste there today? Which local partners could help?',
      directEmailNote: 'Or email us directly:',
      submitBtn: 'Generate Qualification Brief',
      submittingBtn: 'Submitting…',
      summaryHeader: 'GLOBAL TRASH BOUNTIES — CITY LAUNCH QUALIFICATION BRIEF',
      confirmTitle: 'Your City Launch Qualification Brief is ready',
      confirmDesc: 'Send it to us by email, or copy it to share with your partners.',
      sendEmailBtn: 'Send via Email',
      copyBtn: 'Copy Brief to Clipboard',
      copiedBtn: 'Copied!',
      editBtn: 'Edit',
      closeLabel: 'Close',
      savedNote: 'Brief received. We will follow up by email.',
      saveFailedNote: 'We couldn’t save your brief online. Please send it by email or copy it so it isn’t lost.',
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
      bringToCityBtn: 'Lancer dans ma ville',
      civicSubtitle: 'Place de Marché Civique Mondiale',
      moreBtn: 'Plus',
      menuLabel: 'Menu',
      languageLabel: 'Langue',
      currencyLabel: 'Devise',
      toggleMenu: 'Ouvrir ou fermer le menu',
    },
    hero: {
      kickerLoc: 'Global · Pilote Phase 1 : Nouakchott',
      kickerProtocol: 'Noyau Partagé + Adaptateur Ville',
      kickerMobile: 'Compatible Bankily, Masrvi & Sedad',
      titleLine1: 'Nettoyer nos villes.',
      titleLine2: 'Valoriser nos citoyens.',
      desc: 'Global Trash Bounties est une place de marché civique mondiale d\'assainissement conçue pour toute ville confrontée aux déchets—lancement de la Phase 1 à Nouakchott, Mauritanie. Séquestre intelligent, preuves GPS/caméra et paiements mobiles sous comptabilité pilote transparente.',
      ctaDemo: 'Tester la Démo 5 Rôles',
      ctaCalculator: 'Simuler la Répartition',
      ctaProspectus: 'Lire le Prospectus Complet →',
      statLabor: '51% – 71%',
      statLaborLabel: 'Part Garantie aux Éboueurs',
      statPayout: 'Le Jour Même',
      statPayoutLabel: 'Paiement Mobile Local',
      statEvidence: '100% Vérifiable',
      statEvidenceLabel: 'Photos + Ticket de Pesée',
      statTiers: '5 Rôles',
      statTiersLabel: 'Séquestre & Filtrage Gradué',
    },
    pillars: {
      tagline: 'Noyau Partagé + Adaptateur Opérationnel Ville',
      title: 'Un noyau logiciel mondial, adapté à chaque ville',
      desc: 'Global Trash Bounties associe un noyau logiciel unique (carte des primes, preuves GPS/caméra, séquestre, Reçus d\'Impact) à un Adaptateur Opérationnel local (partenaire d\'évacuation, paiements mobiles Bankily/Masrvi/Sedad, langue et autorisations municipales).',
      p1Tag: 'Pilier 01',
      p1Title: 'Brigade Civique Rapide',
      p1Desc: 'Au lieu d\'attendre les passages municipaux, les Éclaireurs et Nettoyeurs locaux forment une brigade d\'intervention rapide. Les primes sur les dépôts sauvages transforment les ruelles insalubres en espaces publics sains.',
      p1Footer: 'Coordination 5 Rôles · 100% Géoréférencé',
      p2Tag: 'Pilier 02',
      p2Title: 'Revenus Directs & Dignité',
      p2Desc: 'Offre un travail quotidien immédiat aux jeunes et transporteurs sans compte bancaire. Les versements pilotes transitent par les réseaux mobiles locaux (Bankily, Masrvi, Sedad à Nouakchott) avec vérification partenaire.',
      p2Footer: 'Paiement Mobile Local · Zéro frais bancaires',
      p3Tag: 'Pilier 03',
      p3Title: 'Sadaqah & Zakat Auditables',
      p3Desc: 'La charité traditionnelle souffre souvent d\'opacité. Notre séquestre pilote délivre un Reçu d\'Impact détaillé avec coordonnées GPS, photos avant/après, ticket de pesée et répartition exacte.',
      p3Footer: 'Propriété directe (Tamleek) · Comptabilité Pilote',
      calloutTitle: 'Pilote Phare Phase 1 : Nouakchott, Mauritanie —',
      calloutDesc: 'Les vents côtiers dispersent les plastiques dans les ruelles. Notre unité d’expansion reproductible (1 parcours délimité + 1 partenaire opérationnel local + 1 centre de réception confirmé + 1 périmètre financé + 1 rapport d’impact public anonymisé) s’adapte à toute ville.',
      calloutLink: 'Découvrir le Cycle en 6 Étapes →',
    },
    workflow: {
      tagline: 'Protocole d’Exécution',
      title: 'Le Cycle Opérationnel en 6 Étapes',
      desc: 'Du repérage GPS en direct d’un Éclaireur jusqu’à la rue propre, la remise vérifiée en décharge et le paiement mobile le jour même : notre protocole sur le terrain.',
      stageLabel: 'Exécution d’Étape',
      securityTitle: 'Garde-fou Anti-Fraude & Sécurité',
      primaryActor: 'Acteur Principal',
      nextStep: 'Étape Suivante',
      systemLog: 'JOURNAL SYSTÈME EN TEMPS RÉEL',
      steps: [
        {
          step: '01',
          title: 'Repérage & Signalement',
          actor: 'L’Éclaireur (ou le Donateur directement)',
          summary: 'Point noir repéré, photo en direct, taille estimée.',
          details: 'Un Éclaireur de quartier repère un site non nettoyé, prend une photo en direct dans l’application avec GPS et horodatage infalsifiables, estime la taille du chantier (Petit 1–5 sacs, Moyen 6–15, Grand 16+) et l’épingle dans l’Espace Dons. Un donateur peut aussi publier une prime directement (0 % pour l’Éclaireur).',
          securityLock: 'Import depuis la galerie désactivé · verrou anti-doublon de 25 m · 3 signalements non financés max · 3 avertissements = suspension définitive. 0 % versé à l’avance.',
          systemReq: 'Photo en direct + contrôle anti-doublon GPS 25 m + ≤ 3 signalements non financés',
        },
        {
          step: '02',
          title: 'Financement & Blocage',
          actor: 'Le Donateur / Publieur',
          summary: 'Le donateur finance ; les fonds sont bloqués dans le séquestre pilote.',
          details: 'Un donateur, un sponsor ou une cagnotte communautaire finance le signalement ou une prime directe. Pendant le pilote, les fonds sont conservés dans un séquestre transparent via les moyens locaux (Bankily, Masrvi, Sedad à Nouakchott) ou par carte, rapprochés selon une comptabilité pilote et vérifiés par le partenaire local.',
          securityLock: 'Les fonds ne sont libérés qu’au terme de la chaîne d’audit complète ; chaque mouvement figure sur le Reçu d’Impact.',
          systemReq: 'Dépôt confirmé dans le séquestre pilote',
        },
        {
          step: '03',
          title: 'Nettoyage & Regroupement',
          actor: 'Les Nettoyeurs',
          summary: 'Les nettoyeurs entrent dans la zone GPS, ensachent et regroupent.',
          details: 'Des nettoyeurs vérifiés acceptent la mission et travaillent dans le périmètre de 30 m pendant que leur téléphone enregistre le temps de présence. Ils ensachent les déchets ménagers, de marché et de rue dans des sacs renforcés, avec des gants, et les regroupent en bord de rue. Produits chimiques dangereux, déchets médicaux/piquants et voies rapides sont exclus.',
          securityLock: 'Le GPS doit rester dans le périmètre de 30 m ; partir tôt fait perdre sa part. Les déchets non éligibles sont signalés, pas manipulés.',
          systemReq: 'Présence ≥ 30 min + liaison de l’appareil + norme EPI / regroupement des sacs',
        },
        {
          step: '04',
          title: 'Transport & Remise',
          actor: 'Le Chauffeur',
          summary: 'Sacs acheminés au site agréé avec double preuve.',
          details: 'Un chauffeur enregistré photographie le camion chargé sur le site, transporte les sacs jusqu’au site municipal agréé (CET de Tevragh Zeina à Nouakchott), photographie la benne vide dans le périmètre du site et enregistre un ticket de collecte, un bon de pesée ou un reçu de remise.',
          securityLock: 'Double preuve : pointage GPS ET document de remise du site. Sans document, pas de paiement du transport.',
          systemReq: 'Correspondance GPS du site + bon de pesée / reçu de remise',
        },
        {
          step: '05',
          title: 'Validation sur Site',
          actor: 'Le Validateur',
          summary: 'Le validateur inspecte le site, audite le signalement et coordonne.',
          details: 'Un validateur certifié se rend sur place, confirme l’absence de déchets résiduels, compare le nombre de sacs au document de remise et audite le signalement initial de l’Éclaireur. Les signalements faux, exagérés ou dangereux sont rejetés avec un avertissement. Pour les gros chantiers, il coordonne plusieurs camions.',
          securityLock: 'L’attribution aléatoire empêche la collusion ; la part Éclaireur + Validateur est plafonnée à 20 % au total.',
          systemReq: 'Confirmation de site propre + audit photo et document de remise',
        },
        {
          step: '06',
          title: 'Paiement par QR',
          actor: 'Nettoyeurs, Chauffeurs & Éclaireur',
          summary: 'Un QR à usage unique libère la répartition vers les portefeuilles mobiles.',
          details: 'Le validateur génère un QR code à usage unique sur place. Les nettoyeurs et chauffeurs présents le scannent, libérant la répartition : Nettoyeurs 51 %–71 %, Chauffeurs 15 %–25 %, Validateur 10 %–17 %, Éclaireur 3 %–5 % (si repéré), Plateforme 4 %. Paiement le jour même en mobile money local.',
          securityLock: 'Aucun espèce sur site, aucun intermédiaire ; chaque virement est consigné sur le Reçu d’Impact.',
          systemReq: 'Scan QR unique · Versement mobile le jour même',
        },
      ],
    },
    demo: {
      tagline: 'Simulateur Interactif 5 Rôles',
      title: 'Explorez l\'Écosystème',
      desc: 'Cinq rôles spécialisés collaborant en temps réel via séquestre intelligent et argent mobile. Cliquez sur un rôle pour tester son interface.',
      simulatorActive: 'Mode Simulateur Actif',
      allActionsLive: 'Toutes les actions sont cliquables',
      status4G: '4G · RIM',
      roles: [
        {
          id: 'poster',
          name: '1. Le Donateur / Sponsor',
          tagline: 'Sadaqah Mondiale & Sponsors Locaux',
          desc: 'Financez des chantiers repérés dans la Zone de Dons ou publiez une prime directe. Recevez des Reçus d\'Impact avec photos et tickets de pesée.',
        },
        {
          id: 'scout',
          name: '2. L\'Éclaireur (NOUVEAU · 3%–5%)',
          tagline: 'Repérage Communautaire',
          desc: 'Signalez des dépôts sauvages par photo live géolocalisée. 0% d\'avance—rémunéré 3% à 5% uniquement après validation complète au CET.',
        },
        {
          id: 'cleaner',
          name: '3. L\'Éboueur / Nettoyeur (51%–71%)',
          tagline: 'Force Ouvrière Citoyenne',
          desc: 'Repérez les chantiers sur la carte, maintenez votre présence GPS (30m), ensachez les déchets éligibles et scannez le QR final.',
        },
        {
          id: 'driver',
          name: '4. Le Transporteur (15%–25%)',
          tagline: 'Logistique CET & Preuve de Dépôt',
          desc: 'Acceptez les courses, transportez les sacs au CET de Tevragh Zeina et enregistrez le géorepérage + le ticket de pesée officiel.',
        },
        {
          id: 'validator',
          name: '5. Le Validateur (10%–17%)',
          tagline: 'Auditeur QC & Coordination',
          desc: 'Inspectez les chantiers terminés, coordonnez la répartition multi-camions si besoin et générez le QR de paiement unique.',
        },
      ],
      poster: {
        title: 'Zone de Dons',
        subtitle: 'Global Trash Bounties · Nouakchott',
        badge: 'Sadaqah',
        lotTitle: 'Ruelle Marché District Ksar',
        scoutedBy: 'Repéré par un Éclaireur vérifié (4 % à l’achèvement)',
        fundedTag: 'Financé',
        leftTag: 'Restant',
        fundAction: 'Financer le reste',
        fundedFull: '✓ Financement Complété',
        receiptNotice: 'Reçu d\'Impact Disponible',
        receiptDesc: 'Tevragh-Zeina Rue 42 nettoyée',
        paymentMethods: 'Bankily · Masrvi · Sedad · Stripe',
        siteTag: 'Site moyen · ~12 sacs',
      },
      scout: {
        title: 'Mode Éclaireur',
        subtitle: '0% d\'avance · Payé à l\'achèvement',
        postsCapLabel: 'Non financés',
        liveCameraLock: 'Caméra Live · Galerie bloquée',
        gpsClear: 'Dédoublonnage 25m : Libre',
        gpsDuplicate: 'Verrou 25m : Dépôt déjà signalé !',
        toggleDup: 'Tester Verrou 25m',
        tierLabel: 'Estimer la taille (Part Éclaireur)',
        tierSmall: 'Petit (1–5)',
        tierMedium: 'Moyen (6–15)',
        tierLarge: 'Grand (16+)',
        pendingTracker: 'Prime conditionnelle en attente',
        zeroUpfront: 'Débloquée après QR du Validateur',
        submitBtn: 'Capturer Photo Live & Épingler',
        capReached: 'Plafond de 3 publications actives atteint',
        submittedMsg: '✓ Publié en Zone de Dons ! Règle 3 avertissements active.',
        exifLocked: 'Heure + GPS verrouillés',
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
        clearance: 'Certifié Niveau 2 · 10%–17% QC',
        scoutBtn: 'Coordination Camions',
        verifyBtn: 'Auditer le Site',
        qrBoxTitle: 'QR Code Éphémère de Paiement',
        regeneratesIn: 'Régénération dans :',
        commissionNote: 'Commission : 10% QC jusqu\'à 17% coordination (≤20% avec Éclaireur)',
      },
    },
    calculator: {
      tagline: 'Équité mathématique',
      title: 'Économie du séquestre rééquilibrée à 5 rôles',
      desc: 'Le séquestre répartit chaque prime entre les 5 rôles. Éclaireur + Validateur ne dépassent jamais 20 % ensemble, et les Nettoyeurs reçoivent toujours la plus grande part (51 %–71 %).',
      presetsLabel: 'Préréglages :',
      presetSmall: 'Niveau 1 : Petit (20 $)',
      presetMedium: 'Niveau 2 : Moyen (45 $)',
      presetLarge: 'Niveau 3 : Grand (100 $)',
      presetMega: 'Méga-zone (250 $)',
      configTitle: 'Paramètres',
      bountyPoolLabel: 'Montant total de la prime',
      minLabel: 'Min',
      maxLabel: 'Max',
      tierLabel: 'Taille du chantier',
      tierSmall: 'Petit (1–5 sacs)',
      tierMedium: 'Moyen (6–15 sacs)',
      tierLarge: 'Grand (16+ sacs)',
      tierCaps: 'max {c} nettoyeurs · {d} chauffeur(s)',
      scoutShort: 'Éclaireur',
      scoutedLabel: 'Repéré par un Éclaireur ?',
      scoutedTrue: 'Oui — l’Éclaireur touche 3 %–5 % après achèvement',
      scoutedFalse: 'Non — Publication directe du donateur (0 %)',
      validatorCoordLabel: 'Niveau de coordination du Validateur',
      validatorCoordMin: 'Contrôle standard (10 %)',
      validatorCoordMax: 'Coordination active',
      cleanersLabel: 'Nettoyeurs actifs',
      cleanersHelp: 'Réparti selon le temps passé dans la zone entre les travailleurs qui scannent le QR final du Validateur sur place (15 minutes de tolérance hors ligne).',
      truckLoadsLabel: 'Chargements vérifiés',
      truckLoadsHelp: '15 % pour 1 chargement vérifié, +5 % par chargement supplémentaire requis (plafond 25 %, un chauffeur par chargement, 3 chauffeurs max).',
      splitTitle: 'Répartition du séquestre à 5 voies',
      splitBadge: 'Calcul en direct',
      cleanersPool: 'Part des Nettoyeurs',
      cleanersSplitHelp: 'Nettoyeurs actifs',
      eachWorker: 'moy. par nettoyeur',
      driverPool: 'Part des Chauffeurs / Transporteurs',
      driverHelp: 'Chargements vérifiés',
      perDriver: 'par chauffeur',
      validatorPool: 'Validateur',
      validatorHelpActive: 'Coordination active et multi-chargements',
      validatorHelpStandard: 'Contrôle qualité indépendant et validation QR finale',
      scoutPool: 'Éclaireur',
      scoutHelpTrue: '0 % d’avance · payé uniquement après financement, achèvement et remise en décharge approuvée par le Validateur',
      scoutHelpFalse: 'Publication directe du donateur (0 %)',
      platformFee: 'Opérations de la plateforme (4 %)',
      platformHelp: 'Serveurs, API cartographique, vérification SMS, assistance',
      reconTitle: 'Contrôle de rapprochement',
      reconPct: 'Pourcentages',
      reconAmt: 'Montants',
      reconOk: 'Équilibré',
      reconRule: 'Éclaireur + Validateur ≤ 20 % · Nettoyeurs ≥ 51 %',
      footerCashless: 'Aucun espèce manipulé sur place',
      footerSameDay: 'Objectif : règlement mobile le jour même',
    },
    evidence: {
      tagline: 'Financez un chantier → Voyez la preuve',
      title: 'Le Reçu d’Impact anonymisé',
      desc: 'Chaque chantier financé se termine par un reçu public : ce qui a été nettoyé, où sont partis les déchets et comment chaque dollar a été réparti. L’identité des travailleurs et les emplacements exacts restent privés.',
      receiptBadge: 'REÇU D’IMPACT',
      jobIdLabel: 'N° de chantier',
      zoneLabel: 'Zone',
      zoneGeneralized: 'Secteur (généralisé)',
      completedLabel: 'Terminé',
      disbursedLabel: 'Montant financé',
      tierLabel: 'Chantier moyen · repéré par un Éclaireur',
      statusWork: 'Travaux',
      statusWorkValue: 'Achèvement vérifié',
      statusDisposal: 'Évacuation',
      statusDisposalValue: 'Acceptée au centre',
      statusPayout: 'Paiement de l’équipe',
      statusPayoutValue: 'Réglé',
      issuedVsSettled: '« Émis » signifie que le virement est parti ; « Réglé » signifie que le prestataire de paiement a confirmé son arrivée dans le portefeuille du travailleur.',
      chainTitle: 'Chaîne de preuves photo',
      clickToInspect: 'Choisissez une étape',
      auditLog: 'JOURNAL D’AUDIT',
      stages: [
        { label: '1. Avant', tag: 'Capture caméra en direct', desc: 'Photo initiale prise en direct dans l’application par un Éclaireur vérifié. Contrôle anti-doublon de 25 m réussi.' },
        { label: '2. Regroupé', tag: 'Sacs regroupés', desc: '12 sacs étiquetés regroupés au point de collecte approuvé par l’équipe de nettoyage.' },
        { label: '3. Évacuation', tag: 'Ticket du centre', desc: 'Chargement remis au centre de réception agréé et enregistré sur un ticket.' },
        { label: '4. Après', tag: 'Contrôle du Validateur', desc: 'Site dégagé, contrôlé par un Validateur indépendant avant le déblocage des paiements.' },
      ],
      capturedLabel: 'Capturé',
      syncedLabel: 'Synchronisé',
      redactedOverlay: 'Emplacement exact masqué · zone uniquement',
      custodyTitle: 'Chaîne de traçabilité et rapprochement des quantités',
      custodyStages: { staged: 'Regroupés par l’équipe', picked_up: 'Collectés par le transporteur', accepted: 'Acceptés par le centre' },
      bagsUnit: '{n} sacs étiquetés',
      refusedUnit: '{n} refusé(s)',
      facilityTicketLabel: 'Ticket du centre',
      facilityVerified: 'Dépôt vérifié',
      ledgerTitle: 'Répartition des paiements à 5 voies',
      roleLabels: { cleaner: 'Nettoyeurs', driver: 'Chauffeur / Transporteur', validator: 'Validateur', scout: 'Éclaireur', platform: 'Opérations de la plateforme' },
      recipientsUnit: '{n} bénéficiaire(s)',
      payoutStatus: { settled: 'Réglé', issued: 'Émis', approved_unpaid: 'Approuvé, non payé', retained: 'Retenu' },
      ledgerCheckTitle: 'Contrôle du registre : zéro écart',
      ledgerFormula: 'Fonds reçus = Sorties réglées + Approuvés non payés + Fonds inutilisés détenus',
      fundsReceived: 'Fonds reçus',
      settledOutflows: 'Sorties réglées',
      approvedUnpaid: 'Approuvés non payés',
      unusedHeld: 'Inutilisés détenus',
      discrepancyLabel: 'Écart',
      discrepancyOk: 'Équilibré',
      timelineTitle: 'Chronologie du chantier',
      privacyTitle: 'Exclu des reçus publics',
      privacyDesc: 'Pour protéger les travailleurs et leurs données, les reçus publics n’affichent jamais :',
      privacyItems: ['Coordonnées GPS exactes', 'Noms ou visages des travailleurs', 'Plaques d’immatriculation', 'Fichiers de preuve bruts', 'Identifiants de portefeuille mobile ou bancaires'],
      hashLabel: 'Empreinte d’intégrité :',
      copyHash: 'Copier',
      copied: 'Copié !',
      signatureNote: 'L’empreinte identifie l’intégralité du dossier privé, pour que les auditeurs puissent vérifier qu’il n’a pas été modifié.',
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
          title: 'Preuve de Remise à Double Couche',
          badge: 'Géorepérage + Ticket de Pesée',
          threatTitle: 'Scénario de Fraude :',
          threat: 'Un chauffeur ramasse les sacs mais les jette dans un quartier voisin pour économiser le carburant.',
          solution: 'Les chauffeurs sont payés uniquement à la livraison vérifiée. Ils doivent fournir : 1) Photo géolocalisée chargée sur site, 2) Photo benne vide dans le périmètre du CET de Tevragh Zeina, ET 3) Ticket de collecte, bon de pesée ou reçu de remise du site.',
          techSpec: 'Périmètre CET + Ticket de Pesée / Reçu Officiel',
        },
        {
          title: 'Anti-Spam Éclaireur & Caméra Live',
          badge: 'Verrou 25m · Règle 3 Fautes',
          threatTitle: 'Scénario de Fraude :',
          threat: 'Un éclaireur sature la carte de doublons, importe d\'anciennes photos ou signale des déchets fictifs/dangereux.',
          solution: '0% d\'avance et plafond de 3 publications non financées actives. L\'importation depuis la galerie est désactivée (caméra live avec EXIF/GPS uniquement), un verrou GPS de 25m bloque les doublons, et 3 avertissements entraînent une suspension définitive.',
          techSpec: 'Max 3 posts actifs · Verrou 25m · Caméra Live · 3 fautes = radiation',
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
      safetyTag: 'Sécurité des Travailleurs & Déchets Éligibles',
      safetyTitle: 'Périmètre Clair & Normes de Sécurité sur le Terrain',
      safetyDesc: 'Les primes couvrent uniquement les déchets ménagers, de marché et de voirie ensachés. Les matières dangereuses et axes routiers à trafic actif sont exclus sauf intervention d\'un partenaire agréé.',
      safetyRules: [
        '✓ Couvert : Ordures ménagères, marchés & rues',
        '✕ Exclu : Produits chimiques & déchets médicaux',
        '✕ Exclu : Voies rapides à trafic actif',
        '✓ Norme : Gants, sacs renforcés & dépôt en bordure',
      ],
    },
    vetting: {
      tagline: 'Modèle de Confiance & Onboarding',
      title: 'Matrice de Filtrage Gradué (5 Rôles)',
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
            'Contrôle anti-blanchiment standard (Passerelles de paiement)',
            'Zéro lourdeur administrative pour faciliter les micro-dons (15 $ - 500 $)',
          ],
          financialAccess: 'Dépositaire (Aucun accès aux retraits)',
        },
        {
          role: 'L\'Éclaireur (NOUVEAU)',
          target: 'Résidents, Jeunes du Quartier, Observateurs Civiques',
          frictionLevel: 'Faible Friction',
          responsibility: 'Découvre les dépôts sauvages, capture des photos GPS live et estime le niveau.',
          requirements: [
            'Numéro de téléphone vérifié + compte actif + liaison appareil',
            'Max 3 annonces non financées actives & dédoublonnage GPS 25m',
            'Caméra live obligatoire (galerie désactivée)',
            'Suspension définitive après 3 signalements abusifs ou dangereux',
          ],
          financialAccess: 'Part conditionnelle 3%–5% (0% d\'avance ; payé à l\'achèvement)',
        },
        {
          role: 'L\'Éboueur / Nettoyeur',
          target: 'Jeunes Locaux, Travailleurs Journaliers, Citoyens',
          frictionLevel: 'Faible Friction',
          responsibility: 'Collecte physique, ensachage et mise en dépôt dans le périmètre du chantier.',
          requirements: [
            'Numéro de téléphone lié au compte Bankily, Masrvi ou Sedad',
            'Hérite du contrôle KYC validé par les banques partenaires locales',
            'Selfie de présence anti-usurpation à l\'inscription',
            'Liaison matérielle de l\'appareil (anti-comptes multiples)',
          ],
          financialAccess: 'Bénéficiaire Direct (51% – 71% de la prime)',
        },
        {
          role: 'Le Transporteur',
          target: 'Chauffeurs de camionnettes et pick-ups (Hilux, Isuzu, Dyna)',
          frictionLevel: 'Friction Moyenne',
          responsibility: 'Chargement des sacs et acheminement vers la décharge agréée avec ticket de pesée.',
          requirements: [
            'Permis de conduire valide (B ou C)',
            'Carte grise du véhicule en règle',
            'Photo de la benne + ticket de pesée / reçu de remise au CET',
            'Compte mobile money actif pour paiement direct du transport',
          ],
          financialAccess: 'Bénéficiaire Direct (15% – 25% de la prime)',
        },
        {
          role: 'Le Validateur',
          target: 'Inspecteurs Civiques Certifiés, Délégués de Quartier',
          frictionLevel: 'Haute Friction',
          responsibility: 'Contrôle qualité indépendant, renfort de chauffeurs, vérification avant/après et du ticket d’évacuation, déblocage final par QR.',
          requirements: [
            'Numéro National d\'Identification (NNI) officiel vérifié',
            'Entretien d\'admission approfondi en présentiel ou vidéo',
            'Contrat légal signé avec engagement de responsabilité',
            'Période probatoire obligatoire de 10 chantiers sous tutorat',
          ],
          financialAccess: 'Autorisation de Déblocage & Honoraires QC 10%–17%',
        },
      ],
    },
    roadmap: {
      tagline: 'Stratégie d’exécution',
      title: 'Plan de déploiement',
      desc: 'Une place de marché à deux faces doit faire ses preuves avant de grandir. Nous lançons un parcours délimité, le prouvons de bout en bout et publions les résultats avant de solliciter des capitaux plus importants.',
      kpiLabel: 'CRITÈRE DE SORTIE :',
      phases: [
        {
          phase: 'Phase 01',
          timeline: 'Semaines 1 – 2',
          title: 'Micro-pilote d’amorçage',
          budget: '~300 $ autofinancés',
          focus: 'Prouver un parcours délimité de bout en bout',
          points: [
            'Franchir les 6 portes de préparation avant de publier le moindre chantier payé',
            'Réaliser 3 à 5 petits chantiers sur un parcours à Tevragh-Zeina ou Ksar',
            'Tester la capture hors ligne, le ticket du centre et le règlement Bankily/Masrvi/Sedad',
            'Recruter et accompagner les premiers Validateurs indépendants',
          ],
          milestone: 'Chaque chantier démarré rapproché',
        },
        {
          phase: 'Phase 02',
          timeline: 'Semaines 3 – 4',
          title: 'Liquidité et crédibilité locales',
          budget: 'Périmètre fixe financé par un sponsor',
          focus: 'Fiabiliser l’offre de travailleurs et fidéliser les sponsors',
          points: [
            'Étendre à un parcours de quartier avec un sponsor local à périmètre fixe',
            'Confirmer avec le centre de réception le créneau de collecte et le plan en cas de refus',
            'Publier un Reçu d’Impact anonymisé pour chaque chantier terminé',
            'Mesurer le délai entre l’achèvement et le paiement réglé des travailleurs',
          ],
          milestone: 'Tableau de bord publié',
        },
        {
          phase: 'Phase 03',
          timeline: 'Mois 2+',
          title: 'Subventions, sponsors et adaptateurs de villes',
          budget: 'Capital d’impact après preuve',
          focus: 'Ne développer que ce que le pilote a prouvé',
          points: [
            'Présenter les données publiées du pilote aux subventions communautaires et campagnes Zakat/Sadaqah',
            'Proposer aux entreprises locales des parcours sponsorisés avec reçus vérifiables',
            'Travailler avec les services municipaux pour compléter, jamais remplacer, les équipes existantes',
            'Étudier des adaptateurs pour les villes candidates de la Phase 2',
          ],
          milestone: 'Renouvellement des sponsors',
        },
      ],
      scorecardTag: 'Tableau de bord du pilote',
      scorecardTitle: 'Ce que nous mesurons et publions',
      scorecardDesc: 'Les résultats sont rapportés honnêtement, y compris les chantiers bloqués ou échoués.',
      expansionUnitLabel: 'Unité d’expansion urbaine reproductible',
      expansionUnitTitle: 'Unité d’expansion urbaine',
      expansionUnitFormula: '1 parcours délimité + 1 partenaire opérationnel local + 1 centre de réception confirmé + 1 périmètre financé + 1 rapport d’impact public anonymisé.',
      scorecardKpis: [
        { label: 'Sites vérifiés terminés', note: 'Tout chantier démarré reste au dénominateur' },
        { label: 'Coût complet par nettoyage vérifié', note: 'Main-d’œuvre, transport, contrôle et 4 % d’opérations' },
        { label: 'Déchets remis', note: 'Sacs étiquetés et tickets du centre' },
        { label: 'Achèvement → paiement réglé', note: 'Délai jusqu’à l’arrivée de l’argent dans le portefeuille' },
        { label: 'Nombre d’exceptions', note: 'Sécurité, évacuation et paiement' },
        { label: 'Taux de renouvellement des sponsors', note: 'Sponsors finançant un second périmètre' },
      ],
    },
    faq: {
      tagline: 'Foire Aux Questions',
      title: 'Questions Fréquemment Posées',
      desc: 'Tout comprendre sur le modèle Global Trash Bounties, le rôle d’Éclaireur, la conformité Zakat/Sadaqah, les versements mobiles et la vérification spatio-temporelle.',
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
          answer: 'Chaque prime financée exige une chaîne vérifiable avant tout déblocage : 1) la photo « Avant » géolocalisée prise en direct par l’Éclaireur (ou le donateur), 2) la photo des sacs regroupés prouvant le travail dans le périmètre, 3) la photo de déchargement géolocalisée du chauffeur accompagnée d’un ticket de collecte, d’un bon de pesée ou d’un reçu de remise, et 4) l’inspection finale « Après » du validateur. Le donateur reçoit cette chaîne avec la répartition détaillée par rôle ; les emplacements exacts, l’identité des travailleurs et les données de portefeuille ne sont jamais publiés.',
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
          answer: 'Le chauffeur est payé pour la remise vérifiée, pas pour la distance. Le bouton « Livré » reste verrouillé tant que le GPS ne correspond pas au site agréé (CET de Tevragh Zeina à Nouakchott), qu’une photo de la benne vide n’est pas prise dans le périmètre ET qu’un ticket de collecte, un bon de pesée ou un reçu de remise n’est pas enregistré. Cette double preuve fournit aux sponsors et aux communes une traçabilité vérifiable.',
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
        {
          id: 'faq-9',
          category: 'workers',
          question: 'Qu’est-ce qu’un Éclaireur et comment est-il payé ?',
          answer: 'Toute personne disposant d’un numéro vérifié, d’un compte actif et d’un appareil lié peut devenir Éclaireur. Il repère les sites non nettoyés, prend une photo en direct dans l’application (import depuis la galerie désactivé), estime la taille du chantier et l’épingle dans l’Espace Dons. Rien n’est versé à l’avance : il reçoit 3 % (Petit, 1–5 sacs), 4 % (Moyen, 6–15) ou 5 % (Grand, 16+) uniquement après le financement, la réalisation du travail et la validation finale. Contre le spam : 3 signalements non financés maximum, verrou anti-doublon de 25 mètres, et 3 avertissements pour signalement faux, exagéré ou dangereux entraînent une suspension définitive.',
        },
        {
          id: 'faq-10',
          category: 'workers',
          question: 'Quels déchets sont éligibles et comment les travailleurs sont-ils protégés ?',
          answer: 'Les primes couvrent les déchets ménagers, de marché et de rue ainsi que les déchets municipaux ensachés. Les produits chimiques dangereux, les déchets médicaux ou piquants et les voies rapides en circulation sont exclus, sauf prise en charge par un partenaire spécialisé agréé. Les nettoyeurs travaillent avec gants et sacs renforcés et regroupent les sacs en bord de rue dans un endroit sûr. Un signalement de déchets non éligibles est rejeté par le validateur et compte comme un avertissement.',
        },
        {
          id: 'faq-11',
          category: 'donors',
          question: 'Comment les fonds sont-ils gérés pendant le pilote ? Y a-t-il un jeton ?',
          answer: 'Il n’y a aucun jeton échangeable ni mécanisme crypto spéculatif. Pendant le pilote de Nouakchott, les moyens de paiement locaux, les séquestres et l’orientation Zakat/Sadaqah fonctionnent selon une comptabilité pilote transparente, vérifiée par des partenaires locaux. Chaque prime est détaillée sur un Reçu d’Impact présentant la répartition : Plateforme 4 %, Éclaireur 0 % ou 3 %–5 %, Validateur 10 %–17 %, Chauffeurs 15 %–25 % et Nettoyeurs 51 %–71 %. Pour toute question précise sur la Zakat, consultez également votre propre savant.',
        },
        {
          id: 'faq-12',
          category: 'mauritania',
          question: 'Global Trash Bounties peut-il être lancé dans ma ville ?',
          answer: 'Oui. Chaque ville partage le même socle mondial (carte des primes en direct, preuves GPS/photo, registre de séquestre, Reçus d’Impact), associé à un Adaptateur Opérationnel Local pour les partenaires d’élimination, le mobile money, la langue et les autorisations municipales. Un lancement commence par une unité d’expansion : 1 parcours délimité + 1 partenaire opérationnel local + 1 centre de réception confirmé + 1 périmètre financé + 1 rapport d’impact public anonymisé, mis en place lors d’un sprint de lancement de 7 jours. Utilisez le formulaire « Amener Global Trash Bounties dans ma ville » ou écrivez à jihad@dawud.dev.',
        },
        {
          id: 'faq-13',
          category: 'workers',
          question: 'Que se passe-t-il si un travailleur tombe sur quelque chose de dangereux ?',
          answer: 'Tout membre de l’équipe peut déclencher un arrêt de sécurité immédiat en cas d’objets tranchants, déchets médicaux, produits chimiques, contenants inconnus, eaux de crue ou circulation. Un arrêt ne compte jamais comme avertissement, la rémunération acquise n’est jamais retenue automatiquement et le travailleur garde le droit de signaler ce qu’il a trouvé. La rémunération est aussi protégée si le ticket du centre est retardé ou si le centre refuse une partie du chargement. Les litiges passent par un canal d’appel privé (hors application ou papier) traité par un examinateur indépendant.',
        },
        {
          id: 'faq-14',
          category: 'donors',
          question: 'Les chiffres, écrans et reçus de ce site sont-ils réels ?',
          answer: 'Non. Ce sont des maquettes interactives du pilote, fondées sur des données synthétiques, pour que donateurs, travailleurs et partenaires voient précisément comment le système est conçu. Rien ici n’est une garantie financière tant qu’un partenaire local n’a pas validé et que le pilote n’est pas rapproché. Chaque parcours payé doit d’abord franchir les 6 portes de préparation (lieu, personnes, déchets et traçabilité, argent, données et confidentialité, répétition générale).',
        },
      ],
    },
    prospectus: {
      officialBadge: 'PROSPECTUS DU PROJET',
      title: 'Global Trash Bounties',
      printBtn: 'Imprimer / PDF',
      pageLabel: 'Page',
      prevBtn: '← Précédent',
      nextBtn: 'Suivant →',
      closeLabel: 'Fermer le prospectus',
      docLabel: 'PROSPECTUS DU PROJET · PAGE',
      pageTitles: [
        'Résumé exécutif',
        'La place de marché à 5 rôles',
        'Économie du séquestre',
        'Reçu d’Impact et cycle de vie',
        'Guide des opérations terrain',
        'Lancement de ville et tableau de bord',
      ],
      summaryTitle: 'Résumé exécutif',
      summary: [
        'Global Trash Bounties est une place de marché civique de nettoyage pour toute ville confrontée aux déchets non collectés. Les donateurs financent des chantiers précis ; des équipes locales font le travail, les déchets partent vers un centre agréé, et chacun voit la preuve.',
        'La Phase 1 est un pilote phare à Nouakchott, en Mauritanie. Les calculateurs, écrans de téléphone et reçus de ce site sont des maquettes interactives du pilote, fondées sur des données synthétiques. Ce ne sont pas des garanties financières tant qu’un partenaire local n’a pas validé et que le pilote n’est pas rapproché. Aucun jeton échangeable, aucun capteur matériel obligatoire.',
      ],
      coreTitle: 'Un noyau mondial partagé',
      coreItems: [
        'Carte des primes avec chantiers repérés et financés',
        'Capture de preuves en plusieurs étapes (fonctionne hors ligne, synchronise ensuite)',
        'Registre de rapprochement pour chaque dollar entrant et sortant',
        'Reçus d’Impact publics anonymisés',
      ],
      adapterTitle: 'Adaptateur opérationnel de ville',
      adapterItems: [
        'Partenaire opérationnel local',
        'Centre de réception des déchets confirmé',
        'Moyen de paiement local (Bankily / Masrvi / Sedad à Nouakchott)',
        'Langue locale',
        'Autorisations municipales',
      ],
      rolesHeaders: ['Rôle', 'Responsabilité', 'Vérification'],
      roles: [
        { role: 'Publieur / Donateur', resp: 'Finance des chantiers repérés précis ou des fonds communautaires.', vetting: 'Sans friction : e-mail/OTP + contrôle LBC de la passerelle de paiement.' },
        { role: 'Éclaireur (3 %–5 %)', resp: 'Repère les sites non nettoyés, prend des photos GPS en direct, propose la taille, signale les doublons. 0 % d’avance.', vetting: 'Faible friction : téléphone vérifié, compte, appareil lié. Max 3 publications non financées, anti-doublon 25 m, caméra en direct uniquement, 3 avertissements.' },
        { role: 'Nettoyeur (51 %–71 %)', resp: 'Ensache et regroupe les déchets éligibles au point de collecte approuvé.', vetting: 'Faible friction : téléphone lié à Bankily/Masrvi/Sedad, selfie de vivacité, liaison IMEI de l’appareil.' },
        { role: 'Chauffeur / Transporteur (15 %–25 %)', resp: 'Collecte les sacs regroupés et les livre à un centre agréé.', vetting: 'Friction moyenne : permis de conduire, carte grise, photos du véhicule.' },
        { role: 'Validateur (10 %–17 %)', resp: 'Contrôle qualité indépendant, renfort de chauffeurs, vérification avant/après et du ticket d’évacuation, déblocage final par QR.', vetting: 'Friction élevée : carte d’identité nationale (NNI), entretien en direct, accord signé, 10 chantiers en binôme.' },
      ],
      econHeaders: ['Partie prenante', 'Part', 'Règle'],
      econRows: [
        { name: 'Opérations de la plateforme', pct: '4 %', logic: 'Fixe : serveurs, API cartographique, vérification SMS, assistance.' },
        { name: 'Éclaireur', pct: '0 % ou 3 %–5 %', logic: '3 % petit, 4 % moyen, 5 % grand ; 0 % pour une publication directe. Payé seulement après achèvement.' },
        { name: 'Validateur', pct: '10 %–17 %', logic: '10 % contrôle standard, jusqu’à 17 % en coordination active ; Éclaireur + Validateur ≤ 20 %.' },
        { name: 'Chauffeurs / Transporteurs', pct: '15 %–25 %', logic: '15 % pour 1 chargement, +5 % par chargement requis en plus, 3 chauffeurs max.' },
        { name: 'Nettoyeurs', pct: '51 %–71 %', logic: 'Toujours la plus grande part ; répartie selon le temps dans la zone au scan QR final.' },
      ],
      tiersTitle: 'Niveaux de chantier',
      tiers: [
        'Petit : 1–5 sacs étiquetés · jusqu’à 3 nettoyeurs · 1 chauffeur · Éclaireur 3 %',
        'Moyen : 6–15 sacs étiquetés · jusqu’à 5 nettoyeurs · 2 chauffeurs · Éclaireur 4 %',
        'Grand : 16+ sacs étiquetés · jusqu’à 10 nettoyeurs · 3 chauffeurs · Éclaireur 5 %',
      ],
      receiptIntro: 'Exemple synthétique : un chantier moyen de 50 $ (NKC-PILOT-01). Le donateur voit la répartition par rôle, la chaîne de traçabilité et le contrôle du registre — jamais l’identité des travailleurs.',
      contactTitle: 'Contact',
      contactDesc: 'Lancements de villes, parrainages et partenariats municipaux :',
    },
    footer: {
      cityCtaTag: 'Expansion Mondiale',
      cityCtaTitle: 'Déployer Global Trash Bounties dans ma ville',
      cityCtaDesc: 'Lancez un Adaptateur Opérationnel dans votre quartier avec partenaires d\'évacuation locaux, paiements mobiles et Reçus d\'Impact vérifiables.',
      cityCtaBtn: 'Lancer Global Trash Bounties dans ma ville',
      desc: 'Une place de marché civique mondiale transformant les déchets urbains en emplois locaux vérifiés et en impact Sadaqah & Zakat transparent—Phase 1 à Nouakchott.',
      location: 'Noyau Global · Pilote Phase 1 : Nouakchott, Mauritanie',
      archTitle: 'L\'Architecture',
      trustTitle: 'Sécurité & Confiance',
      docTitle: 'Documentation',
      prospectusLink: 'Lire le Prospectus Officiel →',
      contactInquiries: 'Pour lancements de ville, conventions municipales ou mécénat RSE :',
      rights: 'Global Trash Bounties. Initiative civique pour la dignité urbaine.',
      integrations: 'Noyau Partagé + Adaptateur Ville · Pilote Nouakchott (Bankily / Masrvi / Sedad)',
    },
    ops: {
      blueprintBadge: 'Maquette interactive du pilote · Données synthétiques',
      blueprintNote: 'Les chiffres, écrans et reçus présentés ici sont des données synthétiques de planification. Ce ne sont pas des garanties financières tant qu’un partenaire local n’a pas validé et que le pilote n’est pas rapproché.',
      donorMsgTag: 'Pour les donateurs',
      donorSteps: [
        { title: 'Financez un chantier', desc: 'Choisissez un site repéré précis ou un fonds communautaire.' },
        { title: 'Voyez la preuve', desc: 'Recevez un reçu avec photos avant/après, ticket du centre et répartition exacte.' },
      ],
      workerMsgTag: 'Pour les travailleurs',
      workerSteps: [
        { title: 'Ce que ça paie', desc: 'La fiche du chantier affiche votre part avant que vous l’acceptiez.' },
        { title: 'Ce qu’on peut ramasser sans danger', desc: 'Déchets ménagers, de marché et de rue uniquement. Arrêtez-vous si quelque chose semble dangereux.' },
        { title: 'Comment être payé', desc: 'Scannez le QR du Validateur sur place ; le paiement arrive sur votre portefeuille mobile.' },
      ],
      timelineTag: 'Cycle de vie du chantier',
      timelineTitle: 'Chaque chantier suit 11 étapes ordonnées',
      timelineDesc: 'Chaque étape est enregistrée avec son heure de capture et son heure de synchronisation : le travail fait hors ligne n’est jamais perdu.',
      statuses: {
        reported: 'Signalé',
        screened: 'Examiné',
        costed: 'Chiffré',
        funded: 'Financé',
        claimed: 'Attribué',
        cleaned: 'Nettoyé',
        picked_up: 'Collecté',
        accepted_at_disposal: 'Accepté au centre',
        reviewed: 'Contrôlé',
        payout_issued: 'Paiement émis',
        payout_settled: 'Paiement réglé',
      },
      exceptionsLabel: 'Cas d’exception',
      exceptions: [
        { name: 'En pause', desc: 'Arrêt de sécurité, météo ou autorisation en attente.' },
        { name: 'Contesté', desc: 'Preuves ou quantités incohérentes ; transmis à un examinateur indépendant.' },
        { name: 'Annulé', desc: 'Les fonds inutilisés sont restitués ou réaffectés, et la décision est consignée.' },
      ],
      gatesTag: 'Préparation du parcours',
      gatesTitle: '6 portes à franchir avant de publier un chantier payé',
      gatesDesc: 'Un parcours n’ouvre que lorsque chaque porte est validée. Chacune protège les travailleurs, les donateurs ou le quartier.',
      gates: [
        { name: 'Lieu', items: ['Autorisation écrite du site ou du propriétaire', 'Vérification qu’aucune équipe municipale ou prestataire n’est évincée'] },
        { name: 'Personnes', items: ['Responsable opérationnel local et suppléant nommé', 'Briefing sécurité dans la langue choisie par l’équipe', 'Examinateur indépendant désigné'] },
        { name: 'Déchets et traçabilité', items: ['Liste des déchets non dangereux autorisés', 'Créneau de collecte confirmé', 'Centre de réception agréé avec ticket type', 'Plan en cas de refus de chargement'] },
        { name: 'Argent', items: ['Chantier entièrement financé et encaissé, plus une réserve', 'Aucune publication sur des promesses non confirmées', 'Rémunération nette claire', 'Solution de repli si le prestataire de paiement échoue'] },
        { name: 'Données et confidentialité', items: ['Consentement des participants', 'File de capture hors ligne à faible débit (heure de capture vs heure de synchronisation)', 'Relecture d’anonymisation avant publication'] },
        { name: 'Répétition générale', items: ['Parcours normal répété de bout en bout', 'Exercices d’exception : doublon, arrêt pour danger, refus partiel, virement au statut inconnu, perte de signal'] },
      ],
      stopTag: 'Protection des travailleurs',
      stopTitle: 'Droit d’arrêt inconditionnel',
      stopDesc: 'Tout membre de l’équipe peut arrêter le chantier immédiatement pour raison de sécurité. Il garde le droit de le signaler, et sa rémunération acquise n’est jamais retenue automatiquement.',
      stopTriggersLabel: 'Arrêt immédiat en cas de',
      stopTriggers: ['Objets tranchants', 'Déchets médicaux', 'Produits chimiques', 'Contenants inconnus', 'Eaux de crue', 'Circulation'],
      stopProtectionsLabel: 'Protections',
      stopProtections: [
        'La rémunération acquise est protégée si le ticket du centre est retardé',
        'La rémunération acquise est protégée si le centre refuse une partie du chargement',
        'Canal d’appel privé (hors application ou papier) traité par un examinateur indépendant',
        'Un arrêt de sécurité ne compte jamais comme avertissement',
      ],
      separationTitle: 'Séparation des tâches',
      separationDesc: 'Personne ne peut valider son propre travail, approuver son propre paiement ou modifier les totaux du registre après acceptation.',
      disposalTitle: 'Preuve d’évacuation à double niveau',
      disposalLayers: [
        { title: 'Niveau 1 · Preuve du transporteur', desc: 'Photo du chargement au point de collecte et pointage dans l’application au centre agréé.' },
        { title: 'Niveau 2 · Registre du centre', desc: 'Ticket ou bon de pesée indiquant le nombre de sacs acceptés ou refusés.' },
      ],
      sprintTag: 'Sprint de lancement en 7 jours',
      sprintTitle: 'Du premier appel au premier nettoyage vérifié en une semaine',
      sprintDesc: 'Chaque nouvelle ville suit le même sprint court pour mettre en place son adaptateur opérationnel.',
      sprintDays: [
        { day: 'Jour 1', title: 'Partenaire et parcours', desc: 'Rencontre avec l’opérateur local et repérage du parcours candidat.' },
        { day: 'Jour 2', title: 'Autorisations', desc: 'Autorisation du site et vérification de non-éviction.' },
        { day: 'Jour 3', title: 'Centre de réception', desc: 'Confirmer le centre, le créneau de collecte et le ticket type.' },
        { day: 'Jour 4', title: 'Fonds et paiement', desc: 'Encaisser le financement et tester un petit paiement de travailleur.' },
        { day: 'Jour 5', title: 'Intégration de l’équipe', desc: 'Briefing sécurité, consentement et configuration des appareils.' },
        { day: 'Jour 6', title: 'Répétition', desc: 'Répéter le parcours normal et les 5 exercices d’exception.' },
        { day: 'Jour 7', title: 'Premier chantier et reçu', desc: 'Réaliser un chantier vérifié et publier son reçu anonymisé.' },
      ],
      qualificationTitle: 'Ordre de qualification des partenaires',
      qualificationOrder: [
        'Opérateur local et adéquation du site',
        'Sponsor du pilote à périmètre fixe',
        'Subventions communautaires',
        'Capital d’impact après preuve',
      ],
      citiesTag: 'Parcours multi-villes',
      citiesTitle: 'Pilote phare de Phase 1 et candidates de recherche de Phase 2',
      citiesDesc: 'Un noyau partagé et un nouvel adaptateur opérationnel pour chaque ville.',
      cities: [
        { name: 'Nouakchott, Mauritanie', status: 'Phase 1 · Pilote phare', note: 'Bankily / Masrvi / Sedad · arabe et français' },
        { name: 'Atlanta (West End), États-Unis', status: 'Phase 2 · Candidate de recherche', note: 'Étude d’adaptateur illustrative' },
        { name: 'Los Angeles, États-Unis', status: 'Phase 2 · Candidate de recherche', note: 'Étude d’adaptateur illustrative' },
        { name: 'Accra, Ghana', status: 'Phase 2 · Candidate de recherche', note: 'Étude d’adaptateur illustrative' },
      ],
      citiesDisclaimer: 'Les villes de Phase 2 sont uniquement des candidates de recherche à titre illustratif. Aucun soutien d’une ville ou d’une organisation n’est sous-entendu.',
    },
    cityForm: {
      badge: 'Qualification des partenaires',
      title: 'Lancer Global Trash Bounties dans ma ville',
      subtitle: 'Chaque nouvelle ville démarre par un sprint de mise en place de 7 jours. Nous qualifions les partenaires dans un ordre fixe, pour qu’aucun travailleur ne soit envoyé sur un parcours non financé ou dangereux.',
      qualificationLabel: 'Ordre de qualification des partenaires',
      validationError: 'Veuillez indiquer votre nom complet, une adresse e-mail valide, ainsi que votre ville et pays.',
      selectPlaceholder: 'Choisir…',
      notProvided: 'Non renseigné',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'ex. : Amina Diallo',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      phoneLabel: 'Téléphone / WhatsApp (facultatif)',
      phonePlaceholder: '+222 ...',
      cityLabel: 'Ville et pays',
      cityPlaceholder: 'ex. : Dakar, Sénégal',
      roleLabel: 'Organisation / Type de rôle',
      roleOptions: [
        'Responsable de quartier / communautaire',
        'Opérateur local de déchets / Transporteur',
        'Entreprise locale / Sponsor',
        'ONG / Zakat / Fondation civique',
        'Représentant municipal / Travaux publics',
      ],
      collabLabel: 'Comment souhaitez-vous collaborer ?',
      collabOptions: [
        'Co-concevoir un pilote opérationnel local',
        'Parrainer / financer un parcours de nettoyage défini',
        'Devenir transporteur agréé / centre de réception',
        'Explorer une subvention ou un alignement institutionnel',
      ],
      readinessLabel: 'Préparation : cochez ce qui est déjà en place',
      readinessOptions: [
        'Nous avons un parcours cible approuvé ou un partenaire de quartier',
        'Nous avons accès à un centre de réception des déchets agréé',
        'Nous disposons d’un paiement mobile local ou instantané pour les travailleurs',
        'Nous avons un financement initial (sponsor ou subvention) prêt à cadrer',
      ],
      readinessNone: 'Rien pour l’instant',
      payoutLabel: 'Moyen de paiement local préféré',
      payoutOptions: [
        'Argent mobile (Bankily, Wave, M-Pesa, Orange Money, etc.)',
        'Virement bancaire local',
        'Stablecoin / Crypto',
        'Autre',
      ],
      scopeLabel: 'Périmètre du pilote visé',
      scopeOptions: [
        'Micro-pilote (3–5 chantiers / 300–1 000 $)',
        'Parcours de quartier (1 000–5 000 $)',
        'Programme de district / multi-parcours (5 000 $+)',
        'D’abord une conversation exploratoire',
      ],
      areaLabel: 'Décrivez la zone ciblée, la couverture actuelle d’assainissement et les partenaires locaux',
      areaPlaceholder: 'Quelles rues ou quel quartier ? Qui y collecte les déchets aujourd’hui ? Quels partenaires locaux pourraient aider ?',
      directEmailNote: 'Ou écrivez-nous directement :',
      submitBtn: 'Générer la fiche de qualification',
      submittingBtn: 'Envoi…',
      summaryHeader: 'GLOBAL TRASH BOUNTIES — FICHE DE QUALIFICATION POUR LE LANCEMENT D’UNE VILLE',
      confirmTitle: 'Votre fiche de qualification est prête',
      confirmDesc: 'Envoyez-la-nous par e-mail ou copiez-la pour la partager avec vos partenaires.',
      sendEmailBtn: 'Envoyer par e-mail',
      copyBtn: 'Copier la fiche',
      copiedBtn: 'Copié !',
      editBtn: 'Modifier',
      closeLabel: 'Fermer',
      savedNote: 'Fiche reçue. Nous vous répondrons par e-mail.',
      saveFailedNote: 'Impossible d’enregistrer votre fiche en ligne. Envoyez-la par e-mail ou copiez-la pour ne pas la perdre.',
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
      bringToCityBtn: 'أطلقها في مدينتي',
      civicSubtitle: 'سوق مدني عالمي للنظافة',
      moreBtn: 'المزيد',
      menuLabel: 'القائمة',
      languageLabel: 'اللغة',
      currencyLabel: 'العملة',
      toggleMenu: 'فتح أو إغلاق القائمة',
    },
    hero: {
      kickerLoc: 'عالمي · المرحلة 1: نواكشوط',
      kickerProtocol: 'نواة موحدة + محول تشغيل محلي للمدينة',
      kickerMobile: 'جاهز لبنكيلي ومصرفي وسداد',
      titleLine1: 'نظافة لمدننا.',
      titleLine2: 'وكرامة لأهلنا.',
      desc: 'Global Trash Bounties هو سوق مدني عالمي لتنظيف الأحياء مصمم لأي مدينة تعاني من تراكم النفايات، وينطلق بتجربته الرائدة في نواكشوط، موريتانيا. يجمع بين الضمان الذكي وتوثيق GPS/الكاميرا وقنوات الدفع المحلية ضمن محاسبة تجريبية شفافة.',
      ctaDemo: 'جرّب المحاكي (5 أدوار)',
      ctaCalculator: 'احسب توزيع المكافأة',
      ctaProspectus: 'قراءة الوثيقة الرسمية كاملة ←',
      statLabor: '51% – 71%',
      statLaborLabel: 'حصة عمال النظافة',
      statPayout: 'في نفس اليوم',
      statPayoutLabel: 'الدفع عبر المحافظ المحلية',
      statEvidence: 'موثق 100%',
      statEvidenceLabel: 'صور + وصل وزن المكب',
      statTiers: '5 أدوار',
      statTiersLabel: 'نموذج الضمان والفرز',
    },
    pillars: {
      tagline: 'نواة موحدة + محول تشغيل محلي للمدينة',
      title: 'نواة برمجية عالمية واحدة، مكيّفة لكل مدينة',
      desc: 'تجمع Global Trash Bounties بين نواة برمجية عالمية (خريطة المهام الحية، إثبات العمل بالـ GPS والكاميرا، دفتر الضمان الذكي، وإيصالات الأثر المفصلة) ومحول تشغيل محلي لكل مدينة (شركاء التخلص المعتمدون، بنكيلي/مصرفي/سداد، اللغة المحلية، والتراخيص البلدية).',
      p1Tag: 'الركيزة 01',
      p1Title: 'قوة استجابة مدنية سريعة',
      p1Desc: 'بدلاً من انتظار شاحنات البلدية لأسابيع، يتعاون الكشّافون وعمال النظافة المحليون كفريق استجابة سريعة. المكافآت تحول الأزقة الملوثة إلى فضاءات عامة نظيفة وآمنة.',
      p1Footer: 'تنسيق 5 أدوار · تتبع جغرافي 100%',
      p2Tag: 'الركيزة 02',
      p2Title: 'سبل عيش مباشرة وكرامة',
      p2Desc: 'خلق فرص عمل يومية فورية للشباب والناقلين دون حسابات بنكية تقليدية. تتم المدفوعات التجريبية عبر شبكات المحافظ المحلية (بنكيلي ومصرفي وسداد في نواكشوط) بتحقق الشركاء المحليين.',
      p2Footer: 'محافظ إلكترونية محلية · بلا رسوم بنكية',
      p3Tag: 'الركيزة 03',
      p3Title: 'صدقة وزكاة قابلة للتدقيق',
      p3Desc: 'تفتقر الصدقات التقليدية عادةً إلى الشفافية. يُصدر نظامنا التجريبي "إيصال أثر" مفصلاً بالإحداثيات، وصور قبل/بعد، ووصل الوزن من المكب، وتفاصيل الصرف الدقيقة.',
      p3Footer: 'تحقيق التمليك المباشر · محاسبة تجريبية شفافة',
      calloutTitle: 'التجربة الرائدة المرحلة 1: نواكشوط، موريتانيا —',
      calloutDesc: 'تسرّع الرياح الساحلية انتشار البلاستيك في الأزقة. عبر وحدة التوسع القابلة للتكرار (1 مسار محدد + 1 شريك تشغيل محلي + 1 مرفق استقبال مؤكد + 1 نطاق ممول + 1 تقرير أثر عام آمن) نتوسع بسلاسة لأي مدينة.',
      calloutLink: 'استكشف مراحل العمل الست ←',
    },
    workflow: {
      tagline: 'بروتوكول التنفيذ الميداني',
      title: 'دورة العمل في ست مراحل تشغيلية',
      desc: 'من تثبيت الكشّاف لموقع النفايات عبر GPS، إلى الشارع النظيف، فالتسليم الموثّق في المكب، وصولاً إلى الدفع عبر الهاتف في اليوم نفسه: هكذا يعمل النظام على الأرض.',
      stageLabel: 'تنفيذ المرحلة',
      securityTitle: 'ضمانات مكافحة الاحتيال والسلامة',
      primaryActor: 'المسؤول المباشر',
      nextStep: 'المرحلة التالية',
      systemLog: 'سجل النظام اللحظي',
      steps: [
        {
          step: '01',
          title: 'الرصد والتثبيت',
          actor: 'الكشّاف (أو المتبرع مباشرة)',
          summary: 'رصد بؤرة النفايات وتصويرها مباشرة وتقدير حجمها.',
          details: 'يرصد الكشّاف من أبناء الحي موقعاً غير منظّف، فيلتقط صورة مباشرة داخل التطبيق مع بيانات GPS وتوقيت يصعب التلاعب بها، ويقدّر حجم المهمة (صغيرة 1–5 أكياس، متوسطة 6–15، كبيرة 16+)، ثم يثبّتها في منطقة التبرعات. ويمكن للمتبرع أيضاً نشر مكافأة مباشرة دون كشّاف (حصة الكشّاف 0%).',
          securityLock: 'رفع الصور من المعرض معطّل · قفل تكرار بنطاق 25 متراً · 3 بلاغات غير ممولة كحد أقصى · 3 إنذارات = إيقاف دائم. لا يحصل الكشّاف على أي مبلغ مسبقاً.',
          systemReq: 'تصوير مباشر + فحص تكرار GPS لمسافة 25م + 3 بلاغات غير ممولة كحد أقصى',
        },
        {
          step: '02',
          title: 'التمويل والحجز',
          actor: 'الناشر / المتبرع',
          summary: 'يموّل المتبرع البلاغ، وتُحفظ الأموال في صندوق الضمان التجريبي.',
          details: 'يموّل متبرع أو راعٍ أو صندوق مجتمعي البلاغ أو مكافأة مباشرة. خلال المرحلة التجريبية تُحفظ الأموال في صندوق ضمان شفاف عبر وسائل الدفع المحلية (بنكيلي، مصرفي، سداد في نواكشوط) أو البطاقة، وتُسوّى وفق محاسبة تجريبية معلنة ويتحقق منها الشريك المحلي.',
          securityLock: 'لا تُصرف الأموال إلا بعد اكتمال سلسلة التدقيق كاملة، وكل حركة مالية مفصّلة في إيصال الأثر.',
          systemReq: 'تأكيد الإيداع في صندوق الضمان التجريبي',
        },
        {
          step: '03',
          title: 'التنظيف والتجميع',
          actor: 'عمال النظافة',
          summary: 'يدخل العمال النطاق الجغرافي ويعبّئون النفايات المؤهلة ويجمعونها.',
          details: 'يقبل عمال النظافة المعتمدون المهمة ويعملون داخل نطاق 30 متراً بينما تسجّل هواتفهم مدة التواجد. يعبّئون نفايات المنازل والأسواق والشوارع في أكياس متينة مرتدين القفازات، ويجمعونها عند نقطة على حافة الطريق. المواد الكيميائية الخطرة والنفايات الطبية والحادة ومناطق الطرق السريعة النشطة مستثناة.',
          securityLock: 'يجب أن يبقى GPS الهاتف داخل نطاق 30 متراً؛ المغادرة المبكرة تُسقط الحصة. النفايات غير المؤهلة يُبلَّغ عنها ولا تُلمس.',
          systemReq: 'تواجد ≥ 30 دقيقة + ربط الجهاز + معيار معدات الوقاية وتجميع الأكياس',
        },
        {
          step: '04',
          title: 'النقل والتسليم',
          actor: 'السائق',
          summary: 'نقل الأكياس إلى المنشأة المعتمدة مع إثبات مزدوج.',
          details: 'يصوّر السائق المسجّل شاحنته محمّلة في الموقع، وينقل الأكياس إلى المنشأة البلدية المعتمدة (مركز الطمر الفني بتفرغ زينة في نواكشوط)، ويصوّر الصندوق فارغاً داخل نطاق المنشأة، ثم يسجّل تذكرة جمع أو وصل وزن أو إيصال تسليم من المنشأة.',
          securityLock: 'إثبات مزدوج: تسجيل الوصول الجغرافي ووثيقة تسليم من المنشأة. بلا وثيقة لا يُصرف أجر النقل.',
          systemReq: 'مطابقة نطاق المنشأة + وصل الوزن / إيصال التسليم',
        },
        {
          step: '05',
          title: 'التحقق الميداني',
          actor: 'المدقق',
          summary: 'يفحص المدقق الموقع ويراجع بلاغ الكشّاف وينسّق الإرسال.',
          details: 'يزور مدقق معتمد الموقع المنظّف، ويتأكد من خلوّه من أي مخلفات، ويطابق عدد الأكياس مع وثيقة التسليم، ويراجع بلاغ الكشّاف الأصلي. يُرفض البلاغ المزيّف أو المبالغ فيه أو الخطر ويُسجّل إنذار على صاحبه. وفي المهام الكبيرة ينسّق المدقق إرسال عدة شاحنات.',
          securityLock: 'التوزيع الخوارزمي العشوائي يمنع التواطؤ؛ ومجموع حصتي الكشّاف والمدقق لا يتجاوز 20%.',
          systemReq: 'تأكيد نظافة الموقع + تدقيق الصور ووثيقة التسليم',
        },
        {
          step: '06',
          title: 'صرف المستحقات عبر QR',
          actor: 'العمال والسائقون والكشّاف',
          summary: 'رمز QR لمرة واحدة يصرف الحصص إلى المحافظ الهاتفية.',
          details: 'يولّد المدقق رمز QR لمرة واحدة في الموقع، فيمسحه العمال والسائقون الحاضرون ليُصرف التوزيع: عمال النظافة 51%–71%، السائقون 15%–25%، المدقق 10%–17%، الكشّاف 3%–5% (إن وُجد)، المنصة 4%. يتم الدفع في اليوم نفسه عبر المحافظ الهاتفية المحلية.',
          securityLock: 'لا نقود في الموقع ولا وسطاء؛ كل تحويل مسجّل في إيصال الأثر.',
          systemReq: 'مسح QR لمرة واحدة · صرف هاتفي في اليوم نفسه',
        },
      ],
    },
    demo: {
      tagline: 'محاكي تفاعلي حي لـ 5 أدوار',
      title: 'عِش تجربة المنظومة بالكامل',
      desc: 'خمسة أدوار متخصصة تعمل بتناغم عبر الضمان الذكي والمحافظ المحلية. اختر أي دور لاختبار واجهة التطبيق الميدانية.',
      simulatorActive: 'وضع المحاكي التفاعلي مفعّل',
      allActionsLive: 'جميع الأزرار تفاعلية وقابلة للنقر',
      status4G: '4G · شبكة موريتانيا',
      roles: [
        {
          id: 'poster',
          name: '1. المموّل / المتبرع',
          tagline: 'صدقات دولية ورعاة محليون',
          desc: 'موّل المهام المرصودة في منطقة التبرعات أو أنشئ مهمة مباشرة. استلم إيصال أثر موثق بالصور ووصل الوزن وتفاصيل الصرف.',
        },
        {
          id: 'scout',
          name: '2. الكشّاف (جديد · 3%–5%)',
          tagline: 'اكتشاف البؤر المجتمعي',
          desc: 'ارصد المواقع الملوثة بصور حية مقيدة بـ GPS وقدّر حجمها. 0% مقدماً—يُصرف 3%–5% فقط بعد الإنجاز الكامل واعتماد المدقق.',
        },
        {
          id: 'cleaner',
          name: '3. عامل النظافة (51%–71%)',
          tagline: 'سواعد الشباب وعمال اليومية',
          desc: 'ابحث عن الفرص على الخريطة، وحافظ على تواجدك داخل نطاق 30م، وعبئ النفايات المؤهلة، وامسح رمز QR للدفع الفوري.',
        },
        {
          id: 'driver',
          name: '4. سائق الشاحنة (15%–25%)',
          tagline: 'النقل للمكب وتوثيق التسليم',
          desc: 'اقبل طلبات النقل، وانقل الأكياس إلى مركز الطمر (CET)، وسجل إثبات النطاق الجغرافي مع وصل الوزن أو تذكرة التسليم.',
        },
        {
          id: 'validator',
          name: '5. المدقق الميداني (10%–17%)',
          tagline: 'مراقب الجودة وتنسيق الشاحنات',
          desc: 'عاين نظافة المواقع المكتملة، ونسّق إرسال شاحنات إضافية عند الحاجة، وأصدر رمز QR الأحادي لصرف الأجور.',
        },
      ],
      poster: {
        title: 'منطقة التبرعات',
        subtitle: 'Global Trash Bounties · نواكشوط',
        badge: 'صدقة جارية',
        lotTitle: 'زقاق خلفي بسوق مقاطعة القصر',
        scoutedBy: 'رصده كشّاف موثّق (4% عند الإنجاز)',
        fundedTag: 'مكتمل التمويل',
        leftTag: 'المتبقي',
        fundAction: 'تمويل المبلغ المتبقي',
        fundedFull: '✓ تم التمويل بالكامل',
        receiptNotice: 'إيصال الأثر جاهز للمعاينة',
        receiptDesc: 'تم إنجاز شارع 42 بتفرغ زينة',
        paymentMethods: 'بنكيلي · مصرفي · سداد · بطاقات',
        siteTag: 'موقع متوسط · نحو 12 كيساً',
      },
      scout: {
        title: 'وضع الكشّاف الميداني',
        subtitle: '0% مقدماً · يُصرف عند الإنجاز',
        postsCapLabel: 'غير ممولة',
        liveCameraLock: 'كاميرا حية فقط · الألبوم معطل',
        gpsClear: 'فحص تكرار 25م: متاح (لا يوجد تداخل)',
        gpsDuplicate: 'قفل 25م: موقع مرصود بالفعل!',
        toggleDup: 'اختبر قفل 25م',
        tierLabel: 'تقدير حجم المهمة (حصة الكشّاف)',
        tierSmall: 'صغير (1–5)',
        tierMedium: 'متوسط (6–15)',
        tierLarge: 'كبير (16+)',
        pendingTracker: 'مكافأة مشروطة قيد الانتظار',
        zeroUpfront: 'تُصرف بعد اعتماد رمز QR للمدقق',
        submitBtn: 'التقاط صورة حية وتثبيت الموقع',
        capReached: 'تم بلوغ الحد الأقصى (3 مهام غير ممولة)',
        submittedMsg: '✓ تم التثبيت في منطقة التبرعات! نظام 3 مخالفات نشط.',
        exifLocked: 'الوقت والموقع مقفلان',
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
        clearance: 'اعتماد رسمي مستوى 2 · 10%–17% تدقيق',
        scoutBtn: 'تنسيق الشاحنات',
        verifyBtn: 'معاينة الموقع',
        qrBoxTitle: 'رمز QR اللحظي لصرف الأجور',
        regeneratesIn: 'يتجدد تلقائياً خلال:',
        commissionNote: 'العمولة: 10% تدقيق حتى 17% تنسيق (سقف 20% مع الكشّاف)',
      },
    },
    calculator: {
      tagline: 'عدالة حسابية',
      title: 'اقتصاديات الضمان المتوازنة للأدوار الخمسة',
      desc: 'يوزّع الضمان كل مكافأة على الأدوار الخمسة. لا تتجاوز حصتا الكشّاف والمدقق معاً 20%، ويحصل عمال النظافة دائماً على الحصة الأكبر (51%–71%).',
      presetsLabel: 'إعدادات جاهزة:',
      presetSmall: 'المستوى 1: صغير (20$)',
      presetMedium: 'المستوى 2: متوسط (45$)',
      presetLarge: 'المستوى 3: كبير (100$)',
      presetMega: 'منطقة كبرى (250$)',
      configTitle: 'ضبط المعايير',
      bountyPoolLabel: 'إجمالي المكافأة',
      minLabel: 'الحد الأدنى',
      maxLabel: 'الحد الأقصى',
      tierLabel: 'حجم المهمة',
      tierSmall: 'صغيرة (1–5 أكياس)',
      tierMedium: 'متوسطة (6–15 كيساً)',
      tierLarge: 'كبيرة (16+ كيساً)',
      tierCaps: 'حتى {c} عمال · {d} سائق',
      scoutShort: 'كشّاف',
      scoutedLabel: 'هل اكتشفها كشّاف؟',
      scoutedTrue: 'نعم — يحصل الكشّاف على 3%–5% بعد الإنجاز',
      scoutedFalse: 'لا — نشر مباشر من المتبرع (0% للكشّاف)',
      validatorCoordLabel: 'مستوى تنسيق المدقق',
      validatorCoordMin: 'تدقيق عادي (10%)',
      validatorCoordMax: 'تنسيق نشط',
      cleanersLabel: 'عمال النظافة النشطون',
      cleanersHelp: 'تُقسّم حسب مدة التواجد في النطاق بين العمال الذين يمسحون رمز QR النهائي للمدقق في الموقع (مع مهلة 15 دقيقة لإعادة الاتصال).',
      truckLoadsLabel: 'حمولات السائقين الموثقة',
      truckLoadsHelp: '15% لحمولة واحدة موثقة، و+5% لكل حمولة إضافية لازمة (بحد أقصى 25%، سائق لكل حمولة، 3 سائقين كحد أقصى).',
      splitTitle: 'توزيع الضمان على خمسة أطراف',
      splitBadge: 'حساب مباشر',
      cleanersPool: 'حصة عمال النظافة',
      cleanersSplitHelp: 'العمال النشطون',
      eachWorker: 'متوسط لكل عامل',
      driverPool: 'حصة السائقين / الناقلين',
      driverHelp: 'الحمولات الموثقة',
      perDriver: 'لكل سائق',
      validatorPool: 'المدقق',
      validatorHelpActive: 'تنسيق نشط ومتعدد الحمولات',
      validatorHelpStandard: 'تدقيق مستقل عادي واعتماد رمز QR النهائي',
      scoutPool: 'الكشّاف',
      scoutHelpTrue: '0% مقدماً · يُصرف فقط بعد التمويل والإنجاز واعتماد المدقق لتسليم النفايات',
      scoutHelpFalse: 'نشر مباشر من المتبرع (0% للكشّاف)',
      platformFee: 'تشغيل المنصة (4%)',
      platformHelp: 'الخوادم، واجهة الخرائط، التحقق عبر الرسائل، الدعم',
      reconTitle: 'فحص المطابقة',
      reconPct: 'النسب',
      reconAmt: 'المبالغ',
      reconOk: 'متوازن',
      reconRule: 'الكشّاف + المدقق ≤ 20% · عمال النظافة ≥ 51%',
      footerCashless: 'لا تداول للنقد في الموقع',
      footerSameDay: 'الهدف: تسوية عبر الهاتف في اليوم نفسه',
    },
    evidence: {
      tagline: 'موّل مهمة ← شاهد الإثبات',
      title: 'إيصال الأثر المحجوب البيانات',
      desc: 'تنتهي كل مهمة ممولة بإيصال عام: ما الذي نُظّف، وأين ذهبت النفايات، وكيف وُزّع كل دولار. تبقى هويات العمال والمواقع الدقيقة خاصة.',
      receiptBadge: 'إيصال الأثر',
      jobIdLabel: 'رقم المهمة',
      zoneLabel: 'المنطقة',
      zoneGeneralized: 'قطاع (معمّم)',
      completedLabel: 'تاريخ الإنجاز',
      disbursedLabel: 'إجمالي التمويل',
      tierLabel: 'مهمة متوسطة · اكتشفها كشّاف',
      statusWork: 'العمل',
      statusWorkValue: 'إنجاز موثّق',
      statusDisposal: 'التخلص',
      statusDisposalValue: 'مقبول في المرفق',
      statusPayout: 'أجور الفريق',
      statusPayoutValue: 'تمت التسوية',
      issuedVsSettled: '«صادر» يعني أن التحويل أُرسل؛ و«تمت التسوية» يعني أن مزود الدفع أكّد وصوله إلى محفظة العامل.',
      chainTitle: 'سلسلة الأدلة المصورة',
      clickToInspect: 'اختر مرحلة',
      auditLog: 'سجل التدقيق',
      stages: [
        { label: '1. قبل', tag: 'التقاط مباشر بالكاميرا', desc: 'صورة أولية التقطها كشّاف موثّق مباشرة داخل التطبيق، واجتازت فحص التكرار ضمن 25 م.' },
        { label: '2. التجميع', tag: 'أكياس جمعها الفريق', desc: '12 كيساً موسوماً جمعها فريق النظافة عند نقطة الاستلام المعتمدة.' },
        { label: '3. التخلص', tag: 'تذكرة المرفق', desc: 'سُلّمت الحمولة في مرفق الاستقبال المعتمد وسُجّلت على تذكرة المرفق.' },
        { label: '4. بعد', tag: 'مراجعة المدقق', desc: 'راجع مدقق مستقل الموقع النظيف قبل صرف الأجور.' },
      ],
      capturedLabel: 'وقت الالتقاط',
      syncedLabel: 'وقت المزامنة',
      redactedOverlay: 'الموقع الدقيق محجوب · المنطقة فقط',
      custodyTitle: 'سلسلة العهدة ومطابقة الكميات',
      custodyStages: { staged: 'جمعها الفريق', picked_up: 'استلمها الناقل', accepted: 'قبلها المرفق' },
      bagsUnit: '{n} كيساً موسوماً',
      refusedUnit: '{n} مرفوض',
      facilityTicketLabel: 'تذكرة المرفق',
      facilityVerified: 'تسليم موثّق',
      ledgerTitle: 'توزيع الأجور على خمسة أطراف',
      roleLabels: { cleaner: 'عمال النظافة', driver: 'السائق / الناقل', validator: 'المدقق', scout: 'الكشّاف', platform: 'تشغيل المنصة' },
      recipientsUnit: '{n} مستفيد',
      payoutStatus: { settled: 'تمت التسوية', issued: 'صادر', approved_unpaid: 'معتمد غير مدفوع', retained: 'محتجز للتشغيل' },
      ledgerCheckTitle: 'فحص الدفتر: صفر فروقات',
      ledgerFormula: 'الأموال المستلمة = المدفوعات المسوّاة + المعتمد غير المدفوع + غير المستخدم المحتجز',
      fundsReceived: 'الأموال المستلمة',
      settledOutflows: 'المدفوعات المسوّاة',
      approvedUnpaid: 'معتمد غير مدفوع',
      unusedHeld: 'غير مستخدم محتجز',
      discrepancyLabel: 'الفرق',
      discrepancyOk: 'متوازن',
      timelineTitle: 'المسار الزمني للمهمة',
      privacyTitle: 'ما يُستبعد من الإيصالات العامة',
      privacyDesc: 'حمايةً للعمال وبياناتهم، لا تُظهر الإيصالات العامة أبداً:',
      privacyItems: ['إحداثيات GPS الدقيقة', 'أسماء العمال أو وجوههم', 'لوحات أرقام المركبات', 'ملفات الإثبات الخام', 'معرّفات المحافظ أو الحسابات البنكية'],
      hashLabel: 'بصمة السلامة:',
      copyHash: 'نسخ',
      copied: 'تم النسخ!',
      signatureNote: 'تمثّل البصمة السجل الخاص كاملاً، ليتمكن المدققون من التحقق من عدم تعديله.',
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
          title: 'إثبات تسليم النفايات ثنائي الطبقة',
          badge: 'نطاق جغرافي + وصل وزن',
          threatTitle: 'سيناريو الاحتيال المحتمل:',
          threat: 'يقوم سائق الشاحنة بتحميل الأكياس ثم تفريغها في حي مجاور لتوفير الوقود بدل الذهاب للمكب الرسمي.',
          solution: 'يُدفع للسائق مقابل التخلص الموثق فقط، ويلتزم برفع: 1) صورة الشاحنة محملة بالموقع، 2) صورة الشاحنة فارغة داخل نطاق مكب CET بتفرغ زينة، و3) تذكرة الجمع أو وصل ميزان الشاحنة أو إيصال التسليم المعتمد.',
          techSpec: 'نطاق CET + وصل ميزان / إيصال تسليم المنشأة',
        },
        {
          title: 'مكافحة سبام الكشّافين وقفل الكاميرا الحية',
          badge: 'قفل 25م · قاعدة 3 مخالفات',
          threatTitle: 'سيناريو الاحتيال المحتمل:',
          threat: 'قيام كشّاف بإغراق الخريطة بمواقع مكررة أو رفع صور قديمة من الهاتف أو مواقع نفايات خطرة.',
          solution: '0% مقدماً وحد أقصى 3 منشورات غير ممولة. الرفع من ألبوم الصور معطل (كاميرا حية مع GPS فقط)، وقفل 25 متراً يمنع التكرار، ونظام 3 مخالفات يوقف الحساب نهائياً.',
          techSpec: 'حد 3 مهام · قفل 25م · كاميرا حية · إيقاف عند 3 مخالفات',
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
      safetyTag: 'سلامة العمال وضوابط النفايات المؤهلة',
      safetyTitle: 'نطاق عمل واضح ومعايير سلامة ميدانية',
      safetyDesc: 'تغطي المكافآت النفايات المنزلية ومخلفات الأسواق والشوارع المعبأة فقط. تُستثنى المواد الكيميائية الخطرة والنفايات الطبية ومناطق المرور السريع ما لم يتولها شريك مرخص.',
      safetyRules: [
        '✓ مشمول: نفايات المنازل والأسواق والشوارع',
        '✕ مستثنى: المواد الكيميائية والنفايات الطبية',
        '✕ مستثنى: مناطق الطرق السريعة النشطة',
        '✓ معيار: قفازات وأكياس متينة وتجميع بالرصيف',
      ],
    },
    vetting: {
      tagline: 'بنية الثقة وتسجيل المشتركين',
      title: 'نموذج الفرز والتدقيق لـ 5 أدوار',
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
            'فحص بوابات الدفع القياسية لمكافحة غسيل الأموال',
            'إجراءات فورية لتسهيل التبرعات الصغيرة (من 15$ إلى 500$)',
          ],
          financialAccess: 'جهة إيداع فقط (لا يمتلك صلاحية سحب أموال)',
        },
        {
          role: 'الكشّاف (جديد)',
          target: 'أفراد المجتمع، شباب الأحياء، المراقبون المحليون',
          frictionLevel: 'إجراءات ميسرة',
          responsibility: 'اكتشاف المكبات، التقاط صور حية بـ GPS، وتقدير حجم المهمة.',
          requirements: [
            'رقم هاتف موثق + حساب نشط + ربط الجهاز',
            'حد أقصى 3 مهام غير ممولة وقفل تكرار GPS لمسافة 25م',
            'قفل الكاميرا الحية (تعطيل الرفع من الألبوم)',
            'إيقاف نهائي بعد 3 مخالفات للصور الوهمية أو الخطرة',
          ],
          financialAccess: 'حصة مشروطة 3%–5% (0% مقدماً؛ تُصرف عند الإنجاز)',
        },
        {
          role: 'عامل النظافة',
          target: 'الشباب المحلي، عمال اليومية، المتطوعون المجتمعيون',
          frictionLevel: 'إجراءات ميسرة',
          responsibility: 'الجهد البدني في جمع النفايات وتعبئتها ووضعها عند نقطة الشحن المحددة.',
          requirements: [
            'رقم هاتف مربوط مباشرة بحساب بنكيلي أو مصرفي أو سداد',
            'الاستفادة من الفحص المصرفي المعتمد لدى البنوك المحلية',
            'صورة شخصية (سيلفي) حية عند التسجيل',
            'ربط الحساب بالجهاز لمنع الحسابات الوهمية المتعددة',
          ],
          financialAccess: 'مستلم مباشر للأجر (51% إلى 71% من المكافأة)',
        },
        {
          role: 'سائق الشاحنة',
          target: 'أصحاب الشاحنات الخفيفة وسيارات النقل (هايلوكس، إيسوزو)',
          frictionLevel: 'إجراءات متوسطة',
          responsibility: 'شحن الأكياس ونقلها إلى المكب الرسمي مع إرفاق وصل الوزن.',
          requirements: [
            'رخصة قيادة سارية المفعول (صنف B أو C)',
            'البطاقة الرمادية للمركبة وتأمينها القانوني',
            'صور صندوق الشاحنة + وصل الوزن / تذكرة تسليم المنشأة',
            'حساب محفظة إلكترونية نشط لاستلام أجور النقل',
          ],
          financialAccess: 'مستلم مباشر لأجرة النقل (15% إلى 25% من المكافأة)',
        },
        {
          role: 'المدقق الميداني',
          target: 'مفتشو النظافة المعتمدون، منسقو الأحياء، المراقبون',
          frictionLevel: 'إجراءات صارمة',
          responsibility: 'تدقيق جودة مستقل، وطلب سائقين إضافيين، ومراجعة صور قبل/بعد وتذكرة التخلص، وإصدار رمز QR النهائي للصرف.',
          requirements: [
            'الرقم الوطني للتعريف (NNI) والتحقق من السجل المدني',
            'مقابلة شخصية أو مرئية تفصيلية قبل الاعتماد',
            'توقيع عقد قانوني ملزم مع كفالة مسؤولية',
            'فترة تدريب ومرافقة إلزامية لمدة 10 مهام برفقة مشرف خبير',
          ],
          financialAccess: 'صلاحية الإذن بصرف الضمان + أتعاب جودة 10% إلى 17%',
        },
      ],
    },
    roadmap: {
      tagline: 'استراتيجية التنفيذ',
      title: 'خطة الإطلاق والتوسع',
      desc: 'يحتاج السوق ثنائي الأطراف إلى إثبات قبل التوسع. نبدأ بمسار محدد، ونثبت نجاحه من البداية إلى النهاية، وننشر النتائج قبل طلب تمويل أكبر.',
      kpiLabel: 'معيار الانتقال:',
      phases: [
        {
          phase: 'المرحلة 01',
          timeline: 'الأسبوعان 1 – 2',
          title: 'التجربة المصغرة التأسيسية',
          budget: 'نحو 300$ تمويل ذاتي',
          focus: 'إثبات مسار محدد من البداية إلى النهاية',
          points: [
            'اجتياز بوابات الجاهزية الست قبل نشر أي مهمة مدفوعة',
            'تنفيذ 3–5 مهام صغيرة على مسار واحد في تفرغ زينة أو لكصر',
            'اختبار الالتقاط دون اتصال، وتذكرة المرفق، والتسوية عبر بنكيلي/مصرفي/سداد',
            'تأهيل أول المدققين المستقلين ومرافقتهم ميدانياً',
          ],
          milestone: 'مطابقة كل مهمة بدأت',
        },
        {
          phase: 'المرحلة 02',
          timeline: 'الأسبوعان 3 – 4',
          title: 'السيولة والمصداقية المحلية',
          budget: 'نطاق محدد يموّله راعٍ',
          focus: 'بناء قوة عمل موثوقة ورعاة متكررين',
          points: [
            'التوسع إلى مسار حي كامل مع راعٍ محلي بنطاق محدد',
            'تأكيد موعد الاستلام وخطة رفض الحمولة مع مرفق الاستقبال',
            'نشر إيصال أثر محجوب البيانات لكل مهمة مكتملة',
            'قياس المدة من الإنجاز حتى تسوية أجور العمال',
          ],
          milestone: 'نشر لوحة النتائج',
        },
        {
          phase: 'المرحلة 03',
          timeline: 'الشهر 2 فصاعداً',
          title: 'المنح والرعاة ومحولات المدن',
          budget: 'رأس مال أثر بعد الإثبات',
          focus: 'التوسع فيما أثبتته التجربة فقط',
          points: [
            'عرض بيانات التجربة المنشورة على المنح المجتمعية وحملات الزكاة والصدقة',
            'تقديم مسارات برعاية الشركات المحلية مع إيصالات قابلة للتحقق',
            'التعاون مع فرق النظافة البلدية لنكمّل عملها لا لنحلّ محلها',
            'دراسة محولات تشغيل لمدن المرحلة الثانية المرشحة',
          ],
          milestone: 'تجديد الرعاة',
        },
      ],
      scorecardTag: 'لوحة نتائج التجربة',
      scorecardTitle: 'ما نقيسه وننشره',
      scorecardDesc: 'نعرض النتائج بصدق، بما في ذلك المهام التي تعثرت أو فشلت.',
      expansionUnitLabel: 'وحدة توسع قابلة للتكرار',
      expansionUnitTitle: 'وحدة التوسع في المدينة',
      expansionUnitFormula: '1 مسار محدد + 1 شريك تشغيل محلي + 1 مرفق استقبال مؤكد + 1 نطاق ممول + 1 تقرير أثر عام آمن.',
      scorecardKpis: [
        { label: 'المواقع الموثقة المنجزة', note: 'تبقى كل مهمة بدأت ضمن المقام' },
        { label: 'التكلفة الشاملة لكل تنظيف موثّق', note: 'العمل والنقل والمراجعة و4% تشغيل' },
        { label: 'النفايات المسلّمة', note: 'أكياس موسومة وتذاكر المرفق' },
        { label: 'من الإنجاز إلى تسوية الأجر', note: 'المدة حتى وصول المال إلى المحفظة' },
        { label: 'عدد الاستثناءات', note: 'استثناءات السلامة والتخلص والدفع' },
        { label: 'نسبة تجديد الرعاة', note: 'الرعاة الذين يموّلون نطاقاً ثانياً' },
      ],
    },
    faq: {
      tagline: 'مركز المعرفة والتوضيحات',
      title: 'الأسئلة الأكثر تكراراً',
      desc: 'كل ما تود معرفته عن نموذج Global Trash Bounties، ودور الكشّاف، ومطابقة أحكام الزكاة والصدقة، والصرف عبر الهاتف، والتحقق الزماني والمكاني.',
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
          answer: 'تتطلب كل مكافأة ممولة سلسلة أدلة قابلة للتدقيق قبل فك حجز الضمان: 1) صورة "قبل" مباشرة ومربوطة بالإحداثيات التقطها الكشّاف (أو المتبرع)، 2) صورة الأكياس المجمّعة داخل نطاق الموقع، 3) صورة التفريغ داخل نطاق المنشأة يلتقطها السائق مع تذكرة جمع أو وصل وزن أو إيصال تسليم، 4) فحص "بعد" النهائي من المدقق. يستلم المتبرع هذه السلسلة مع التوزيع المفصّل حسب الدور، دون نشر المواقع الدقيقة أو هويات العمال أو بيانات محافظهم.',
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
          answer: 'يُدفع للسائق مقابل التسليم الموثّق لا المسافة. يبقى زر "تم التسليم" مقفلاً حتى تتطابق إحداثيات GPS مع المنشأة المعتمدة (مركز الطمر الفني بتفرغ زينة في نواكشوط)، ويرفع السائق صورة الصندوق فارغاً داخل النطاق، ويسجّل تذكرة جمع أو وصل وزن أو إيصال تسليم من المنشأة. هذا الإثبات المزدوج يمنح الرعاة والبلديات سجلاً قابلاً للتدقيق.',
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
        {
          id: 'faq-9',
          category: 'workers',
          question: 'من هو الكشّاف وكيف يحصل على أجره؟',
          answer: 'يمكن لأي شخص لديه رقم هاتف موثّق وحساب نشط وجهاز مربوط أن يصبح كشّافاً. يرصد الكشّاف المواقع غير المنظّفة، ويلتقط صورة مباشرة داخل التطبيق (رفع الصور من المعرض معطّل)، ويقدّر حجم المهمة، ثم يثبّتها في منطقة التبرعات. لا يحصل على أي مبلغ مسبقاً: يتقاضى 3% (صغيرة، 1–5 أكياس) أو 4% (متوسطة، 6–15) أو 5% (كبيرة، 16+) فقط بعد تمويل البلاغ وإنجاز العمل وتوقيع المدقق. ولمنع الإغراق: 3 بلاغات غير ممولة كحد أقصى، وقفل تكرار بنطاق 25 متراً، و3 إنذارات بسبب بلاغات مزيّفة أو مبالغ فيها أو خطرة تعني الإيقاف الدائم.',
        },
        {
          id: 'faq-10',
          category: 'workers',
          question: 'ما النفايات المؤهلة وكيف تُضمن سلامة العمال؟',
          answer: 'تغطي المكافآت نفايات المنازل والأسواق والشوارع والنفايات البلدية المعبأة في أكياس. وتُستثنى المواد الكيميائية الخطرة والنفايات الطبية والحادة ومناطق الطرق السريعة النشطة، إلا إذا تولّاها شريك متخصص مرخّص. يعمل عمال النظافة بالقفازات والأكياس المتينة ويجمعون الأكياس عند نقطة آمنة على حافة الطريق. وإذا ثبّت الكشّاف نفايات غير مؤهلة، يرفض المدقق البلاغ ويُحتسب إنذاراً.',
        },
        {
          id: 'faq-11',
          category: 'donors',
          question: 'كيف تُدار الأموال خلال المرحلة التجريبية؟ وهل توجد عملة رقمية؟',
          answer: 'لا توجد أي عملة قابلة للتداول ولا آليات مضاربة رقمية. خلال تجربة نواكشوط، تعمل وسائل الدفع المحلية وصناديق الضمان وتوجيه الزكاة والصدقة وفق محاسبة تجريبية شفافة يتحقق منها شركاء محليون. وتُفصَّل كل مكافأة في إيصال أثر يبيّن التوزيع: المنصة 4%، الكشّاف 0% أو 3%–5%، المدقق 10%–17%، السائقون 15%–25%، عمال النظافة 51%–71%. ولمن لديه سؤال محدد في الزكاة، يُستحسن أيضاً استشارة عالمه الشرعي.',
        },
        {
          id: 'faq-12',
          category: 'mauritania',
          question: 'هل يمكن إطلاق Global Trash Bounties في مدينتي؟',
          answer: 'نعم. تشترك كل المدن في النواة العالمية نفسها (خريطة المكافآت الحية، إثبات GPS والصور، سجل الضمان، إيصالات الأثر)، مع محوّل تشغيل محلي للمدينة يشمل شركاء التخلص من النفايات ووسائل الدفع الهاتفي واللغة والتصاريح البلدية. يبدأ الإطلاق بوحدة توسع واحدة: مسار محدد + شريك تشغيل محلي + مرفق استقبال مؤكد + نطاق ممول + تقرير أثر عام آمن، تُجهَّز خلال سباق إطلاق مدته 7 أيام. استخدم نموذج "أحضر Global Trash Bounties إلى مدينتي" أو راسلنا على jihad@dawud.dev.',
        },
        {
          id: 'faq-13',
          category: 'workers',
          question: 'ماذا لو وجد العامل شيئاً خطيراً أثناء العمل؟',
          answer: 'يحق لأي فرد في الفريق إيقاف العمل فوراً عند وجود أدوات حادة أو نفايات طبية أو مواد كيميائية أو حاويات مجهولة أو مياه فيضانات أو حركة مرور. التوقف لا يُحتسب مخالفة أبداً، ولا يُخصم الأجر المستحق تلقائياً، ويحتفظ العامل بحقه في الإبلاغ عمّا وجده. كما يبقى أجر الفريق محمياً إذا تأخرت تذكرة المرفق أو رفض المرفق جزءاً من الحمولة. وتُعالج الخلافات عبر قناة تظلّم خاصة (خارج التطبيق أو ورقية) يتولاها مراجع مستقل.',
        },
        {
          id: 'faq-14',
          category: 'donors',
          question: 'هل الأرقام والشاشات والإيصالات في هذا الموقع حقيقية؟',
          answer: 'لا. إنها نماذج تفاعلية للتجربة مبنية على بيانات اصطناعية، ليرى المتبرعون والعمال والشركاء بدقة كيف صُمّم النظام. لا شيء هنا ضمان مالي فعلي قبل اعتماد الشريك المحلي ومطابقة حسابات التجربة. ويجب أن يجتاز كل مسار مدفوع أولاً بوابات الجاهزية الست (المكان، الأشخاص، النفايات والعهدة، المال، البيانات والخصوصية، والتجربة الشاملة).',
        },
      ],
    },
    prospectus: {
      officialBadge: 'وثيقة المشروع',
      title: 'Global Trash Bounties',
      printBtn: 'طباعة / حفظ PDF',
      pageLabel: 'الصفحة',
      prevBtn: 'السابق →',
      nextBtn: '← التالي',
      closeLabel: 'إغلاق الوثيقة',
      docLabel: 'وثيقة المشروع · الصفحة',
      pageTitles: [
        'الملخص التنفيذي',
        'سوق الأدوار الخمسة',
        'اقتصاديات الضمان الذكي',
        'إيصال الأثر ومسار المهمة',
        'دليل العمليات الميدانية',
        'إطلاق المدن ولوحة النتائج',
      ],
      summaryTitle: 'الملخص التنفيذي',
      summary: [
        'Global Trash Bounties سوق مدني لتنظيف الأحياء موجّه لأي مدينة تعاني من النفايات غير المجمّعة. يموّل المتبرعون مهام تنظيف محددة؛ وتنفّذها فرق محلية، وتُنقل النفايات إلى مرفق معتمد، ويرى الجميع الإثبات.',
        'المرحلة الأولى تجربة رائدة في نواكشوط، موريتانيا. الحاسبات وشاشات الهاتف والإيصالات في هذا الموقع نماذج تفاعلية للتجربة مبنية على بيانات اصطناعية، وليست ضمانات مالية فعلية قبل اعتماد الشريك المحلي ومطابقة حسابات التجربة. لا توجد رموز رقمية قابلة للتداول ولا أجهزة استشعار إلزامية.',
      ],
      coreTitle: 'نواة عالمية موحدة',
      coreItems: [
        'خريطة المكافآت بالمهام المرصودة والممولة',
        'توثيق متعدد المراحل (يعمل دون اتصال ويزامن لاحقاً)',
        'دفتر مطابقة لكل دولار داخل وخارج',
        'إيصالات أثر عامة محجوبة البيانات',
      ],
      adapterTitle: 'محول التشغيل المحلي للمدينة',
      adapterItems: [
        'شريك تشغيل محلي',
        'مرفق استقبال نفايات مؤكد',
        'وسيلة دفع محلية (بنكيلي / مصرفي / سداد في نواكشوط)',
        'اللغة المحلية',
        'التراخيص البلدية',
      ],
      rolesHeaders: ['الدور', 'المسؤولية', 'شروط التحقق'],
      roles: [
        { role: 'الناشر / المتبرع', resp: 'يموّل مهاماً مرصودة محددة أو صناديق مجتمعية عامة.', vetting: 'دون عوائق: بريد إلكتروني/رمز OTP + فحص مكافحة غسل الأموال لدى بوابة الدفع.' },
        { role: 'الكشّاف (3%–5%)', resp: 'يرصد المواقع غير المنظفة، ويلتقط صوراً مباشرة بـ GPS، ويقترح الحجم، ويبلّغ عن التكرار. 0% مقدماً.', vetting: 'عوائق منخفضة: هاتف موثّق، حساب، ربط الجهاز. 3 منشورات غير ممولة كحد أقصى، منع التكرار ضمن 25 م، كاميرا مباشرة فقط، 3 مخالفات.' },
        { role: 'عامل النظافة (51%–71%)', resp: 'يعبّئ النفايات المؤهلة ويجمعها عند نقطة الاستلام المعتمدة.', vetting: 'عوائق منخفضة: هاتف مربوط ببنكيلي/مصرفي/سداد، صورة سيلفي حية، ربط الجهاز برقم IMEI.' },
        { role: 'السائق / الناقل (15%–25%)', resp: 'يستلم الأكياس المجمّعة ويسلّمها إلى مرفق معتمد.', vetting: 'عوائق متوسطة: رخصة قيادة، البطاقة الرمادية، صور المركبة.' },
        { role: 'المدقق (10%–17%)', resp: 'تدقيق جودة مستقل، وطلب سائقين إضافيين، ومراجعة صور قبل/بعد وتذكرة التخلص، وإصدار رمز QR النهائي للصرف.', vetting: 'عوائق مرتفعة: بطاقة التعريف الوطنية (NNI)، مقابلة مباشرة، اتفاقية موقّعة، مرافقة في 10 مهام.' },
      ],
      econHeaders: ['الطرف', 'الحصة', 'القاعدة'],
      econRows: [
        { name: 'تشغيل المنصة', pct: '4%', logic: 'ثابتة: الخوادم، واجهة الخرائط، التحقق بالرسائل، الدعم.' },
        { name: 'الكشّاف', pct: '0% أو 3%–5%', logic: '3% صغيرة، 4% متوسطة، 5% كبيرة؛ 0% للنشر المباشر. تُصرف فقط بعد الإنجاز.' },
        { name: 'المدقق', pct: '10%–17%', logic: '10% تدقيق عادي، وحتى 17% للتنسيق النشط؛ الكشّاف + المدقق ≤ 20%.' },
        { name: 'السائقون / الناقلون', pct: '15%–25%', logic: '15% لحمولة واحدة، و+5% لكل حمولة إضافية لازمة، 3 سائقين كحد أقصى.' },
        { name: 'عمال النظافة', pct: '51%–71%', logic: 'الحصة الأكبر دائماً؛ تُقسّم حسب مدة التواجد في النطاق عند مسح رمز QR النهائي.' },
      ],
      tiersTitle: 'مستويات المهام',
      tiers: [
        'صغيرة: 1–5 أكياس موسومة · حتى 3 عمال · سائق واحد · الكشّاف 3%',
        'متوسطة: 6–15 كيساً موسوماً · حتى 5 عمال · سائقان · الكشّاف 4%',
        'كبيرة: 16+ كيساً موسوماً · حتى 10 عمال · 3 سائقين · الكشّاف 5%',
      ],
      receiptIntro: 'مثال اصطناعي: مهمة متوسطة بقيمة 50$ (NKC-PILOT-01). يرى المتبرع التوزيع حسب الدور، وسلسلة العهدة، وفحص الدفتر — دون أي هوية للعمال.',
      contactTitle: 'التواصل',
      contactDesc: 'لإطلاق المدن والرعاية والشراكات البلدية:',
    },
    footer: {
      cityCtaTag: 'التوسع العالمي',
      cityCtaTitle: 'أطلق Global Trash Bounties في مدينتي',
      cityCtaDesc: 'فعّل محول تشغيل محلي في حيك مع شركاء التخلص المعتمدين، والدفع عبر المحافظ المحلية، وإيصالات الأثر الموثقة.',
      cityCtaBtn: 'أطلق Global Trash Bounties في مدينتي',
      desc: 'سوق مدني عالمي يحول النفايات الحضرية إلى سبل عيش محلية موثقة وأثر شفاف للزكاة والصدقات—ينطلق بالمرحلة 1 في نواكشوط.',
      location: 'نواة عالمية · المرحلة 1: نواكشوط، موريتانيا',
      archTitle: 'هندسة المنظومة',
      trustTitle: 'الأمان والرقابة',
      docTitle: 'الوثائق والاتصال',
      prospectusLink: 'قراءة الوثيقة الرسمية للمشروع ←',
      contactInquiries: 'لإطلاق المدن الجديدة أو الشراكات البلدية ورعاية الشركات:',
      rights: 'Global Trash Bounties. مبادرة تقنية مدنية لكرامة العمل ونظافة المدن.',
      integrations: 'نواة موحدة + محول تشغيل محلي · تجربة نواكشوط (بنكيلي / مصرفي / سداد)',
    },
    ops: {
      blueprintBadge: 'نموذج تفاعلي للتجربة · بيانات اصطناعية',
      blueprintNote: 'الأرقام والشاشات والإيصالات هنا بيانات اصطناعية للتخطيط، وليست ضمانات مالية فعلية قبل اعتماد الشريك المحلي ومطابقة حسابات التجربة.',
      donorMsgTag: 'للمتبرعين',
      donorSteps: [
        { title: 'موّل مهمة', desc: 'اختر موقعاً مرصوداً محدداً أو صندوقاً مجتمعياً.' },
        { title: 'شاهد الإثبات', desc: 'استلم إيصالاً بصور قبل/بعد وتذكرة المرفق والتوزيع الدقيق.' },
      ],
      workerMsgTag: 'للعمال',
      workerSteps: [
        { title: 'كم تدفع المهمة', desc: 'تظهر حصتك على بطاقة المهمة قبل أن تقبلها.' },
        { title: 'ما يمكن جمعه بأمان', desc: 'مخلفات المنازل والأسواق والشوارع فقط. توقّف إذا بدا أي شيء خطيراً.' },
        { title: 'كيف تستلم أجرك', desc: 'امسح رمز QR الخاص بالمدقق في الموقع؛ ويصل الأجر إلى محفظتك الهاتفية.' },
      ],
      timelineTag: 'مسار المهمة',
      timelineTitle: 'تمر كل مهمة بـ 11 خطوة مرتبة',
      timelineDesc: 'تُسجّل كل خطوة بوقت التقاطها ووقت مزامنتها، فلا يضيع أي عمل أُنجز دون اتصال.',
      statuses: {
        reported: 'مُبلّغ عنها',
        screened: 'مفحوصة',
        costed: 'مُسعّرة',
        funded: 'ممولة',
        claimed: 'محجوزة',
        cleaned: 'منظفة',
        picked_up: 'مستلمة',
        accepted_at_disposal: 'مقبولة في المرفق',
        reviewed: 'مُراجعة',
        payout_issued: 'صدر الدفع',
        payout_settled: 'تمت تسوية الدفع',
      },
      exceptionsLabel: 'مسارات الاستثناء',
      exceptions: [
        { name: 'متوقفة مؤقتاً', desc: 'توقف للسلامة أو بسبب الطقس أو إذن معلّق.' },
        { name: 'متنازع عليها', desc: 'عدم تطابق الأدلة أو الكميات؛ تُحال إلى مراجع مستقل.' },
        { name: 'ملغاة', desc: 'تُعاد الأموال غير المستخدمة أو يُعاد تخصيصها، ويُوثّق القرار.' },
      ],
      gatesTag: 'جاهزية المسار',
      gatesTitle: '6 بوابات يجب اجتيازها قبل نشر أي مهمة مدفوعة',
      gatesDesc: 'لا يُفتح المسار إلا بعد اعتماد كل البوابات. كل بوابة تحمي العمال أو المتبرعين أو الحي.',
      gates: [
        { name: 'المكان', items: ['إذن مكتوب من الموقع أو المالك', 'التحقق من عدم إزاحة أي فريق بلدي أو متعاقد'] },
        { name: 'الأشخاص', items: ['مسؤول تشغيل محلي مع بديل مسمّى', 'إحاطة سلامة بلغة الفريق المفضلة', 'تعيين مراجع مستقل'] },
        { name: 'النفايات والعهدة', items: ['قائمة النفايات غير الخطرة المسموح بها', 'موعد استلام مؤكد', 'مرفق استقبال معتمد مع نموذج تذكرة', 'خطة في حال رفض الحمولة'] },
        { name: 'المال', items: ['تمويل المهمة كاملة ومقبوض مع احتياطي', 'لا نشر بناءً على تعهدات غير مؤكدة', 'أجر صافٍ واضح للعامل', 'بديل في حال تعطّل مزود الدفع'] },
        { name: 'البيانات والخصوصية', items: ['موافقة المشاركين', 'قائمة التقاط دون اتصال تعمل بشبكة ضعيفة (وقت الالتقاط مقابل وقت المزامنة)', 'مراجعة الحجب قبل النشر'] },
        { name: 'التجربة الشاملة', items: ['محاكاة المسار العادي كاملاً', 'تمارين الاستثناء: تكرار الموقع، توقف لخطر، رفض جزئي للحمولة، تحويل مجهول الحالة، انقطاع الإشارة'] },
      ],
      stopTag: 'حماية العمال',
      stopTitle: 'حق التوقف غير المشروط',
      stopDesc: 'يحق لأي فرد في الفريق إيقاف العمل فوراً لأسباب السلامة، مع احتفاظه بحق الإبلاغ، ودون أي خصم تلقائي من أجره المستحق.',
      stopTriggersLabel: 'توقّف فوراً عند وجود',
      stopTriggers: ['أدوات حادة', 'نفايات طبية', 'مواد كيميائية', 'حاويات مجهولة', 'مياه فيضانات', 'حركة مرور'],
      stopProtectionsLabel: 'الحماية',
      stopProtections: [
        'الأجر المستحق محمي إذا تأخرت تذكرة المرفق',
        'الأجر المستحق محمي إذا رفض المرفق جزءاً من الحمولة عند البوابة',
        'قناة تظلّم خاصة (خارج التطبيق أو ورقية) يتولاها مراجع مستقل',
        'التوقف للسلامة لا يُحتسب مخالفة أبداً',
      ],
      separationTitle: 'الفصل بين المهام',
      separationDesc: 'لا يجوز لأي مشارك اعتماد عمله بنفسه، أو الموافقة على أجره، أو تعديل مجاميع الدفتر بعد القبول.',
      disposalTitle: 'إثبات التخلص بطبقتين',
      disposalLayers: [
        { title: 'الطبقة 1 · إثبات الناقل', desc: 'صورة الحمولة عند نقطة التجميع وتسجيل الوصول داخل التطبيق في المرفق المعتمد.' },
        { title: 'الطبقة 2 · سجل المرفق', desc: 'تذكرة المرفق أو وصل الوزن بعدد الأكياس المقبولة أو المرفوضة.' },
      ],
      sprintTag: 'سباق إطلاق المدينة في 7 أيام',
      sprintTitle: 'من أول اتصال إلى أول تنظيف موثّق خلال أسبوع',
      sprintDesc: 'تتبع كل مدينة جديدة السباق القصير نفسه لإعداد محول التشغيل الخاص بها.',
      sprintDays: [
        { day: 'اليوم 1', title: 'الشريك والمسار', desc: 'لقاء المشغّل المحلي ومعاينة المسار المرشح.' },
        { day: 'اليوم 2', title: 'التصاريح', desc: 'إذن الموقع والتحقق من عدم إزاحة أحد.' },
        { day: 'اليوم 3', title: 'مرفق الاستقبال', desc: 'تأكيد المرفق وموعد الاستلام ونموذج التذكرة.' },
        { day: 'اليوم 4', title: 'المال ووسيلة الدفع', desc: 'قبض التمويل واختبار دفعة صغيرة لعامل.' },
        { day: 'اليوم 5', title: 'تأهيل الفريق', desc: 'إحاطة السلامة والموافقة وإعداد الأجهزة.' },
        { day: 'اليوم 6', title: 'التجربة الشاملة', desc: 'محاكاة المسار العادي وتمارين الاستثناء الخمسة.' },
        { day: 'اليوم 7', title: 'أول مهمة وإيصال', desc: 'تنفيذ مهمة موثقة ونشر إيصالها العام الآمن.' },
      ],
      qualificationTitle: 'ترتيب تأهيل الشركاء',
      qualificationOrder: [
        'المشغّل المحلي وملاءمة الموقع',
        'راعٍ لتجربة بنطاق محدد',
        'المنح المجتمعية',
        'رأس مال أثر بعد الإثبات',
      ],
      citiesTag: 'مسار المدن المتعددة',
      citiesTitle: 'التجربة الرائدة للمرحلة 1 ومدن بحثية مرشحة للمرحلة 2',
      citiesDesc: 'نواة واحدة مشتركة ومحول تشغيل جديد لكل مدينة.',
      cities: [
        { name: 'نواكشوط، موريتانيا', status: 'المرحلة 1 · التجربة الرائدة', note: 'بنكيلي / مصرفي / سداد · العربية والفرنسية' },
        { name: 'أتلانتا (ويست إند)، الولايات المتحدة', status: 'المرحلة 2 · مرشحة للبحث', note: 'دراسة محول توضيحية' },
        { name: 'لوس أنجلوس، الولايات المتحدة', status: 'المرحلة 2 · مرشحة للبحث', note: 'دراسة محول توضيحية' },
        { name: 'أكرا، غانا', status: 'المرحلة 2 · مرشحة للبحث', note: 'دراسة محول توضيحية' },
      ],
      citiesDisclaimer: 'مدن المرحلة الثانية مرشحة للبحث على سبيل التوضيح فقط، ولا يعني ذكرها أي تأييد من أي مدينة أو جهة.',
    },
    cityForm: {
      badge: 'تأهيل الشركاء',
      title: 'أطلق Global Trash Bounties في مدينتي',
      subtitle: 'تنطلق كل مدينة جديدة عبر سباق إعداد مدته 7 أيام. نؤهّل الشركاء وفق ترتيب ثابت حتى لا يُكلَّف أي عامل بمسار غير ممول أو غير آمن.',
      qualificationLabel: 'ترتيب تأهيل الشركاء',
      validationError: 'يرجى إدخال الاسم الكامل وبريد إلكتروني صالح والمدينة والدولة.',
      selectPlaceholder: 'اختر…',
      notProvided: 'غير محدد',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: أمينة ديالو',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'الهاتف / واتساب (اختياري)',
      phonePlaceholder: '+222 ...',
      cityLabel: 'المدينة والدولة',
      cityPlaceholder: 'مثال: داكار، السنغال',
      roleLabel: 'نوع الجهة / الدور',
      roleOptions: [
        'قائد حي / مجتمع محلي',
        'مشغّل نفايات محلي / ناقل',
        'شركة محلية / راعٍ من القطاع الخاص',
        'منظمة غير حكومية / زكاة / مؤسسة مدنية',
        'ممثل بلدي / أشغال عامة',
      ],
      collabLabel: 'كيف تودّ التعاون؟',
      collabOptions: [
        'المشاركة في تصميم تجربة تشغيل محلية',
        'رعاية / تمويل مسار تنظيف محدد',
        'الشراكة كناقل مرخّص / مرفق استقبال',
        'استكشاف منحة أو توافق مؤسسي',
      ],
      readinessLabel: 'الجاهزية: اختر ما هو متوفر لديكم',
      readinessOptions: [
        'لدينا مسار مستهدف معتمد أو شريك في الحي',
        'لدينا وصول إلى مرفق استقبال نفايات مرخّص/معتمد',
        'لدينا وسيلة دفع محلية عبر الهاتف أو دفع فوري للعمال',
        'لدينا تمويل أولي من راعٍ أو منحة جاهز للتحديد',
      ],
      readinessNone: 'لا شيء بعد',
      payoutLabel: 'وسيلة الدفع المحلية المفضلة',
      payoutOptions: [
        'المحافظ الهاتفية (بنكيلي، Wave، M-Pesa، Orange Money، إلخ)',
        'تحويل بنكي محلي',
        'عملة مستقرة / عملات مشفرة',
        'أخرى',
      ],
      scopeLabel: 'نطاق التجربة المستهدف',
      scopeOptions: [
        'تجربة مصغرة (3–5 مهام / 300$–1,000$)',
        'مسار حي (1,000$–5,000$)',
        'برنامج مقاطعة / مسارات متعددة (5,000$+)',
        'محادثة استكشافية أولاً',
      ],
      areaLabel: 'صف المنطقة المستهدفة، وتغطية النظافة الحالية، والشركاء المحليين',
      areaPlaceholder: 'أي شوارع أو حي؟ من يجمع النفايات هناك حالياً؟ ومن الشركاء المحليون الذين يمكنهم المساعدة؟',
      directEmailNote: 'أو راسلنا مباشرة:',
      submitBtn: 'إنشاء ملف التأهيل',
      submittingBtn: 'جارٍ الإرسال…',
      summaryHeader: 'GLOBAL TRASH BOUNTIES — ملف تأهيل لإطلاق مدينة',
      confirmTitle: 'ملف تأهيل مدينتك جاهز',
      confirmDesc: 'أرسله إلينا عبر البريد الإلكتروني أو انسخه لمشاركته مع شركائك.',
      sendEmailBtn: 'إرسال عبر البريد',
      copyBtn: 'نسخ الملف',
      copiedBtn: 'تم النسخ!',
      editBtn: 'تعديل',
      closeLabel: 'إغلاق',
      savedNote: 'استلمنا ملفك. سنتواصل معك عبر البريد الإلكتروني.',
      saveFailedNote: 'تعذّر حفظ ملفك عبر الإنترنت. يرجى إرساله بالبريد أو نسخه حتى لا يضيع.',
    },
  },
};
