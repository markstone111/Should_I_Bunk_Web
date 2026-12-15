import { useState } from 'react';
import { Bug, CheckCircle2, RotateCcw } from 'lucide-react';

type Mode = 'legacy' | 'v2';

export default function SlotCollisionDemo() {
  const [mode, setMode] = useState<Mode>('v2');
  const [morningStatus, setMorningStatus] = useState<'unmarked' | 'present' | 'absent'>('unmarked');
  const [labStatus, setLabStatus] = useState<'unmarked' | 'present' | 'absent'>('unmarked');

  const markMorning = (status: 'present' | 'absent') => {
    setMorningStatus(status);
    if (mode === 'legacy') {
      // Legacy bug: slot.dayOfWeek matched all slots of same subject on that day!
      setLabStatus(status);
    }
  };

  const reset = () => {
    setMorningStatus('unmarked');
    setLabStatus('unmarked');
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    reset();
  };

  return (
    <div className="my-6 neo-card-lg bg-[var(--bg-canvas)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
        <span className="font-mono text-xs font-extrabold uppercase">
          INTERACTIVE DIFF // MULTI-SLOT BINDING
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => switchMode('legacy')}
            className={`neo-btn inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-bold ${
              mode === 'legacy' ? 'bg-[#FF5757] text-white' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <Bug className="h-3 w-3" />
            <span>Legacy (dayOfWeek Bug)</span>
          </button>
          <button
            type="button"
            onClick={() => switchMode('v2')}
            className={`neo-btn inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-bold ${
              mode === 'v2' ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            <CheckCircle2 className="h-3 w-3" />
            <span>v2 (timetableSlotId)</span>
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset demo"
            className="neo-btn bg-[var(--bg-surface)] p-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[11px] font-bold text-[#3B82F6] dark:text-[#38BDF8]">
              09:00 • SE Theory (1x)
            </span>
            <span className="neo-badge bg-[var(--bg-muted)]">{morningStatus}</span>
          </div>
          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => markMorning('present')}
              className="neo-btn bg-[#CCFF00] px-3 py-1 font-mono text-xs font-extrabold text-black"
            >
              Mark Present
            </button>
            <button
              type="button"
              onClick={() => markMorning('absent')}
              className="neo-btn bg-[#FF5757] px-3 py-1 font-mono text-xs font-extrabold text-white"
            >
              Mark Bunked
            </button>
          </div>
        </div>

        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[11px] font-bold text-[#3B82F6] dark:text-[#38BDF8]">
              14:00 • SE Lab (2x)
            </span>
            <span
              className={`neo-badge ${
                mode === 'legacy' && labStatus !== 'unmarked'
                  ? 'bg-[#FF5757] text-white'
                  : 'bg-[var(--bg-muted)]'
              }`}
            >
              {labStatus}
            </span>
          </div>
          <p className="font-mono text-[11px] text-[var(--ink-muted)]">
            {mode === 'legacy' && labStatus !== 'unmarked'
              ? 'BUG: Overwritten by morning click because both shared dayOfWeek!'
              : 'Isolated cleanly by unique slotId!'}
          </p>
        </div>
      </div>
    </div>
  );
}
