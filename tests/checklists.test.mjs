// Practice-checklist progress and its Markdown export, plus the session-only
// submission checklist.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  PRACTICE_GROUPS,
  PRACTICE_TOTAL,
  practiceItemKey,
  practiceItemKeys,
  practiceProblemUrl,
  practiceProgress,
  practiceProgressMarkdown,
  sanitiseCompleted,
} from '../src/lib/dsa/logic/practice.mjs';
import {
  SUBMISSION_ITEMS,
  SUBMISSION_TOTAL,
  resetSubmission,
  submissionProgress,
} from '../src/lib/dsa/logic/submission.mjs';

test('there are forty problems in eight groups of five', () => {
  assert.equal(PRACTICE_TOTAL, 40);
  assert.equal(PRACTICE_GROUPS.length, 8);
  for (const group of PRACTICE_GROUPS) {
    assert.equal(group.problems.length, 5, group.id);
  }
  assert.equal(new Set(practiceItemKeys()).size, 40);
});

test('satisfies the percentage acceptance cases', () => {
  const keys = practiceItemKeys();
  const one = practiceProgress([keys[0]]);
  assert.equal(one.completed, 1);
  assert.equal(one.percent, 2.5);
  assert.equal(one.percentLabel, '3%');

  const all = practiceProgress(keys);
  assert.equal(all.completed, 40);
  assert.equal(all.percent, 100);
  assert.equal(all.percentLabel, '100%');

  assert.equal(practiceProgress([]).completed, 0);
  assert.equal(practiceProgress([]).percentLabel, '0%');
});

test('group counts always add up to the overall count', () => {
  const keys = practiceItemKeys();
  for (const sample of [[], keys.slice(0, 1), keys.slice(0, 7), keys.slice(3, 22), keys]) {
    const progress = practiceProgress(sample);
    const summed = progress.groups.reduce((total, group) => total + group.completed, 0);
    assert.equal(summed, progress.completed, `sample of ${sample.length}`);
    assert.equal(progress.total, PRACTICE_TOTAL);
    for (const group of progress.groups) {
      assert.ok(group.completed <= group.total, group.id);
    }
  }
});

test('toggling an item off updates every count', () => {
  const keys = practiceItemKeys();
  const on = practiceProgress([keys[0], keys[1]]);
  const off = practiceProgress([keys[1]]);
  assert.equal(on.completed, 2);
  assert.equal(off.completed, 1);
  assert.equal(off.groups[0].completed, 1);
  assert.equal(practiceProgress([]).groups[0].completed, 0);
});

test('duplicate keys cannot inflate the count', () => {
  const key = practiceItemKeys()[0];
  assert.equal(practiceProgress([key, key, key]).completed, 1);
});

test('stored progress from an older revision is discarded', () => {
  const valid = practiceItemKeys()[0];
  assert.deepEqual(sanitiseCompleted([valid, 'arrays-hashing:9999', 'nope']), [valid]);
  assert.deepEqual(sanitiseCompleted(null), []);
  assert.deepEqual(sanitiseCompleted('arrays-hashing:1'), []);
  assert.deepEqual(sanitiseCompleted([valid, valid]), [valid]);
});

test('the copied Markdown matches the counts it reports', () => {
  const keys = practiceItemKeys();
  const markdown = practiceProgressMarkdown([keys[0], keys[5]]);

  assert.match(markdown, /^# Python for DSA — practice progress$/m);
  assert.match(markdown, /^2\/40 complete \(5%\)$/m);
  assert.equal((markdown.match(/^- \[x\] /gm) ?? []).length, 2);
  assert.equal((markdown.match(/^- \[ \] /gm) ?? []).length, 38);
  assert.equal((markdown.match(/^## /gm) ?? []).length, 8);
  assert.match(markdown, /^## Arrays and hashing \(1\/5\)$/m);
  assert.match(markdown, /^## Two pointers and sliding window \(1\/5\)$/m);
  assert.match(markdown, /^- \[x\] 217\. Contains Duplicate — Easy$/m);
  assert.ok(markdown.endsWith('\n'));
});

test('an empty and a complete checklist both export cleanly', () => {
  const empty = practiceProgressMarkdown([]);
  assert.equal((empty.match(/^- \[x\] /gm) ?? []).length, 0);
  assert.match(empty, /^0\/40 complete \(0%\)$/m);

  const full = practiceProgressMarkdown(practiceItemKeys());
  assert.equal((full.match(/^- \[x\] /gm) ?? []).length, 40);
  assert.match(full, /^40\/40 complete \(100%\)$/m);
});

test('every problem link is a real LeetCode problem-set URL', () => {
  for (const group of PRACTICE_GROUPS) {
    for (const problem of group.problems) {
      const url = new URL(practiceProblemUrl(problem.id));
      assert.equal(url.origin, 'https://leetcode.com');
      assert.equal(url.pathname, '/problemset/');
      assert.equal(url.searchParams.get('search'), problem.id);
    }
  }
});

test('item keys are unique and stable', () => {
  assert.equal(practiceItemKey('graphs', '200'), 'graphs:200');
  const ids = PRACTICE_GROUPS.flatMap((group) => group.problems.map((p) => p.id));
  assert.equal(new Set(ids).size, ids.length, 'problem numbers are unique');
});

test('the submission checklist counts and resets', () => {
  assert.equal(SUBMISSION_TOTAL, 10);
  assert.equal(submissionProgress([]).label, '0/10');
  assert.equal(submissionProgress([0]).completed, 1);
  assert.equal(submissionProgress([0, 3, 9]).label, '3/10');
  assert.equal(submissionProgress(SUBMISSION_ITEMS.map((_item, i) => i)).label, '10/10');

  // Unchecking is just a smaller list.
  assert.equal(submissionProgress([0, 3]).completed, 2);
  assert.equal(submissionProgress([3]).completed, 1);

  assert.deepEqual(resetSubmission(), []);
  assert.equal(submissionProgress(resetSubmission()).label, '0/10');
});

test('submission progress ignores indices that do not exist', () => {
  assert.equal(submissionProgress([0, 99, -1]).completed, 1);
  assert.equal(submissionProgress([0, 0]).completed, 1);
  assert.equal(submissionProgress(null).completed, 0);
  assert.equal(submissionProgress('nope').completed, 0);
});
