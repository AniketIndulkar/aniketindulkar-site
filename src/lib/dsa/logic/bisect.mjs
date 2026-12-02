// `bisect_left` / `bisect_right` on a sorted array, plus the derived count of
// equal elements. Written as a real binary search rather than `indexOf`, so the
// explorer demonstrates the function it is teaching.

/** Number of elements strictly less than `target` — Python's `bisect_left`. */
export function bisectLeft(sorted, target) {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid;
  }
  return low;
}

/** Number of elements less than or equal to `target` — Python's `bisect_right`. */
export function bisectRight(sorted, target) {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] <= target) low = mid + 1;
    else high = mid;
  }
  return low;
}

/**
 * Both boundaries and the span between them.
 * `count` is how many copies of `target` the array holds, which is why the two
 * boundaries are more useful than a plain "found at" index.
 */
export function bisectBoundaries(sorted, target) {
  const left = bisectLeft(sorted, target);
  const right = bisectRight(sorted, target);
  return { left, right, count: right - left, equalIndices: range(left, right) };
}

function range(from, to) {
  const out = [];
  for (let i = from; i < to; i += 1) out.push(i);
  return out;
}
