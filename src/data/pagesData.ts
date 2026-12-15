export interface FeatureModule {
  code: string;
  phase: string;
  title: string;
  summary: string;
  highlights: string[];
  accent: string;
}

export interface RoadmapStage {
  stage: string;
  status: 'Done' | 'Active' | 'Next' | 'Planned';
  title: string;
  items: string[];
  badgeColor: string;
}

export interface TimelineEntry {
  version: string;
  era: string;
  title: string;
  description: string;
  accent: string;
}

export interface AntiFeature {
  title: string;
  reason: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  tag: string;
  highlights: string[];
}

export const SHIPPED_FEATURES: FeatureModule[] = [
  {
    code: '01 // CORE MATH',
    phase: 'Phase 1',
    title: 'Multi-Slot Engine & Exact Buffers',
    summary:
      'Pure mathematical engine calculating integer safe bunks (B) and consecutive recovery targets (C) with zero floating-point illusions.',
    highlights: [
      '4 states: Present, Absent, Duty Leave (OD), Cancelled',
      '2x Lab weighting vs 1x Lecture/Tutorial support',
      'Mid-semester calibration & subject archiving',
    ],
    accent: 'bg-[#CCFF00]',
  },
  {
    code: '02 // SCHEDULE',
    phase: 'Phase 2',
    title: 'Weekly Timetable & Smart Alerts',
    summary:
      'Chronological Monday–Sunday timetable synced with Android Material time pickers and zero-clutter notifications.',
    highlights: [
      'Today’s Classes feed with 1-tap attendance actions',
      '1-to-1 timetableSlotId prevents same-day overwrites',
      '8:00 AM briefing & 10-min pre-class buffer alerts',
    ],
    accent: 'bg-[#FACC15]',
  },
  {
    code: '03 // DECISION ENGINE',
    phase: 'Phase 3',
    title: 'Zero-Failure Risk & What-If Simulator',
    summary:
      'Two-tier prediction engine pairing an unconditional math hard stop with contextual risk scoring and semester forecasts.',
    highlights: [
      'Tier-1 forbids bunking whenever margin hits <= 0',
      'Evaluates strictness, biometric/roll call, & tests',
      'Interactive What-If Bunk & Recovery Ladders',
    ],
    accent: 'bg-[#38BDF8]',
  },
  {
    code: '04 // ANDROID WIDGET',
    phase: 'Phase 4',
    title: 'Home Screen Commander Widgets',
    summary:
      'Log attendance in <50ms directly from your Android desktop without opening the app UI or draining battery.',
    highlights: [
      '4x2 Class Commander & 2x2 Quick Glance layouts',
      'Headless background task updates storage offline',
      '1-tap in-app widget launcher pinning (Android 8+)',
    ],
    accent: 'bg-[#34D399]',
  },
];

export const LIVING_ROADMAP: RoadmapStage[] = [
  {
    stage: 'PHASES 1–4',
    status: 'Done',
    title: 'Core App & Native Android Widgets',
    badgeColor: 'bg-[#CCFF00] text-black',
    items: [
      'Deterministic math engine & multi-slot 1-to-1 timetable',
      'What-If Bunk Simulator & recovery trajectory ladders',
      'Interactive 4x2 Class Commander & 2x2 Quick Glance widgets',
    ],
  },
  {
    stage: 'INFRA & WEB',
    status: 'Active',
    title: 'Open-Source CI/CD & Web Showcase',
    badgeColor: 'bg-[#FACC15] text-black',
    items: [
      '25 Jest invariant tests + 5 Flask pytest checks active',
      'Next: GitHub Actions CI, Renovate & automated Gradle APK CD',
      'Live portal at shouldibunk.nikunjmaheshwari.in',
    ],
  },
  {
    stage: 'PHASE 5',
    status: 'Next',
    title: '1-Tap QR Timetable Share & Opt-In Telemetry',
    badgeColor: 'bg-[#38BDF8] text-black',
    items: [
      'Class rep enters weekly timetable once -> friends scan 1 QR',
      'Lightweight <150 KB binary footprint using existing SVG/Camera',
      'Strict zero-permission opt-in anonymous health ping',
    ],
  },
  {
    stage: 'PHASE 6',
    status: 'Planned',
    title: 'Campus Gamification & Play Store Release',
    badgeColor: 'bg-[var(--bg-muted)]',
    items: [
      'Safe-zone streaks & Bunk Budget semester milestones',
      'CI schema-validated department semester presets',
      'Automated signed Play Store .aab delivery pipeline',
    ],
  },
];

export const EVOLUTION_TIMELINE: TimelineEntry[] = [
  {
    version: 'v0.0.1',
    era: 'EARLY EXPERIMENT',
    title: 'Campus Spreadsheet Frustration',
    description:
      'Started as a quick prototype to answer one recurring 7:45 AM hostel question: "If I skip this 8 AM lecture, will I still clear 75% before end-sem?"',
    accent: 'bg-[#FACC15]',
  },
  {
    version: 'v1.0.0',
    era: 'CLOUD PROOF-OF-CONCEPT',
    title: 'Flask + Logistic Regression API',
    description:
      'Built a Python scikit-learn API on Render paired with an initial React Native client. Learned quickly that sleeping cloud servers & unguarded ML probability can fail students in a basement classroom.',
    accent: 'bg-[#38BDF8]',
  },
  {
    version: 'v2.0.0',
    era: 'OFFLINE-FIRST COMMANDER',
    title: 'Deterministic Engine + Native Widgets',
    description:
      'Rebuilt around 100% offline deterministic Tier-1 guarantees, multi-slot same-day precision, What-If recovery simulators, and <120 KB headless Android Home Screen Widgets.',
    accent: 'bg-[#CCFF00]',
  },
];

export const ANTI_FEATURES: AntiFeature[] = [
  {
    title: 'No Pre-Mark Video Ads',
    reason: 'Marking attendance takes under 2 seconds. You should never watch a 30-second ad just to log Present.',
  },
  {
    title: 'No Unverified AI Debarment Guesses',
    reason: 'We refuse to let heuristic scores override math. When your buffer is 0 or negative, bunking is strictly blocked.',
  },
  {
    title: 'No Forced Cloud Sign-Ups',
    reason: 'Your timetable and academic warnings belong on your device—not behind an email verification wall or sleeping server.',
  },
  {
    title: 'No 80+ MB Binary Bloat',
    reason: 'By using native Android RemoteViews and compact TypeScript math instead of bloated runtimes, the app stays lightweight.',
  },
];

export const RELEASE_CHANGELOG: ChangelogEntry[] = [
  {
    version: 'v2.0.0 (Phases 1–4)',
    date: 'Nov–Dec 2026',
    tag: 'ACTIVE DEVELOPMENT (v2-upgrade)',
    highlights: [
      'Native Android 4x2 Class Commander & 2x2 Quick Glance interactive widgets',
      '1-tap in-app home screen widget pinning & headless <50ms marking',
      'Zero-Failure Tier-1 + Tier-2 prediction engine & What-If Bunk Simulator',
      'Multi-slot timetableSlotId 1-to-1 binding & Material native TimePicker',
      '25 Jest invariant tests + 5 Flask pytest checks + ESLint Hooks fixes',
    ],
  },
  {
    version: 'v1.0.0 / v0.0.1',
    date: '2025',
    tag: 'LEGACY INITIAL RELEASE',
    highlights: [
      'Initial Expo attendance tracker + Flask scikit-learn /predict API',
      'Basic subject CRUD and attendance percentage counter',
    ],
  },
];
