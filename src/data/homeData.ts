export interface CompetitorRow {
  feature: string;
  shouldIBunk: string;
  playStoreApps: string;
  spreadsheets: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag: string;
}

export const METRIC_PILLARS = [
  { value: '0%', label: 'Ads & Paywalls', accent: 'bg-[#CCFF00]' },
  { value: '2-Tier', label: 'Zero-Failure Gate', accent: 'bg-[#FACC15]' },
  { value: '<50ms', label: 'Widget 1-Tap Log', accent: 'bg-[#38BDF8]' },
  { value: '100%', label: 'Offline MIT Code', accent: 'bg-[#34D399]' },
] as const;

export const COMPETITOR_ROWS: CompetitorRow[] = [
  {
    feature: 'Intrusive Video / Banner Ads',
    shouldIBunk: 'Zero ads forever (MIT Open Source)',
    playStoreApps: 'Video ads before marking Present',
    spreadsheets: 'None, but tedious on phones',
  },
  {
    feature: 'Same-Day Multi-Slot Subjects',
    shouldIBunk: '1-to-1 slot ID binding (Morning != Lab)',
    playStoreApps: 'Overwrites or lumps subject counts',
    spreadsheets: 'Requires messy extra columns',
  },
  {
    feature: '2x Labs, Duty Leave & Cancelled',
    shouldIBunk: 'Built-in 4 academic states & weights',
    playStoreApps: 'Often breaks % math on cancelled slots',
    spreadsheets: 'Manual conditional formulas',
  },
  {
    feature: 'Zero-Launch Home Screen Widget',
    shouldIBunk: '4x2 & 2x2 Android 1-tap widgets',
    playStoreApps: 'Rare or locked behind Pro paywall',
    spreadsheets: 'Not supported natively',
  },
  {
    feature: 'Debarment Protection',
    shouldIBunk: 'Deterministic Tier-1 math hard stop',
    playStoreApps: 'Basic ratio % without context',
    spreadsheets: 'Only if you write the formula yourself',
  },
  {
    feature: 'Privacy & Data Ownership',
    shouldIBunk: '100% local AsyncStorage, no login',
    playStoreApps: 'Ad SDKs & cloud tracking common',
    spreadsheets: 'Tied to cloud drive account',
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    id: 'zero-failure',
    tag: 'MATH ENGINE',
    question: 'How does the Zero-Failure formula guarantee I will not get debarred?',
    answer:
      'Should I Bunk? uses a strict two-tier engine. Tier 1 computes your exact integer safe-bunk margin B = floor((A - T*N)/T) and deficit recovery C = ceil((T*N - A)/(1 - T)). If skipping a class drops you below your target threshold (even by 0.1%), Tier 1 immediately blocks bunking regardless of chill professor or roll-call factors.',
  },
  {
    id: 'widgets',
    tag: 'ANDROID WIDGETS',
    question: 'Do the Home Screen Widgets drain phone battery?',
    answer:
      'Zero background polling is used. Both the 4x2 Class Commander and 2x2 Quick Glance widgets compile into lightweight native Android RemoteViews (<120 KB overhead) that update strictly on event triggers: marking in-app or tapping Attended/Bunked headlessly on your home screen.',
  },
  {
    id: 'multi-slot',
    tag: 'TIMETABLE',
    question: 'What happens if I have two lectures or a lab of the same subject in one day?',
    answer:
      'Every daily entry binds 1-to-1 to its unique timetableSlotId. Marking your 09:00 AM Software Engineering theory class Present keeps your 02:00 PM Software Engineering 2x Lab completely independent so neither slot ever overwrites the other.',
  },
  {
    id: 'states',
    tag: 'ATTENDANCE STATES',
    question: 'How are Duty Leave (OD) and Cancelled classes calculated?',
    answer:
      'Present and Duty Leave (OD) both credit weighted attendance without penalty (crucial for college hackathons, fests, and sports). Cancelled classes (holiday or professor absent) are completely excluded from both the attended numerator and total classes held.',
  },
  {
    id: 'privacy',
    tag: 'PRIVACY',
    question: 'Do I need an internet connection or account login?',
    answer:
      'No. All subjects, attendance logs, and What-If simulations run 100% offline inside local device storage with zero account sign-ups, zero ad trackers, and auditable MIT-licensed TypeScript source code.',
  },
  {
    id: 'contribute',
    tag: 'OPEN SOURCE',
    question: 'I am a college developer — how can I contribute to Should I Bunk?',
    answer:
      'Fork markstone111/Should_I_Bunk on GitHub, pick an issue (UI polish, new tests, docs, or upcoming Phase 5 QR sharing features), run npx tsc --noEmit and npm test inside mobile-app/, and open a Conventional Commit PR. Check the Docs & Open Source pages to get started!',
  },
];
