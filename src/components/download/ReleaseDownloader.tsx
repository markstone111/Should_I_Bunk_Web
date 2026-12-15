import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Package,
  QrCode,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

interface ReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface ReleasePayload {
  tag_name: string;
  name: string;
  published_at: string;
  html_url: string;
  assets: ReleaseAsset[];
}

const RELEASE_CACHE_KEY = 'sib_gh_latest_release';
const CACHE_TTL_MS = 15 * 60 * 1000;

export default function ReleaseDownloader() {
  const [release, setRelease] = useState<ReleasePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedCmd, setCopiedCmd] = useState(false);

  useEffect(() => {
    const loadRelease = async () => {
      try {
        const cachedRaw = localStorage.getItem(RELEASE_CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as { data: ReleasePayload | null; ts: number };
          if (Date.now() - cached.ts < CACHE_TTL_MS) {
            setRelease(cached.data);
            setLoading(false);
            return;
          }
        }

        const res = await fetch(
          `https://api.github.com/repos/${SITE_CONFIG.githubRepo}/releases/latest`
        );
        if (res.ok) {
          const data = (await res.json()) as ReleasePayload;
          setRelease(data);
          localStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
        } else {
          localStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify({ data: null, ts: Date.now() }));
        }
      } catch {
        // Fallback to static releases page cleanly
      } finally {
        setLoading(false);
      }
    };

    loadRelease();
  }, []);

  const apkAsset = release?.assets?.find((a) => a.name.toLowerCase().endsWith('.apk'));
  const targetUrl = apkAsset?.browser_download_url || release?.html_url || SITE_CONFIG.githubReleasesUrl;
  const sizeMb = apkAsset ? `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB` : '< 20 MB Target';
  const verifyCommand = `sha256sum ${apkAsset?.name || 'Should_I_Bunk_v2.apk'}`;

  useEffect(() => {
    QRCode.toDataURL(targetUrl, {
      width: 180,
      margin: 2,
      color: { dark: '#000000', light: '#FFFFFF' },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [targetUrl]);

  const copyVerify = async () => {
    try {
      await navigator.clipboard.writeText(verifyCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Download Panel */}
      <div className="lg:col-span-8 neo-card-lg bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border-color)] pb-4">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#3B82F6] dark:text-[#38BDF8]" />
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
              {loading
                ? 'CHECKING GITHUB RELEASES...'
                : release
                ? `LATEST RELEASE • ${release.tag_name}`
                : 'DIRECT GITHUB RELEASES'}
            </span>
          </div>
          <span className="neo-badge bg-[#CCFF00] text-black">{sizeMb}</span>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-2xl font-extrabold uppercase sm:text-3xl">
            {apkAsset ? apkAsset.name : 'Should I Bunk? Android APK'}
          </h2>
          <p className="text-sm font-medium leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {apkAsset
              ? 'Signed standalone Android build compiled with native Home Screen Widgets (Class Commander 4x2 + Quick Glance 2x2) and offline attendance calculations.'
              : 'No pre-attached .apk asset is published on GitHub Releases yet, or the release API is temporarily unavailable. Visit the GitHub Releases & Actions page to grab the latest preview build or compile locally with EAS / Gradle.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={targetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex items-center gap-2 bg-[#CCFF00] px-6 py-3 font-display text-sm font-extrabold uppercase text-black"
          >
            <Download className="h-4 w-4 stroke-[2.5]" />
            <span>{apkAsset ? 'Download Android APK' : 'Open GitHub Releases'}</span>
          </a>

          <a
            href={SITE_CONFIG.githubReleasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn inline-flex items-center gap-2 bg-[var(--bg-canvas)] px-5 py-3 font-mono text-xs font-extrabold uppercase"
          >
            <ExternalLink className="h-4 w-4" />
            <span>All Releases &amp; Tags</span>
          </a>
        </div>

        {/* Verification Box */}
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-canvas)] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-extrabold uppercase">
              <Terminal className="h-3.5 w-3.5" />
              <span>Optional Checksum Verification</span>
            </span>
            <button
              type="button"
              onClick={copyVerify}
              className="neo-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-bold"
            >
              {copiedCmd ? <Check className="h-3 w-3 text-[#10B981]" /> : <Copy className="h-3 w-3" />}
              <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="overflow-x-auto border border-[var(--border-color)] bg-[var(--bg-surface)] p-3 font-mono text-xs">
            {verifyCommand}
          </pre>
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981] shrink-0" />
            <span>Requirements: Android 8.0+ (API 26–35+). Source code 100% auditable on GitHub.</span>
          </p>
        </div>
      </div>

      {/* Desktop-to-Phone QR Panel */}
      <div className="lg:col-span-4 neo-card-lg bg-[#FACC15] p-6 text-black flex flex-col items-center justify-between text-center space-y-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 border-2 border-black bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase">
            <QrCode className="h-3.5 w-3.5" />
            <span>Scan From Phone</span>
          </span>
          <h3 className="pt-2 font-display text-xl font-extrabold uppercase">
            Desktop To Mobile Transfer
          </h3>
        </div>

        <div className="border-[3px] border-black bg-white p-3 shadow-[4px_4px_0px_0px_#000000]">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt="QR code to download Should I Bunk APK on Android"
              className="h-44 w-44"
            />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center font-mono text-xs font-bold">
              Generating QR...
            </div>
          )}
        </div>

        <p className="font-mono text-xs font-bold leading-relaxed text-black/85">
          Point your Android camera here to open the release directly on your device—no cables
          needed.
        </p>
      </div>
    </div>
  );
}
