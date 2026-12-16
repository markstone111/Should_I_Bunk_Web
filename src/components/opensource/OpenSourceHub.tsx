import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  GitFork,
  HeartHandshake,
  Layers,
  Smartphone,
  Star,
  Users,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

interface RepoMeta {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
}

interface Contributor {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

const CACHE_KEY = 'sib_gh_oss_hub_cache';
const CACHE_TTL_MS = 15 * 60 * 1000;

const CONTRIBUTOR_PATHS = [
  {
    code: 'TRACK 01',
    title: 'Student Testers & QA',
    badge: 'Beginner Friendly',
    accent: 'bg-[#CCFF00]',
    icon: Smartphone,
    description:
      'Test Android APK builds across OEM devices (OnePlus, Xiaomi, Samsung, Pixel), check dark/light contrast, and file reproducible bug reports.',
    ctaLabel: 'File a Bug Report',
    ctaHref: SITE_CONFIG.githubNewBugUrl,
  },
  {
    code: 'TRACK 02',
    title: 'React Native & Math Devs',
    badge: 'TypeScript + Jest',
    accent: 'bg-[#FACC15]',
    icon: Code2,
    description:
      'Help build Phase 5 1-tap QR batch timetable sharing, Phase 6 Bunk Budget streaks, and expand Jest unit tests in mobile-app/__tests__/.',
    ctaLabel: 'Browse Open Issues',
    ctaHref: SITE_CONFIG.githubIssuesUrl,
  },
  {
    code: 'TRACK 03',
    title: 'Android Widget Crafters',
    badge: 'RemoteViews JSX',
    accent: 'bg-[#38BDF8]',
    icon: Layers,
    description:
      'Enhance ClassCommander (4x2) and QuickGlance (2x2) widget states, headless task speed, and multi-device launcher compatibility.',
    ctaLabel: 'Inspect Widget Code',
    ctaHref: `${SITE_CONFIG.githubUrl}/tree/v2-upgrade/mobile-app/widgets`,
  },
  {
    code: 'TRACK 04',
    title: 'Docs, Blogs & Web Portal',
    badge: 'Astro + MDX',
    accent: 'bg-[#34D399]',
    icon: BookOpen,
    description:
      'Write campus math guides, fix doc typos, or improve this showcase portal inside the open-source Should_I_Bunk_Web repository.',
    ctaLabel: 'Website Repository',
    ctaHref: 'https://github.com/markstone111/Should_I_Bunk_Web',
  },
];

export default function OpenSourceHub() {
  const [repo, setRepo] = useState<RepoMeta | null>(null);
  const [contributors, setContributors] = useState<Contributor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const parsed = JSON.parse(cachedRaw) as {
            repo: RepoMeta | null;
            contributors: Contributor[];
            ts: number;
          };
          if (Date.now() - parsed.ts < CACHE_TTL_MS) {
            setRepo(parsed.repo);
            setContributors(parsed.contributors);
            setLoading(false);
            return;
          }
        }

