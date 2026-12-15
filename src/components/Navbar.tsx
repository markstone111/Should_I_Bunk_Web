import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Star, Sun, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/data/site';

interface NavbarProps {
  initialPath?: string;
}

const STAR_CACHE_KEY = 'sib_gh_star_cache';
const STAR_CACHE_TTL_MS = 15 * 60 * 1000;

export default function Navbar({ initialPath = '/' }: NavbarProps) {
  const [currentPath, setCurrentPath] = useState(initialPath);
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    const syncState = () => {
      setCurrentPath(window.location.pathname);
      setIsDark(document.documentElement.classList.contains('dark'));
      setMobileOpen(false);
    };

    syncState();
    document.addEventListener('astro:page-load', syncState);
    return () => document.removeEventListener('astro:page-load', syncState);
  }, []);

  useEffect(() => {
    const loadStars = async () => {
      try {
        const cachedRaw = localStorage.getItem(STAR_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { count: number; ts: number };
          if (Date.now() - cached.ts < STAR_CACHE_TTL_MS) {
            setStars(cached.count);
            return;
          }
        }
        const res = await fetch(`https://api.github.com/repos/${SITE_CONFIG.githubRepo}`);
        if (!res.ok) return;
        const data = (await res.json()) as { stargazers_count?: number };
        if (typeof data.stargazers_count === 'number') {
          setStars(data.stargazers_count);
          localStorage.setItem(
            STAR_CACHE_KEY,
            JSON.stringify({ count: data.stargazers_count, ts: Date.now() })
          );
        }
      } catch {
        // Silent fallback if offline or rate-limited
      }
    };

    loadStars();
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('sib_theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in private browsing
    }
  };

  const isActive = (href: string) => {
    if (href === '/') return currentPath === '/';
    return currentPath === href || currentPath.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b-[2.5px] border-[var(--border-color)] bg-[var(--bg-canvas)]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Identity */}
        <a
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Should I Bunk Home"
        >
          <img
            src="/app-icon.png"
            alt="Should I Bunk Logo"
            className="h-9 w-9 border-2 border-[var(--border-color)] bg-white object-cover shadow-[2px_2px_0px_0px_var(--shadow-color)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-extrabold tracking-tight uppercase sm:text-xl">
              Should I Bunk?
            </span>
            <span className="hidden sm:inline-flex items-center border-2 border-[var(--border-color)] bg-[#CCFF00] px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-black">
              {SITE_CONFIG.version}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 font-display text-sm font-bold transition-all border-2 ${
                  active
                    ? 'border-[var(--border-color)] bg-[#FACC15] text-black shadow-[2px_2px_0px_0px_var(--shadow-color)]'
                    : 'border-transparent hover:border-[var(--border-color)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: GitHub Star, Theme Toggler, Small Download Button */}
        <div className="flex items-center gap-2">
          {/* GitHub Star Pill */}
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star Should I Bunk on GitHub"
            className="neo-btn inline-flex items-center gap-1.5 bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-bold"
          >
            <Star className="h-4 w-4 fill-[#FACC15] text-[#0A0A0A] dark:text-[#FACC15]" />
            <span className="hidden sm:inline">Star</span>
            {stars !== null && (
              <span className="border-l-2 border-[var(--border-color)] pl-1.5 font-extrabold">
                {stars}
              </span>
            )}
          </a>

          {/* Theme Toggler */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="neo-btn inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-surface)]"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#FDE047]" />
            ) : (
              <Moon className="h-4 w-4 text-black" />
            )}
          </button>

          {/* Compact Download Button */}
          <a
            href="/download"
            className="neo-btn inline-flex items-center gap-1.5 bg-[#CCFF00] px-3 py-1.5 font-display text-xs font-extrabold uppercase tracking-wide text-black"
          >
            <Download className="h-3.5 w-3.5 stroke-[2.5]" />
            <span className="hidden xs:inline sm:inline">Download</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="neo-btn inline-flex h-9 w-9 items-center justify-center bg-[var(--bg-surface)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          className="border-t-[2.5px] border-[var(--border-color)] bg-[var(--bg-surface)] px-4 py-4 lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`neo-btn px-3 py-2 text-center font-display text-sm font-bold ${
                    active ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-muted)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
