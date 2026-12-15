import { useMemo, useState } from 'react';
import {
  Check,
  Cpu,
  Layers,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  X,
} from 'lucide-react';
import { calculateClassesToAttend, calculateSafeBunks } from '@/utils/bunkMath';

type SlotStatus = 'unmarked' | 'present' | 'absent';

interface DemoSlot {
  slotId: string;
  time: string;
  title: string;
  code: string;
  room: string;
  typeLabel: string;
  weight: 1 | 2;
}

const DEMO_SLOTS: DemoSlot[] = [
  {
    slotId: 'slot-am-se',
    time: '09:00 - 10:00',
    title: 'Software Engineering',
    code: 'IT701',
    room: 'Hall 402',
    typeLabel: 'LECTURE (1x)',
    weight: 1,
  },
  {
    slotId: 'slot-pm-se-lab',
    time: '14:00 - 16:00',
    title: 'Software Engineering Lab',
    code: 'IT701-L',
    room: 'Lab 3',
    typeLabel: 'LAB (2x)',
    weight: 2,
  },
];

const STEPS = [
  {
    id: 0,
    code: '01 //',
    title: 'Multi-Slot 1-to-1 Day Engine',
    summary:
      'Morning theory and afternoon 2x lab of the exact same subject track independently via unique timetableSlotId keys — zero overwrites.',
    icon: Layers,
  },
  {
    id: 1,
    code: '02 //',
    title: 'Zero-Failure Tier-1 Gatekeeper',
    summary:
      'Pure math checks B = floor((A - T*N)/T) before contextual factors run. If your margin hits 0, bunking is blocked unconditionally.',
    icon: ShieldCheck,
  },
  {
    id: 2,
    code: '03 //',
    title: '1-Tap Android Widget (<50ms)',
    summary:
      'Tap Attended or Bunked straight from your home screen. Headless background execution logs storage and refreshes widgets without booting UI.',
    icon: Smartphone,
  },
  {
    id: 3,
    code: '04 //',
    title: 'What-If & Recovery Ladders',
    summary:
      'Preview exact class-by-class damage from skipping 3 lectures, or calculate the consecutive streak required to climb back to 75%.',
    icon: TrendingUp,
  },
];

