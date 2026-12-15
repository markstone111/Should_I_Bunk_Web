export type BunkVerdict =
  | 'SAFE_TO_BUNK'
  | 'CAUTION_BORDERLINE'
  | 'DO_NOT_BUNK'
  | 'CRITICAL_DEFICIT';

export type StrictnessLevel = 'Low' | 'Medium' | 'High';
export type AttendanceMethod = 'roll_call' | 'biometric' | 'qr_code' | 'sheet';

export interface InteractiveDecisionInput {
  attended: number;
  total: number;
  targetPercentage: number;
  weight: 1 | 2;
  strictness: StrictnessLevel;
  method: AttendanceMethod;
  hasUpcomingTest: boolean;
}

export interface RiskFactorSummary {
  label: string;
  impact: 'positive' | 'negative' | 'neutral';
  detail: string;
}

export interface InteractiveDecisionResult {
  safeToBunk: boolean;
  verdict: BunkVerdict;
  safetyScore: number;
  currentPercentage: number;
  projectedPercentageAfterBunk: number;
  currentBuffer: number;
  projectedBufferAfterBunk: number;
  currentClassesToRecover: number;
  classesToRecoverIfBunked: number;
  headline: string;
  tacticalAdvice: string;
  factors: RiskFactorSummary[];
}

/**
 * Exact parity with mobile-app/utils/attendanceCalculator.ts
 * Formula: B = floor((A - (T * N)) / T)
 */
export function calculateSafeBunks(
  attended: number,
  total: number,
  targetPercentage: number = 75
): number {
  if (total <= 0 || attended <= 0) return 0;
  if (targetPercentage <= 0) return 999;
  if (targetPercentage >= 100) return 0;

  const target = targetPercentage / 100;
  if (attended / total < target) return 0;

  const maxBunks = Math.floor((attended - target * total) / target);
  return Math.max(0, maxBunks);
}

/**
 * Exact parity with mobile-app/utils/attendanceCalculator.ts
 * Formula: C = ceil(((T * N) - A) / (1 - T))
 */
export function calculateClassesToAttend(
  attended: number,
  total: number,
  targetPercentage: number = 75
): number {
  if (targetPercentage >= 100) {
    return attended < total ? 999 : 0;
  }
  if (total <= 0) return 0;

  const target = targetPercentage / 100;
  if (attended / total >= target) return 0;

  const needed = Math.ceil((target * total - attended) / (1 - target));
  return Math.max(0, needed);
}

/**
 * Web mirror of mobile-app/utils/predictionEngine.ts (Tier 1 + Tier 2)
 */
