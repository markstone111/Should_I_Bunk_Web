import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Minus,
  Plus,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import {
  evaluateInteractiveDecision,
  type AttendanceMethod,
  type StrictnessLevel,
} from '@/utils/bunkMath';

interface Preset {
  label: string;
  attended: number;
  total: number;
  target: number;
  weight: 1 | 2;
  strictness: StrictnessLevel;
  method: AttendanceMethod;
  test: boolean;
}

const PRESETS: Preset[] = [
  {
    label: 'Safe Cushion (12/13)',
    attended: 12,
    total: 13,
    target: 75,
    weight: 1,
    strictness: 'Low',
    method: 'roll_call',
    test: false,
  },
  {
    label: 'Razor Edge (3/4)',
    attended: 3,
    total: 4,
    target: 75,
    weight: 1,
    strictness: 'Low',
    method: 'roll_call',
    test: false,
  },
  {
    label: '2x Lab Risk (9/11)',
    attended: 9,
    total: 11,
    target: 75,
    weight: 2,
    strictness: 'Medium',
    method: 'sheet',
    test: false,
  },
  {
    label: 'Deficit Trap (5/8)',
    attended: 5,
    total: 8,
    target: 75,
    weight: 1,
    strictness: 'Low',
    method: 'roll_call',
    test: false,
  },
];

