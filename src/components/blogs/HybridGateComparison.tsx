import { useState } from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { evaluateInteractiveDecision } from '@/utils/bunkMath';

interface CaseSpec {
  id: string;
  label: string;
  attended: number;
  total: number;
  weight: 1 | 2;
  strictness: 'Low' | 'Medium' | 'High';
  method: 'roll_call' | 'biometric';
  test: boolean;
  naiveVerdict: string;
  naiveDanger: string;
}

const CASES: CaseSpec[] = [
  {
    id: 'deficit-chill',
    label: '72% + Chill Prof',
    attended: 18,
    total: 25,
    weight: 1,
    strictness: 'Low',
    method: 'roll_call',
    test: false,
    naiveVerdict: '64% Probability: Skip Allowed',
    naiveDanger: 'Already 3% below mandatory 75% debarment line!',
  },
  {
    id: 'edge-lab',
    label: '75% Edge + 2x Lab',
    attended: 9,
    total: 12,
    weight: 2,
    strictness: 'Low',
    method: 'roll_call',
    test: false,
    naiveVerdict: 'Meets 75% today: Low Risk',
    naiveDanger: 'Skipping 2x lab crashes ratio from 75.0% to 64.3%!',
  },
  {
    id: 'biometric-test',
    label: '85% + Biometric + Test',
    attended: 17,
    total: 20,
    weight: 1,
    strictness: 'High',
    method: 'biometric',
    test: true,
    naiveVerdict: '85% Looks Safe',
    naiveDanger: 'Ignores un-proxiable biometric lock + imminent test.',
  },
];

export default function HybridGateComparison() {
  const [selectedId, setSelectedId] = useState(CASES[0].id);
  const spec = CASES.find((c) => c.id === selectedId) ?? CASES[0];

  const guarded = evaluateInteractiveDecision({
    attended: spec.attended,
    total: spec.total,
    targetPercentage: 75,
    weight: spec.weight,
    strictness: spec.strictness,
    method: spec.method,
    hasUpcomingTest: spec.test,
  });

  return (
    <div className="my-6 neo-card-lg bg-[var(--bg-canvas)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-color)] pb-3">
        <span className="font-mono text-xs font-extrabold uppercase">
          INTERACTIVE LAB // NAIVE ML VS TIER-1 GUARDRAIL
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedId(c.id)}
            className={`neo-btn px-3 py-1.5 font-mono text-xs font-bold ${
              selectedId === c.id ? 'bg-[#FACC15] text-black' : 'bg-[var(--bg-surface)]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="border-2 border-[#FF5757] bg-[var(--bg-surface)] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[#FF5757] font-mono text-xs font-extrabold uppercase">
            <AlertTriangle className="h-4 w-4" />
            <span>Naive Probability Model (v1)</span>
          </div>
          <p className="font-display text-base font-extrabold">{spec.naiveVerdict}</p>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">{spec.naiveDanger}</p>
        </div>

        <div className="border-2 border-[#10B981] bg-[var(--bg-surface)] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[#10B981] font-mono text-xs font-extrabold uppercase">
            <ShieldCheck className="h-4 w-4" />
            <span>Two-Tier Guardrail (v2)</span>
          </div>
          <p className="font-display text-base font-extrabold">{guarded.headline}</p>
          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {guarded.tacticalAdvice}
          </p>
        </div>
      </div>
    </div>
  );
}