        const [repoRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/repos/${SITE_CONFIG.githubRepo}`),
          fetch(`https://api.github.com/repos/${SITE_CONFIG.githubRepo}/contributors?per_page=12`),
        ]);

        const repoData = repoRes.ok ? ((await repoRes.json()) as RepoMeta) : null;
        const contribData = contribRes.ok ? ((await contribRes.json()) as Contributor[]) : [];

        setRepo(repoData);
        setContributors(Array.isArray(contribData) ? contribData : []);

        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            repo: repoData,
            contributors: Array.isArray(contribData) ? contribData : [],
            ts: Date.now(),
          })
        );
      } catch {
        // Silent graceful fallback
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div className="space-y-14">
      {/* 1. Star Callout + Live Repo Telemetry */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 neo-card-lg bg-[#CCFF00] p-6 text-black sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>SUPPORT OPEN-SOURCE STUDENT TOOLS</span>
            </span>

            <h2 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-4xl">
              Give A Star. Help Another Student Skip Debarment.
            </h2>

            <p className="text-sm font-semibold leading-relaxed text-black/85 sm:text-base">
              Every GitHub star boosts discoverability for students searching for an ad-free,
              transparent attendance tracker—and motivates contributors keeping the codebase
              lightweight and zero-failure.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center gap-2 bg-black px-5 py-3 font-display text-sm font-extrabold uppercase text-white"
            >
              <Star className="h-4 w-4 fill-[#FACC15] text-[#FACC15]" />
              <span>Star on GitHub</span>
            </a>

            <a
              href={`${SITE_CONFIG.githubUrl}/fork`}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex items-center gap-2 bg-white px-5 py-3 font-display text-sm font-extrabold uppercase text-black"
            >
              <GitFork className="h-4 w-4" />
              <span>Fork Repository</span>
            </a>
          </div>
        </div>

        {/* Live Telemetry Grid */}
        <div className="lg:col-span-5 neo-card-lg bg-[var(--bg-surface)] p-6 space-y-5">
          <div className="flex items-center justify-between border-b-2 border-[var(--border-color)] pb-3">
            <span className="font-mono text-xs font-extrabold uppercase text-[#3B82F6] dark:text-[#38BDF8]">
              {loading ? 'SYNCING GITHUB API...' : 'LIVE REPOSITORY TELEMETRY'}
            </span>
            <span className="neo-badge bg-[#FACC15] text-black">MIT LICENSE</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-3.5">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                <Star className="h-3.5 w-3.5 fill-[#FACC15] text-black dark:text-[#FACC15]" />
                Stars
              </span>
              <p className="mt-1 font-mono text-2xl font-extrabold">
                {repo ? repo.stargazers_count : '—'}
              </p>
            </div>

            <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-3.5">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                <GitFork className="h-3.5 w-3.5" />
                Forks
              </span>
              <p className="mt-1 font-mono text-2xl font-extrabold">
                {repo ? repo.forks_count : '—'}
              </p>
            </div>

            <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-3.5">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                <AlertCircle className="h-3.5 w-3.5" />
                Open Issues
              </span>
              <p className="mt-1 font-mono text-2xl font-extrabold">
                {repo ? repo.open_issues_count : '—'}
              </p>
            </div>

            <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-3.5">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                <GitBranch className="h-3.5 w-3.5" />
                Active Dev
              </span>
              <p className="mt-1 font-mono text-base font-extrabold truncate">v2-upgrade</p>
            </div>
          </div>

          <a
            href="/docs#contributors"
            className="neo-btn flex w-full items-center justify-center gap-2 bg-[var(--bg-canvas)] py-2.5 font-mono text-xs font-extrabold uppercase"
          >
            <span>Open Contributor Setup Docs</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 2. Contributor Roles Matrix */}
      <div>
        <div className="mb-8">
          <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#3B82F6] dark:text-[#38BDF8]">
            WAYS TO CONTRIBUTE
          </span>
          <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            Pick Your Impact Track
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CONTRIBUTOR_PATHS.map((track) => {
            const Icon = track.icon;
            return (
              <div key={track.code} className="neo-card p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-extrabold text-[#3B82F6] dark:text-[#38BDF8]">
                      {track.code}
                    </span>
                    <span className={`neo-badge text-black ${track.accent}`}>{track.badge}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0" />
                    <h3 className="font-display text-xl font-extrabold uppercase">{track.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {track.description}
                  </p>
                </div>

                <div>
                  <a
                    href={track.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-btn inline-flex items-center gap-1.5 bg-[var(--bg-canvas)] px-4 py-2 font-mono text-xs font-extrabold uppercase"
                  >
                    <span>{track.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Contributors Wall */}
      <div className="neo-card bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border-color)] pb-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#10B981]" />
            <h2 className="font-display text-xl font-extrabold uppercase sm:text-2xl">
              Contributors &amp; Builders
            </h2>
          </div>
          <span className="font-mono text-xs font-bold uppercase text-[var(--ink-muted)]">
            PRs Always Welcome
          </span>
        </div>

        {contributors.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {contributors.map((c) => (
              <a
                key={c.login}
                href={c.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn inline-flex items-center gap-2.5 bg-[var(--bg-canvas)] px-3 py-2"
              >
                <img
                  src={c.avatar_url}
                  alt={c.login}
                  className="h-7 w-7 border border-[var(--border-color)] object-cover"
                />
                <span className="font-mono text-xs font-extrabold">@{c.login}</span>
                <span className="border border-[var(--border-color)] bg-[#CCFF00] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-black">
                  {c.contributions} commits
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--ink-muted)]">
            Created by{' '}
            <a
              href={SITE_CONFIG.creator.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[var(--ink)] underline underline-offset-4"
            >
              {SITE_CONFIG.creator.handle}
            </a>
            . Open your first Pull Request on GitHub to appear here automatically!
          </p>
        )}
      </div>
    </div>
  );
}