export function evaluateInteractiveDecision(
  input: InteractiveDecisionInput
): InteractiveDecisionResult {
  const safeTotal = Math.max(0, Math.round(input.total));
  const safeAttended = Math.max(0, Math.min(safeTotal, Math.round(input.attended)));
  const target = Math.max(1, Math.min(100, input.targetPercentage));
  const weight = input.weight;

  if (safeTotal === 0) {
    return {
      safeToBunk: false,
      verdict: 'DO_NOT_BUNK',
      safetyScore: 0,
      currentPercentage: 0,
      projectedPercentageAfterBunk: 0,
      currentBuffer: 0,
      projectedBufferAfterBunk: 0,
      currentClassesToRecover: 0,
      classesToRecoverIfBunked: 1,
      headline: 'No baseline classes recorded yet',
      tacticalAdvice: 'Attend initial classes first to build your attendance buffer.',
      factors: [
        {
          label: 'Zero Baseline',
          impact: 'negative',
          detail: 'First class sets your 100% baseline.',
        },
      ],
    };
  }

  const currentPct = Math.round((safeAttended / safeTotal) * 1000) / 10;
  const projTotal = safeTotal + weight;
  const projPct = Math.round((safeAttended / projTotal) * 1000) / 10;
  const currentBuffer = calculateSafeBunks(safeAttended, safeTotal, target);
  const projectedBuffer = calculateSafeBunks(safeAttended, projTotal, target);
  const currentRecover = calculateClassesToAttend(safeAttended, safeTotal, target);
  const recoverIfBunked = calculateClassesToAttend(safeAttended, projTotal, target);

  // TIER 1: DETERMINISTIC MATHEMATICAL GATEKEEPER
  if (currentPct < target) {
    return {
      safeToBunk: false,
      verdict: 'CRITICAL_DEFICIT',
      safetyScore: 0,
      currentPercentage: currentPct,
      projectedPercentageAfterBunk: projPct,
      currentBuffer: 0,
      projectedBufferAfterBunk: 0,
      currentClassesToRecover: currentRecover,
      classesToRecoverIfBunked: recoverIfBunked,
      headline: `CRITICAL DEFICIT: ${currentPct}% (Target ${target}%)`,
      tacticalAdvice: `Bunking strictly blocked. Attend the next ${currentRecover} consecutive class(es) just to recover to ${target}%.`,
      factors: [
        {
          label: 'Tier-1 Hard Stop',
          impact: 'negative',
          detail: `Below ${target}% threshold; skipping extends recovery to ${recoverIfBunked} classes.`,
        },
      ],
    };
  }

  if (projPct < target) {
    return {
      safeToBunk: false,
      verdict: 'DO_NOT_BUNK',
      safetyScore: Math.max(5, Math.min(30, Math.round((projPct / target) * 30))),
      currentPercentage: currentPct,
      projectedPercentageAfterBunk: projPct,
      currentBuffer: 0,
      projectedBufferAfterBunk: 0,
      currentClassesToRecover: 0,
      classesToRecoverIfBunked: recoverIfBunked,
      headline: `ZERO BUFFER: Drops to ${projPct}%`,
      tacticalAdvice: `Do not bunk. Missing this ${weight}x session drops you below ${target}%, requiring ${recoverIfBunked} straight recoveries.`,
      factors: [
        {
          label: 'Zero Cushion',
          impact: 'negative',
          detail: `Skipping pushes attendance from ${currentPct}% down to ${projPct}%.`,
        },
      ],
    };
  }

  // TIER 2: CONTEXTUAL RISK MATRIX
  const factors: RiskFactorSummary[] = [];
  let score = 50;

  if (currentBuffer === 1) {
    score = 55;
    factors.push({
      label: 'Thin Buffer (1)',
      impact: 'negative',
      detail: 'Only 1 safe bunk left; skipping exhausts margin to 0.',
    });
  } else if (currentBuffer === 2) {
    score = 70;
    factors.push({
      label: 'Moderate Buffer (2)',
      impact: 'positive',
      detail: 'Solid 2-class buffer above target.',
    });
  } else {
    score = Math.min(92, 75 + currentBuffer * 4);
    factors.push({
      label: `Strong Cushion (+${currentBuffer})`,
      impact: 'positive',
      detail: `${currentBuffer} consecutive safe bunks available.`,
    });
  }

  if (input.method === 'biometric') {
    score -= 18;
    factors.push({ label: 'Biometric RFID', impact: 'negative', detail: 'Zero proxy flexibility (-18).' });
  } else if (input.method === 'roll_call') {
    score += 10;
    factors.push({ label: 'Roll Call', impact: 'positive', detail: 'Lower structural risk (+10).' });
  }

  if (input.strictness === 'High') {
    score -= 15;
    factors.push({ label: 'Strict Prof', impact: 'negative', detail: 'Internal/quiz penalty risk (-15).' });
  } else if (input.strictness === 'Low') {
    score += 10;
    factors.push({ label: 'Chill Prof', impact: 'positive', detail: 'Lenient attendance enforcement (+10).' });
  }

  if (input.hasUpcomingTest) {
    score -= 22;
    factors.push({ label: 'Test < 7 Days', impact: 'negative', detail: 'Exam hints / eligibility risk (-22).' });
  }

  if (weight > 1) {
    score -= 10;
    factors.push({ label: '2x Lab Weight', impact: 'negative', detail: 'Double attendance penalty (-10).' });
  }

  const finalScore = Math.max(10, Math.min(98, Math.round(score)));

  if (finalScore >= 70) {
    return {
      safeToBunk: true,
      verdict: 'SAFE_TO_BUNK',
      safetyScore: finalScore,
      currentPercentage: currentPct,
      projectedPercentageAfterBunk: projPct,
      currentBuffer,
      projectedBufferAfterBunk: projectedBuffer,
      currentClassesToRecover: 0,
      classesToRecoverIfBunked: 0,
      headline: `SAFE TO BUNK (${finalScore}% Score)`,
      tacticalAdvice:
        projectedBuffer > 0
          ? `Comfortably safe. Skipping shifts attendance to ${projPct}% with ${projectedBuffer} buffer left.`
          : `Safe for today. Attendance hits ${projPct}%, right on the target boundary.`,
      factors,
    };
  }

  if (finalScore >= 45) {
    return {
      safeToBunk: true,
      verdict: 'CAUTION_BORDERLINE',
      safetyScore: finalScore,
      currentPercentage: currentPct,
      projectedPercentageAfterBunk: projPct,
      currentBuffer,
      projectedBufferAfterBunk: projectedBuffer,
      currentClassesToRecover: 0,
      classesToRecoverIfBunked: 0,
      headline: `CAUTION: BORDERLINE (${finalScore}% Score)`,
      tacticalAdvice: `Mathematically above ${target}% (${projPct}%), but strictness or upcoming test raises risk.`,
      factors,
    };
  }

  return {
    safeToBunk: false,
    verdict: 'DO_NOT_BUNK',
    safetyScore: finalScore,
    currentPercentage: currentPct,
    projectedPercentageAfterBunk: projPct,
    currentBuffer,
    projectedBufferAfterBunk: projectedBuffer,
    currentClassesToRecover: 0,
    classesToRecoverIfBunked: 0,
    headline: `BETTER ATTEND (${finalScore}% Score)`,
    tacticalAdvice: `Buffer exists mathematically, yet contextual risks (biometric/strict prof/test) advise attending.`,
    factors,
  };
}