export default function BunkSimulator() {
  const [attended, setAttended] = useState(12);
  const [total, setTotal] = useState(13);
  const [target, setTarget] = useState(75);
  const [weight, setWeight] = useState<1 | 2>(1);
  const [strictness, setStrictness] = useState<StrictnessLevel>('Low');
  const [method, setMethod] = useState<AttendanceMethod>('roll_call');
  const [hasUpcomingTest, setHasUpcomingTest] = useState(false);

  const decision = useMemo(
    () =>
      evaluateInteractiveDecision({
        attended,
        total,
        targetPercentage: target,
        weight,
        strictness,
        method,
        hasUpcomingTest,
      }),
    [attended, total, target, weight, strictness, method, hasUpcomingTest]
  );

  const applyPreset = (p: Preset) => {
    setAttended(p.attended);
    setTotal(p.total);
    setTarget(p.target);
    setWeight(p.weight);
    setStrictness(p.strictness);
    setMethod(p.method);
    setHasUpcomingTest(p.test);
  };

  const updateTotal = (next: number) => {
    const clamped = Math.max(0, Math.min(200, next));
    setTotal(clamped);
    if (attended > clamped) setAttended(clamped);
  };

  const updateAttended = (next: number) => {
    const clamped = Math.max(0, Math.min(total, next));
    setAttended(clamped);
  };

  const verdictStyle =
    decision.verdict === 'SAFE_TO_BUNK'
      ? 'bg-[#CCFF00] text-black'
      : decision.verdict === 'CAUTION_BORDERLINE'
      ? 'bg-[#FACC15] text-black'
      : 'bg-[#FF5757] text-white';

  const VerdictIcon =
    decision.verdict === 'SAFE_TO_BUNK'
      ? ShieldCheck
      : decision.verdict === 'CAUTION_BORDERLINE'
      ? AlertTriangle
      : ShieldAlert;

  return (
    <div className="neo-card-lg bg-[var(--bg-canvas)] p-4 sm:p-6 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#3B82F6] dark:text-[#38BDF8]" />
          <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
            LIVE BUNK SIMULATOR // TRY IT
          </span>
        </div>
        <span className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
          Real App Math
        </span>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p)}
            className="neo-btn bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-bold"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Steppers Row */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {/* Attended */}
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <span className="block font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Attended (A)
          </span>
          <div className="mt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => updateAttended(attended - 1)}
              aria-label="Decrease attended classes"
              className="neo-btn flex h-7 w-7 items-center justify-center bg-[var(--bg-muted)]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-xl font-extrabold">{attended}</span>
            <button
              type="button"
              onClick={() => updateAttended(attended + 1)}
              aria-label="Increase attended classes"
              className="neo-btn flex h-7 w-7 items-center justify-center bg-[var(--bg-muted)]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Total Held */}
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <span className="block font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Total Held (N)
          </span>
          <div className="mt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => updateTotal(total - 1)}
              aria-label="Decrease total classes"
              className="neo-btn flex h-7 w-7 items-center justify-center bg-[var(--bg-muted)]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono text-xl font-extrabold">{total}</span>
            <button
              type="button"
              onClick={() => updateTotal(total + 1)}
              aria-label="Increase total classes"
              className="neo-btn flex h-7 w-7 items-center justify-center bg-[var(--bg-muted)]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Target Criteria */}
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <span className="block font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Target %
          </span>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {[70, 75, 80].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTarget(t)}
                className={`border-2 border-[var(--border-color)] py-1 font-mono text-xs font-extrabold cursor-pointer ${
                  target === t
                    ? 'bg-[#3B82F6] text-white'
                    : 'bg-[var(--bg-muted)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                {t}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tier-2 Context Controls */}
      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
        <button
          type="button"
          onClick={() => setWeight((w) => (w === 1 ? 2 : 1))}
          className={`neo-btn flex items-center justify-center gap-1 px-2 py-1.5 font-mono text-[11px] font-bold ${
            weight === 2 ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-surface)]'
          }`}
        >
          <FlaskConical className="h-3.5 w-3.5" />
          <span>{weight === 2 ? '2x Lab' : '1x Lecture'}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            setStrictness((s) => (s === 'Low' ? 'Medium' : s === 'Medium' ? 'High' : 'Low'))
          }
          className={`neo-btn px-2 py-1.5 font-mono text-[11px] font-bold ${
            strictness === 'High' ? 'bg-[#FF5757] text-white' : 'bg-[var(--bg-surface)]'
          }`}
        >
          Prof: {strictness}
        </button>

        <button
          type="button"
          onClick={() => setMethod((m) => (m === 'roll_call' ? 'biometric' : 'roll_call'))}
          className={`neo-btn px-2 py-1.5 font-mono text-[11px] font-bold ${
            method === 'biometric' ? 'bg-[#38BDF8] text-black' : 'bg-[var(--bg-surface)]'
          }`}
        >
          {method === 'biometric' ? 'Biometric' : 'Roll Call'}
        </button>

        <button
          type="button"
          onClick={() => setHasUpcomingTest((v) => !v)}
          className={`neo-btn px-2 py-1.5 font-mono text-[11px] font-bold ${
            hasUpcomingTest ? 'bg-[#FF5757] text-white' : 'bg-[var(--bg-surface)]'
          }`}
        >
          {hasUpcomingTest ? 'Test < 7d!' : 'No Test'}
        </button>
      </div>

      {/* Live Verdict Banner */}
      <div
        className={`border-[2.5px] border-[var(--border-color)] p-4 shadow-[3px_3px_0px_0px_var(--shadow-color)] ${verdictStyle}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <VerdictIcon className="h-5 w-5 shrink-0 stroke-[2.5]" />
            <p className="font-display text-base font-extrabold uppercase sm:text-lg">
              {decision.headline}
            </p>
          </div>
          <span className="border-2 border-black bg-white px-2 py-0.5 font-mono text-xs font-extrabold text-black shrink-0">
            {decision.safetyScore}/100
          </span>
        </div>
        <p className="mt-1.5 text-xs font-semibold opacity-95 sm:text-sm">
          {decision.tacticalAdvice}
        </p>
      </div>

      {/* Math Metrics Strip */}
      <div className="grid grid-cols-3 gap-2.5 text-center">
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-2.5">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Current %
          </p>
          <p className="mt-0.5 font-mono text-lg font-extrabold">{decision.currentPercentage}%</p>
        </div>
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-2.5">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            If Skipped
          </p>
          <p className="mt-0.5 font-mono text-lg font-extrabold">
            {decision.projectedPercentageAfterBunk}%
          </p>
        </div>
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-2.5">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            {decision.currentClassesToRecover > 0 ? 'Recover (C)' : 'Buffer (B)'}
          </p>
          <p
            className={`mt-0.5 font-mono text-lg font-extrabold ${
              decision.currentClassesToRecover > 0
                ? 'text-[#FF5757]'
                : 'text-[#10B981]'
            }`}
          >
            {decision.currentClassesToRecover > 0
              ? `Attend ${decision.currentClassesToRecover}`
              : `+${decision.currentBuffer}`}
          </p>
        </div>
      </div>

      {/* Context Factor Breakdown */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        {decision.factors.slice(0, 4).map((f) => (
          <span
            key={f.label}
            title={f.detail}
            className="inline-flex items-center gap-1 border border-[var(--border-color)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-bold"
          >
            <CheckCircle2
              className={`h-3 w-3 ${
                f.impact === 'positive' ? 'text-[#10B981]' : 'text-[#FF5757]'
              }`}
            />
            {f.label}
          </span>
        ))}
      </div>
    </div>
  );
}
