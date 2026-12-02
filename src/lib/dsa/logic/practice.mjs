// The 40 practice problems of Appendix A, in their eight groups.
//
// This module is the single source of truth for the checklist widget. A test
// parses the Markdown tables in the article and asserts they still agree, so
// editing the prose cannot silently desynchronise the two.
//
// Links point at LeetCode's problem set filtered by problem number rather than
// at a guessed `/problems/<slug>/` URL, so every link resolves even though the
// slugs were never verified against the site.

export const PRACTICE_STORAGE_KEY = 'python-dsa-practice-v1';

export const PRACTICE_GROUPS = [
  {
    id: 'arrays-hashing',
    title: 'Arrays and hashing',
    problems: [
      { id: '217', title: 'Contains Duplicate', difficulty: 'Easy' },
      { id: '1', title: 'Two Sum', difficulty: 'Easy' },
      { id: '242', title: 'Valid Anagram', difficulty: 'Easy' },
      { id: '49', title: 'Group Anagrams', difficulty: 'Medium' },
      { id: '347', title: 'Top K Frequent Elements', difficulty: 'Medium' },
    ],
  },
  {
    id: 'two-pointers-sliding-window',
    title: 'Two pointers and sliding window',
    problems: [
      { id: '125', title: 'Valid Palindrome', difficulty: 'Easy' },
      { id: '167', title: 'Two Sum II', difficulty: 'Medium' },
      { id: '15', title: '3Sum', difficulty: 'Medium' },
      { id: '3', title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium' },
      { id: '209', title: 'Minimum Size Subarray Sum', difficulty: 'Medium' },
    ],
  },
  {
    id: 'stack-heap',
    title: 'Stack and heap',
    problems: [
      { id: '20', title: 'Valid Parentheses', difficulty: 'Easy' },
      { id: '155', title: 'Min Stack', difficulty: 'Medium' },
      { id: '739', title: 'Daily Temperatures', difficulty: 'Medium' },
      { id: '215', title: 'Kth Largest Element in an Array', difficulty: 'Medium' },
      { id: '239', title: 'Sliding Window Maximum', difficulty: 'Hard' },
    ],
  },
  {
    id: 'binary-search-prefix-sums',
    title: 'Binary search and prefix sums',
    problems: [
      { id: '704', title: 'Binary Search', difficulty: 'Easy' },
      { id: '35', title: 'Search Insert Position', difficulty: 'Easy' },
      {
        id: '34',
        title: 'Find First and Last Position of Element in Sorted Array',
        difficulty: 'Medium',
      },
      { id: '875', title: 'Koko Eating Bananas', difficulty: 'Medium' },
      { id: '560', title: 'Subarray Sum Equals K', difficulty: 'Medium' },
    ],
  },
  {
    id: 'linked-lists-trees',
    title: 'Linked lists and trees',
    problems: [
      { id: '206', title: 'Reverse Linked List', difficulty: 'Easy' },
      { id: '141', title: 'Linked List Cycle', difficulty: 'Easy' },
      { id: '104', title: 'Maximum Depth of Binary Tree', difficulty: 'Easy' },
      { id: '102', title: 'Binary Tree Level Order Traversal', difficulty: 'Medium' },
      { id: '98', title: 'Validate Binary Search Tree', difficulty: 'Medium' },
    ],
  },
  {
    id: 'graphs',
    title: 'Graphs',
    problems: [
      { id: '200', title: 'Number of Islands', difficulty: 'Medium' },
      { id: '994', title: 'Rotting Oranges', difficulty: 'Medium' },
      { id: '207', title: 'Course Schedule', difficulty: 'Medium' },
      { id: '684', title: 'Redundant Connection', difficulty: 'Medium' },
      { id: '743', title: 'Network Delay Time', difficulty: 'Medium' },
    ],
  },
  {
    id: 'backtracking-dp',
    title: 'Backtracking and dynamic programming',
    problems: [
      { id: '78', title: 'Subsets', difficulty: 'Medium' },
      { id: '46', title: 'Permutations', difficulty: 'Medium' },
      { id: '39', title: 'Combination Sum', difficulty: 'Medium' },
      { id: '70', title: 'Climbing Stairs', difficulty: 'Easy' },
      { id: '322', title: 'Coin Change', difficulty: 'Medium' },
    ],
  },
  {
    id: 'greedy-trie-bits',
    title: 'Greedy, trie and bits',
    problems: [
      { id: '56', title: 'Merge Intervals', difficulty: 'Medium' },
      { id: '55', title: 'Jump Game', difficulty: 'Medium' },
      { id: '208', title: 'Implement Trie', difficulty: 'Medium' },
      { id: '136', title: 'Single Number', difficulty: 'Easy' },
      { id: '191', title: 'Number of 1 Bits', difficulty: 'Easy' },
    ],
  },
];

export const PRACTICE_PROBLEMSET_URL = 'https://leetcode.com/problemset/';

/** A LeetCode problem-set URL filtered to one problem number. */
export function practiceProblemUrl(id) {
  return `${PRACTICE_PROBLEMSET_URL}?search=${encodeURIComponent(id)}`;
}

/** Stable per-item key, used for the checkbox id and for stored progress. */
export function practiceItemKey(groupId, problemId) {
  return `${groupId}:${problemId}`;
}

export const PRACTICE_TOTAL = PRACTICE_GROUPS.reduce(
  (total, group) => total + group.problems.length,
  0,
);

export function practiceItemKeys() {
  return PRACTICE_GROUPS.flatMap((group) =>
    group.problems.map((problem) => practiceItemKey(group.id, problem.id)),
  );
}

/**
 * Completed counts per group and overall.
 *
 * `percent` is the exact value and `percentLabel` the rounded display string,
 * so 1 of 40 is 2.5% exactly and shows as "3%".
 */
export function practiceProgress(completed) {
  const done = new Set(completed ?? []);
  const groups = PRACTICE_GROUPS.map((group) => {
    const count = group.problems.filter((problem) =>
      done.has(practiceItemKey(group.id, problem.id)),
    ).length;
    return { id: group.id, title: group.title, completed: count, total: group.problems.length };
  });
  const total = PRACTICE_TOTAL;
  const completedCount = groups.reduce((sum, group) => sum + group.completed, 0);
  const percent = total === 0 ? 0 : (completedCount / total) * 100;

  return {
    groups,
    completed: completedCount,
    total,
    percent,
    percentLabel: `${Math.round(percent)}%`,
  };
}

/** The Markdown the "Copy practice progress" button puts on the clipboard. */
export function practiceProgressMarkdown(completed) {
  const done = new Set(completed ?? []);
  const progress = practiceProgress(completed);
  const lines = [
    '# Python for DSA — practice progress',
    '',
    `${progress.completed}/${progress.total} complete (${progress.percentLabel})`,
    '',
  ];

  for (const group of PRACTICE_GROUPS) {
    const count = group.problems.filter((problem) =>
      done.has(practiceItemKey(group.id, problem.id)),
    ).length;
    lines.push(`## ${group.title} (${count}/${group.problems.length})`, '');
    for (const problem of group.problems) {
      const mark = done.has(practiceItemKey(group.id, problem.id)) ? 'x' : ' ';
      lines.push(`- [${mark}] ${problem.id}. ${problem.title} — ${problem.difficulty}`);
    }
    lines.push('');
  }

  return `${lines.join('\n').trimEnd()}\n`;
}

/**
 * Accept only keys that still exist, so a stored list from an older revision of
 * the article cannot inflate the counts.
 */
export function sanitiseCompleted(values) {
  if (!Array.isArray(values)) return [];
  const known = new Set(practiceItemKeys());
  return [...new Set(values.filter((value) => known.has(value)))];
}
