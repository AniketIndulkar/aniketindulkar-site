// Python slice semantics, independent of JavaScript's Array.prototype.slice.
//
// `Array.slice` cannot express a negative step at all, and it clips negative
// indices differently, so the article's SlicePlayground computes the index
// sequence itself and then reads the array through it.

/**
 * The ordered list of indices a Python slice visits.
 *
 * `start` and `stop` accept `null` for an omitted bound. The asymmetry worth
 * remembering: an omitted `stop` with a negative step walks past index 0 (the
 * `-1` sentinel), whereas an *explicit* `stop = -1` normalises to `n - 1` and
 * therefore yields nothing when the step is negative.
 *
 * @param {number} n length of the sequence
 * @param {number | null} start
 * @param {number | null} stop
 * @param {number} step
 * @returns {number[]}
 */
export function sliceIndices(n, start, stop, step) {
  if (!Number.isInteger(step) || step === 0) {
    throw new RangeError('slice step must be a non-zero integer');
  }
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('length must be a non-negative integer');
  }

  const positive = step > 0;
  const lo = positive ? 0 : -1;
  const hi = positive ? n : n - 1;
  const clip = (value) => Math.min(hi, Math.max(lo, value < 0 ? value + n : value));

  const from = start === null ? (positive ? 0 : n - 1) : clip(start);
  const to = stop === null ? (positive ? n : -1) : clip(stop);

  const indices = [];
  for (let i = from; positive ? i < to : i > to; i += step) indices.push(i);
  return indices;
}

/** Apply a Python slice to an array. */
export function sliceValues(values, start, stop, step) {
  return sliceIndices(values.length, start, stop, step).map((i) => values[i]);
}

/** `a[1:5]`, `a[::-1]`, `a[-3:]` — the expression a slice state spells out. */
export function sliceExpression(name, start, stop, step) {
  const text = (value) => (value === null ? '' : String(value));
  const body = step === 1 ? `${text(start)}:${text(stop)}` : `${text(start)}:${text(stop)}:${step}`;
  return `${name}[${body}]`;
}

/** Python's own repr for a list of integers, used for the output line. */
export function reprList(values) {
  return `[${values.join(', ')}]`;
}
