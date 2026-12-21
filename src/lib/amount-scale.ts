/**
 * Stepped (non-linear) loan-amount scale for the EMI slider. Each step gets an
 * equal share of the track, so smaller amounts, where most loans are, get room:
 *
 *   ₹50,000 – ₹10 lakh   in steps of ₹50,000   (20 values)
 *   ₹10 lakh – ₹1 crore  in steps of ₹1 lakh   (90 more)
 *   ₹1 crore – ₹5 crore  in steps of ₹10 lakh  (40 more)
 *
 * The slider works on step indexes (0 … AMOUNT_STEPS.length − 1); one arrow key
 * press moves one step. A typed amount can be any value in range: the thumb sits
 * at the nearest step.
 */

const SEGMENTS = [
  { from: 50_000, to: 1_000_000, step: 50_000 },
  { from: 1_000_000, to: 10_000_000, step: 100_000 },
  { from: 10_000_000, to: 50_000_000, step: 1_000_000 },
] as const;

function buildSteps(): readonly number[] {
  const steps: number[] = [SEGMENTS[0].from];
  for (const { from, to, step } of SEGMENTS) {
    for (let v = from + step; v <= to; v += step) steps.push(v);
  }
  return steps;
}

export const AMOUNT_STEPS: readonly number[] = buildSteps();
export const AMOUNT_MIN = AMOUNT_STEPS[0];
export const AMOUNT_MAX = AMOUNT_STEPS[AMOUNT_STEPS.length - 1];
export const AMOUNT_LAST_INDEX = AMOUNT_STEPS.length - 1;

/** Amount at a slider position (clamped to the scale). */
export function amountAt(index: number): number {
  const i = Math.min(AMOUNT_LAST_INDEX, Math.max(0, Math.round(index)));
  return AMOUNT_STEPS[i];
}

/** Slider position of the step nearest to `amount` (ties go to the lower step). */
export function nearestAmountIndex(amount: number): number {
  if (amount <= AMOUNT_MIN) return 0;
  if (amount >= AMOUNT_MAX) return AMOUNT_LAST_INDEX;
  // Binary search for the first step ≥ amount.
  let lo = 0;
  let hi = AMOUNT_LAST_INDEX;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (AMOUNT_STEPS[mid] < amount) lo = mid + 1;
    else hi = mid;
  }
  const below = AMOUNT_STEPS[lo - 1];
  return amount - below <= AMOUNT_STEPS[lo] - amount ? lo - 1 : lo;
}
