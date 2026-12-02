// bisect_left / bisect_right boundaries and the count between them.

import test from 'node:test';
import assert from 'node:assert/strict';

import { bisectBoundaries, bisectLeft, bisectRight } from '../src/lib/dsa/logic/bisect.mjs';

const ARRAY = [1, 2, 2, 2, 4, 5];

test('satisfies the acceptance cases in the component marker', () => {
  const expected = [
    [2, { left: 1, right: 4, count: 3 }],
    [3, { left: 4, right: 4, count: 0 }],
    [0, { left: 0, right: 0, count: 0 }],
    [6, { left: 6, right: 6, count: 0 }],
  ];

  for (const [target, want] of expected) {
    const got = bisectBoundaries(ARRAY, target);
    assert.equal(got.left, want.left, `left for ${target}`);
    assert.equal(got.right, want.right, `right for ${target}`);
    assert.equal(got.count, want.count, `count for ${target}`);
  }
});

test('boundaries agree with a linear count for every target the slider offers', () => {
  for (let target = 0; target <= 6; target += 1) {
    const less = ARRAY.filter((value) => value < target).length;
    const lessOrEqual = ARRAY.filter((value) => value <= target).length;
    assert.equal(bisectLeft(ARRAY, target), less, `left for ${target}`);
    assert.equal(bisectRight(ARRAY, target), lessOrEqual, `right for ${target}`);
  }
});

test('equalIndices covers exactly the matching cells', () => {
  assert.deepEqual(bisectBoundaries(ARRAY, 2).equalIndices, [1, 2, 3]);
  assert.deepEqual(bisectBoundaries(ARRAY, 1).equalIndices, [0]);
  assert.deepEqual(bisectBoundaries(ARRAY, 3).equalIndices, []);
});

test('insertion after the final index is reachable', () => {
  const { left, right } = bisectBoundaries(ARRAY, 6);
  assert.equal(left, ARRAY.length);
  assert.equal(right, ARRAY.length);
});

test('an empty array puts both boundaries at zero', () => {
  assert.deepEqual(bisectBoundaries([], 3), { left: 0, right: 0, count: 0, equalIndices: [] });
});
