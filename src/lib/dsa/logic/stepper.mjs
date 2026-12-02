// Bounds arithmetic shared by every Previous/Next walkthrough in the article.

/** Clamp a step index into `[0, total - 1]`; an empty sequence stays at 0. */
export function clampStep(index, total) {
  if (total <= 0) return 0;
  const n = Number.isFinite(index) ? Math.trunc(index) : 0;
  return Math.min(total - 1, Math.max(0, n));
}

/**
 * Next/previous never leave the sequence, which is what keeps the rendered
 * state and its explanation in agreement.
 */
export function stepAdvance(index, total, delta) {
  return clampStep(clampStep(index, total) + delta, total);
}

export function atFirst(index, total) {
  return clampStep(index, total) === 0;
}

export function atLast(index, total) {
  return total <= 0 || clampStep(index, total) === total - 1;
}

/** "Step 2 of 3" — 1-based for readers, 0-based in state. */
export function stepLabel(index, total) {
  return `Step ${total === 0 ? 0 : clampStep(index, total) + 1} of ${total}`;
}
