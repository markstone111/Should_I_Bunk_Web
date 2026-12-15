import { useState } from 'react';
import { Flame, RotateCcw } from 'lucide-react';
import { calculateClassesToAttend, calculateSafeBunks } from '@/utils/bunkMath';

export default function RecoveryTrapLab() {
  const [attended, setAttended] = useState(15);
  const [total, setTotal] = useState(20); // Exactly 75.0%
  const target = 75;

  const pct = total > 0 ? Math.round((attended / total) * 1000) / 10 : 0;
  const safeBunks = calculateSafeBunks(attended, total, target);
  const recovery = calculateClassesToAttend(attended, total, target);

  const simulateBunk = (weight: 1 | 2) => {
    setTotal((t) => t + weight);
  };

  const simulateAttend = () => {
    setAttended((a) => a + 1);
    setTotal((t) => t + 1);
  };

  const reset = () => {
    setAttended(15);
    setTotal(20);
  };

  return (
    <div className="my-6 neo-card-lg bg-[var(--bg-canvas)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-[#FF5757]" />
          <span className="font-mono text-xs font-extrabold uppercase">
            INTERACTIVE LAB // 75% RECOVERY PENALTY
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="neo-btn inline-flex items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] font-bold"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset (15/20)</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Ratio
          </p>
          <p className="mt-1 font-mono text-xl font-extrabold">
            {attended}/{total}
          </p>
        </div>
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            Attendance %
          </p>
          <p
            className={`mt-1 font-mono text-xl font-extrabold ${
              pct >= 75 ? 'text-[#10B981]' : 'text-[#FF5757]'
            }`}
          >
            {pct}%
          </p>
        </div>
        <div className="border-2 border-[var(--border-color)] bg-[var(--bg-surface)] p-3">
          <p className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
            {recovery > 0 ? 'Must Attend' : 'Safe Bunks'}
          </p>
          <p
            className={`mt-1 font-mono text-xl font-extrabold ${
              recovery > 0 ? 'text-[#FF5757]' : 'text-[#10B981]'
            }`}
          >
            {recovery > 0 ? `${recovery} straight` : `+${safeBunks}`}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => simulateBunk(1)}
          className="neo-btn bg-[#FF5757] px-4 py-2 font-display text-xs font-extrabold uppercase text-white"
        >
          Bunk 1x Lecture
        </button>
        <button
          type="button"
          onClick={() => simulateBunk(2)}
          className="neo-btn bg-[#FACC15] px-4 py-2 font-display text-xs font-extrabold uppercase text-black"
        >
          Bunk 2x Lab
        </button>
        <button
          type="button"
          onClick={simulateAttend}
          className="neo-btn bg-[#CCFF00] px-4 py-2 font-display text-xs font-extrabold uppercase text-black"
        >
          Attend 1x Class
        </button>
      </div>
    </div>
  );
}
