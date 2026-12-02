// Appendix D. Session-only by design: a fresh submission deserves a fresh
// checklist, so nothing here touches storage.

export const SUBMISSION_ITEMS = [
  'Have I handled an empty input?',
  'Have I considered a single-element input?',
  'Have I considered duplicates and negative numbers?',
  'Are my loop boundaries correct?',
  'Am I accidentally modifying the input?',
  'Am I using the appropriate data structure?',
  'Have I introduced an expensive operation inside a loop?',
  'Have I considered recursion depth?',
  'Does my function return the expected type?',
  'Can I explain the time and space complexity?',
];

export const SUBMISSION_TOTAL = SUBMISSION_ITEMS.length;

/** Count of checked items, ignoring indices that no longer exist. */
export function submissionProgress(checked) {
  const set = new Set(Array.isArray(checked) ? checked : []);
  const completed = SUBMISSION_ITEMS.reduce(
    (count, _item, index) => count + (set.has(index) ? 1 : 0),
    0,
  );
  return { completed, total: SUBMISSION_TOTAL, label: `${completed}/${SUBMISSION_TOTAL}` };
}

export function resetSubmission() {
  return [];
}