export default function HowItWorksWalkthrough() {
  const [activeStep, setActiveStep] = useState(2);
  const [statuses, setStatuses] = useState<Record<string, SlotStatus>>({
    'slot-am-se': 'unmarked',
    'slot-pm-se-lab': 'unmarked',
  });

  // Baseline for SE subject: 10 attended / 12 held = 83.3% (Target 75%)
  const mathState = useMemo(() => {
    let attended = 10;
    let total = 12;

    for (const slot of DEMO_SLOTS) {
      const st = statuses[slot.slotId];
      if (st === 'present') {
        attended += slot.weight;
        total += slot.weight;
      } else if (st === 'absent') {
        total += slot.weight;
      }
    }

    const pct = Math.round((attended / total) * 1000) / 10;
    const safeBunks = calculateSafeBunks(attended, total, 75);
    const recover = calculateClassesToAttend(attended, total, 75);

    const activeSlot =
      DEMO_SLOTS.find((s) => statuses[s.slotId] === 'unmarked') ??
      DEMO_SLOTS[DEMO_SLOTS.length - 1];
    const markedCount = DEMO_SLOTS.filter((s) => statuses[s.slotId] !== 'unmarked').length;
    const allCompleted = markedCount === DEMO_SLOTS.length;

    return { attended, total, pct, safeBunks, recover, activeSlot, markedCount, allCompleted };
  }, [statuses]);

  const markSlot = (slotId: string, next: SlotStatus) => {
    setStatuses((prev) => ({ ...prev, [slotId]: next }));
  };

  const resetDemo = () => {
    setStatuses({ 'slot-am-se': 'unmarked', 'slot-pm-se-lab': 'unmarked' });
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Interactive Stepper */}
      <div className="lg:col-span-5 space-y-3">
        {STEPS.map((step) => {
          const Icon = step.icon;
          const selected = activeStep === step.id;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(step.id)}
              className={`neo-btn w-full text-left p-4 transition-all ${
                selected
                  ? 'bg-[#FACC15] text-black'
                  : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-muted)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 border-2 border-[var(--border-color)] p-1.5 ${
                    selected ? 'bg-white text-black' : 'bg-[var(--bg-muted)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold">{step.code}</span>
                    <h3 className="font-display text-base font-extrabold uppercase">
                      {step.title}
                    </h3>
                  </div>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                      selected ? 'text-black/90 font-medium' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {step.summary}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Interactive Android Widget + Architecture Visualizer */}
      <div className="lg:col-span-7">
        <div className="neo-card-lg bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-5">
          {/* Sub-Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 text-[#3B82F6] dark:text-[#38BDF8]" />
              <span className="font-mono text-xs font-extrabold uppercase">
                INTERACTIVE HOME SCREEN WIDGET SANDBOX (4x2)
              </span>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="neo-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-bold"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Demo</span>
            </button>
          </div>

          {/* Authentic Dark Android Home Screen Frame */}
          <div className="border-[3px] border-black bg-[#0F172A] p-4 text-white shadow-[5px_5px_0px_0px_var(--shadow-color)]">
            {/* Widget Top Bar */}
            <div className="flex items-center justify-between gap-2">
              <div className="font-mono text-[11px] font-bold tracking-wider">
                <span className="text-[#38BDF8]">CLASS COMMANDER</span>
                <span className="text-[#94A3B8]"> • Mon, Today</span>
              </div>
              <span
                className={`px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                  mathState.pct >= 75
                    ? 'bg-[#064E3B] text-[#34D399]'
                    : 'bg-[#7F1D1D] text-[#F87171]'
                }`}
              >
                {mathState.pct}% ({mathState.attended}/{mathState.total})
              </span>
            </div>

            {/* Active Hero Card Inside Widget */}
            <div className="mt-3 rounded-lg border border-slate-700 bg-[#1E293B] p-4">
              {mathState.allCompleted ? (
                <div className="py-2 text-center space-y-1.5">
                  <p className="font-display text-base font-extrabold text-[#34D399]">
                    All Classes Completed Today
                  </p>
                  <p className="font-mono text-xs text-slate-300">
                    {mathState.markedCount} of {DEMO_SLOTS.length} logged •{' '}
                    {mathState.safeBunks > 0
                      ? `${mathState.safeBunks} safe bunks left`
                      : `Attend next ${mathState.recover} to restore 75%`}
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#60A5FA]">
                      {mathState.activeSlot.time} • {mathState.activeSlot.typeLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                        mathState.safeBunks > 0
                          ? 'bg-[#064E3B] text-[#34D399]'
                          : mathState.recover === 0
                          ? 'bg-[#78350F] text-[#FBBF24]'
                          : 'bg-[#7F1D1D] text-[#F87171]'
                      }`}
                    >
                      {mathState.safeBunks > 0
                        ? `+${mathState.safeBunks} SAFE BUNKS`
                        : mathState.recover === 0
                        ? '0 BUFFER (BORDERLINE)'
                        : `NEED ${mathState.recover} CLASSES`}
                    </span>
                  </div>

                  <p className="mt-2 font-display text-lg font-extrabold text-white">
                    {mathState.activeSlot.title} ({mathState.activeSlot.code})
                  </p>
                  <p className="font-mono text-xs text-slate-400">
                    Room: {mathState.activeSlot.room} • slotId: {mathState.activeSlot.slotId}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => markSlot(mathState.activeSlot.slotId, 'present')}
                      className="inline-flex items-center gap-1.5 rounded bg-[#2563EB] px-3.5 py-1.5 font-display text-xs font-extrabold text-white hover:bg-[#1D4ED8] cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Attended</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => markSlot(mathState.activeSlot.slotId, 'absent')}
                      className="inline-flex items-center gap-1.5 rounded bg-[#334155] px-3.5 py-1.5 font-display text-xs font-extrabold text-[#F87171] hover:bg-[#475569] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Bunked</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Widget Footer Preview */}
            <p className="mt-2.5 font-mono text-[11px] text-slate-400">
              {mathState.allCompleted
                ? 'Tap Reset Demo above to replay headless widget actions.'
                : statuses['slot-am-se'] === 'unmarked'
                ? 'Up Next: 14:00 Software Engineering Lab (2x Weight)'
                : 'Slot 1 saved independently! Lab slot queued cleanly.'}
            </p>
          </div>

          {/* 1-to-1 Slot State Inspector proving zero-overwrite fix */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DEMO_SLOTS.map((slot) => {
              const st = statuses[slot.slotId];
              return (
                <div
                  key={slot.slotId}
                  className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-mono text-[10px] font-bold text-[var(--ink-muted)]">
                      {slot.slotId}
                    </p>
                    <p className="font-display text-xs font-extrabold uppercase">
                      {slot.time} ({slot.weight}x)
                    </p>
                  </div>
                  <span
                    className={`border border-[var(--border-color)] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase ${
                      st === 'present'
                        ? 'bg-[#CCFF00] text-black'
                        : st === 'absent'
                        ? 'bg-[#FF5757] text-white'
                        : 'bg-[var(--bg-muted)]'
                    }`}
                  >
                    {st}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
