// Fixed-size sliding window of width k.
//
// `bestSoFar` is the maximum over the prefix of windows up to and including the
// current start. Sliding forward it never decreases; sliding *backwards* it
// recomputes for the shorter prefix rather than keeping the global maximum,
// because the point of the demo is what the algorithm knew at that moment.

export const WINDOW_ARRAY = [2, 1, 5, 1, 3, 2];
export const WINDOW_SIZE = 3;

/** Sum of every window of width `k`, left to right. */
export function windowSums(values = WINDOW_ARRAY, k = WINDOW_SIZE) {
  if (k <= 0 || k > values.length) return [];
  const sums = [];
  let sum = 0;
  for (let i = 0; i < values.length; i += 1) {
    sum += values[i];
    if (i >= k) sum -= values[i - k];
    if (i >= k - 1) sums.push(sum);
  }
  return sums;
}

/** Running maximum of `windowSums`. */
export function runningBest(values = WINDOW_ARRAY, k = WINDOW_SIZE) {
  let best = -Infinity;
  return windowSums(values, k).map((sum) => {
    best = Math.max(best, sum);
    return best;
  });
}

export function maxStart(values = WINDOW_ARRAY, k = WINDOW_SIZE) {
  return Math.max(0, values.length - k);
}

export function clampStart(start, values = WINDOW_ARRAY, k = WINDOW_SIZE) {
  const n = Number.isFinite(start) ? Math.trunc(start) : 0;
  return Math.min(maxStart(values, k), Math.max(0, n));
}

/** Everything the explorer shows for one window position. */
export function windowState(start, values = WINDOW_ARRAY, k = WINDOW_SIZE) {
  const from = clampStart(start, values, k);
  const sums = windowSums(values, k);
  const bests = runningBest(values, k);
  const indices = Array.from({ length: k }, (_, i) => from + i);

  const removed = from === 0 ? null : { index: from - 1, value: values[from - 1] };
  const added = from === 0 ? null : { index: from + k - 1, value: values[from + k - 1] };

  return {
    start: from,
    indices,
    window: indices.map((i) => values[i]),
    sum: sums[from],
    best: bests[from],
    removed,
    added,
    explanation:
      from === 0
        ? `The first window is the sum of the first ${k} values: ${indices.map((i) => values[i]).join(' + ')} = ${sums[from]}.`
        : `Slide right: drop nums[${removed.index}] = ${removed.value}, add nums[${added.index}] = ${added.value}. The sum changes by ${added.value - removed.value}, no re-addition needed.`,
  };
}
