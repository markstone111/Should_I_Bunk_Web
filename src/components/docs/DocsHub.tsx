import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Check,
  Code2,
  Copy,
  GitBranch,
  GraduationCap,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

type Track = 'users' | 'contributors';

function CopyBlock({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-extrabold uppercase text-[var(--ink-muted)]">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="neo-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-bold"
        >
          {copied ? <Check className="h-3 w-3 text-[#10B981]" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto border border-[var(--border-color)] bg-[#0F172A] p-3 font-mono text-xs text-slate-100">
        {command}
      </pre>
    </div>
  );
}

export default function DocsHub() {
  const [track, setTrack] = useState<Track>('users');

  useEffect(() => {
    const syncFromHash = () => {
      const h = window.location.hash.toLowerCase();
      if (h === '#contributors') {
        setTrack('contributors');
      } else if (h === '#users' || h === '#math') {
        setTrack('users');
        if (h === '#math') {
          setTimeout(() => {
            document.getElementById('math')?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    document.addEventListener('astro:page-load', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      document.removeEventListener('astro:page-load', syncFromHash);
    };
  }, []);

  const switchTrack = (next: Track) => {
    setTrack(next);
    window.history.replaceState(null, '', `#${next}`);
  };

  return (
    <div className="space-y-10">
      {/* Track Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-[2.5px] border-[var(--border-color)] pb-6">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => switchTrack('users')}
            className={`neo-btn inline-flex items-center gap-2 px-5 py-3 font-display text-sm font-extrabold uppercase ${
              track === 'users' ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>For Students (User Guide)</span>
          </button>

          <button
            type="button"
            onClick={() => switchTrack('contributors')}
            className={`neo-btn inline-flex items-center gap-2 px-5 py-3 font-display text-sm font-extrabold uppercase ${
              track === 'contributors' ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <Code2 className="h-4 w-4" />
            <span>For Contributors (Dev Handbook)</span>
          </button>
        </div>

        <a
          href="/blogs"
          className="neo-btn inline-flex items-center gap-1.5 bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-extrabold uppercase"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Interactive Engineering Blogs</span>
        </a>
      </div>

      {/* TRACK 1: NEW USER GUIDE */}
      {track === 'users' ? (
        <div id="users" className="space-y-8">
          {/* Quickstart Steps */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="neo-card p-6 space-y-3">
              <span className="neo-badge bg-[#CCFF00] text-black">01 // ONBOARDING</span>
              <h2 className="font-display text-xl font-extrabold uppercase">
                Mid-Semester Calibration
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                Starting in week 8? When adding a subject, enter your current{' '}
                <strong>Total Classes Held</strong> and <strong>Classes Attended</strong> along with
                your college target (typically <code>75%</code> or <code>80%</code>). The engine
                calibrates your buffer immediately without logging past dates manually.
              </p>
            </div>

            <div className="neo-card p-6 space-y-3">
              <span className="neo-badge bg-[#FACC15] text-black">02 // 4 STATES</span>
              <h2 className="font-display text-xl font-extrabold uppercase">
                Academic States Explained
              </h2>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                <li>
                  <strong>Present:</strong> Credits +weight to both attended &amp; total.
                </li>
                <li>
                  <strong>Absent:</strong> Credits +weight only to total (reduces %).
                </li>
                <li>
                  <strong>Duty Leave (OD):</strong> Credits attendance for college fests/sports.
                </li>
                <li>
                  <strong>Cancelled:</strong> Completely excluded from numerator &amp; denominator.
                </li>
              </ul>
            </div>

            <div className="neo-card p-6 space-y-3">
              <span className="neo-badge bg-[#38BDF8] text-black">03 // WIDGET PINNING</span>
              <h2 className="font-display text-xl font-extrabold uppercase">
                Android Home Screen Widgets
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                Install the standalone APK, open the left <strong>Menu</strong> drawer, and tap{' '}
                <strong>Add Home Screen Widget</strong> to pin{' '}
                <strong>Class Commander (4x2)</strong> or <strong>Quick Glance (2x2)</strong>. Tap
                Attended or Bunked directly from your home screen in under 50ms.
              </p>
            </div>
          </div>

          {/* Math Proof Section (#math) */}
          <div id="math" className="neo-card-lg bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />
                <h2 className="font-display text-2xl font-extrabold uppercase">
                  Deterministic Mathematical Proofs
                </h2>
              </div>
              <span className="font-mono text-xs font-bold uppercase text-[var(--ink-muted)]">
                mobile-app/utils/attendanceCalculator.ts
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-5 space-y-3">
                <span className="neo-badge bg-[#CCFF00] text-black">Safe Bunk Buffer (B)</span>
                <p className="font-mono text-base font-extrabold">
                  B = floor((A - (T * N)) / T)
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  Finds the largest integer consecutive classes you can miss while maintaining{' '}
                  <code>A / (N + B) &gt;= T</code>.
                </p>
                <div className="border-t border-[var(--border-color)] pt-2 font-mono text-xs text-[var(--ink-muted)]">
                  Example: 9 attended / 10 held at 75% (T = 0.75) =&gt; floor((9 - 7.5)/0.75) ={' '}
                  <strong className="text-[var(--ink)]">2 safe bunks</strong> (9 / 12 = 75.0%).
                </div>
              </div>

              <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-5 space-y-3">
                <span className="neo-badge bg-[#FF5757] text-white">Deficit Recovery (C)</span>
                <p className="font-mono text-base font-extrabold">
                  C = ceil(((T * N) - A) / (1 - T))
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  When below target, finds the minimum consecutive classes you must attend to satisfy{' '}
                  <code>(A + C) / (N + C) &gt;= T</code>.
                </p>
                <div className="border-t border-[var(--border-color)] pt-2 font-mono text-xs text-[var(--ink-muted)]">
                  Example: 5 attended / 8 held (62.5%) at 75% =&gt; ceil((6 - 5)/0.25) ={' '}
                  <strong className="text-[var(--ink)]">Attend next 4</strong> (9 / 12 = 75.0%).
                </div>
              </div>
            </div>

            <div className="border-2 border-[var(--border-color)] bg-[#FACC15]/20 p-4 flex items-start gap-3">
              <Smartphone className="h-5 w-5 shrink-0 text-[#3B82F6] dark:text-[#38BDF8] mt-0.5" />
              <p className="text-xs leading-relaxed sm:text-sm">
                <strong>2x Lab Protection:</strong> Labs assign <code>weight = 2</code>. Missing
                one 2-hour lab adds +2 to total classes held (<code>N + 2</code>), which the
                Tier-1 Gatekeeper tests before allowing any bunk verdict.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* TRACK 2: CONTRIBUTOR HANDBOOK */
        <div id="contributors" className="space-y-8">
          <div className="neo-card-lg bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border-color)] pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />
                <h2 className="font-display text-2xl font-extrabold uppercase">
                  Local Development &amp; Test Suite
                </h2>
              </div>
              <a
                href={`${SITE_CONFIG.githubUrl}/blob/v2-upgrade/CONTRIBUTING.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-badge bg-[#FACC15] text-black hover:underline"
              >
                CONTRIBUTING.md
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <CopyBlock
                label="1. Clone & Install Mobile Client (Expo SDK 53)"
                command={`git clone ${SITE_CONFIG.githubUrl}\ncd Should_I_Bunk/mobile-app\nnpm install`}
              />
              <CopyBlock
                label="2. Run TypeScript, Expo Lint & Jest Suite (25 Tests)"
                command={`npx tsc --noEmit\nnpm run lint\nnpm test -- --coverage`}
              />
              <CopyBlock
                label="3. Run Legacy Flask Backend Pytest Checks (5 Tests)"
                command={`cd Should_I_Bunk\npip install -r backend/requirements-dev.txt\npython -m pytest backend/tests -v`}
              />
              <CopyBlock
                label="4. Run Website Locally (Independent Repo)"
                command={`git clone https://github.com/markstone111/Should_I_Bunk_Web.git\ncd Should_I_Bunk_Web\nnpm install && npm run dev`}
              />
            </div>
          </div>

          {/* Engineering Invariants */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="neo-card p-6 space-y-3">
              <span className="neo-badge bg-[#CCFF00] text-black">CRITICAL INVARIANTS</span>
              <h3 className="font-display text-xl font-extrabold uppercase">
                Non-Negotiable Rules For PRs
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                <li>
                  <strong>Zero-Failure Gatekeeper:</strong> Never override Tier-1 math when buffer{' '}
                  <code>&lt;= 0</code>.
                </li>
                <li>
                  <strong>1-to-1 Slot Binding:</strong> Attendance logs must match by{' '}
                  <code>timetableSlotId</code> first so multiple classes of one subject on the same
                  day stay isolated.
                </li>
                <li>
                  <strong>APK Weight Cap (&lt; 20 MB):</strong> Reject bloated native ML runtimes or
                  unnecessary assets inside <code>mobile-app/package.json</code>.
                </li>
                <li>
                  <strong>No Emojis in App UI:</strong> Keep UI typography crisp with Lucide icons
                  only.
                </li>
              </ul>
            </div>

            <div className="neo-card p-6 space-y-3">
              <div className="flex items-center gap-2">
                <GitBranch className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />
                <span className="font-mono text-xs font-extrabold uppercase">
                  CONVENTIONAL COMMITS
                </span>
              </div>
              <h3 className="font-display text-xl font-extrabold uppercase">
                Pull Request Checklist
              </h3>
              <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
                <li>
                  <code>feat(scope):</code> New user capability or feature
                </li>
                <li>
                  <code>fix(scope):</code> Deterministic bug resolution
                </li>
                <li>
                  <code>test(scope):</code> Unit or integration test updates
                </li>
                <li>
                  <code>docs(scope):</code> Guides, README, or website content
                </li>
              </ul>
              <p className="border-t-2 border-[var(--border-color)] pt-3 font-mono text-xs text-[var(--ink-muted)]">
                Check both Light &amp; Dark modes and ensure <code>npx tsc --noEmit</code>,{' '}
                <code>npm run lint</code>, and Jest pass cleanly before submitting.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
