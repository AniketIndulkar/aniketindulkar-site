// The two-pointer, binary-search and monotonic-stack state tables, each checked
// against the states written out in the component markers.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  TWO_POINTERS_ARRAY,
  TWO_POINTERS_TARGET,
  twoPointersStateAt,
  twoPointersSteps,
} from '../src/lib/dsa/logic/two-pointers.mjs';
import {
  BINARY_SEARCH_ARRAY,
  BINARY_SEARCH_TARGET,
  binarySearchStateAt,
  binarySearchSteps,
} from '../src/lib/dsa/logic/binary-search.mjs';
import {
  MONOTONIC_ARRAY,
  monotonicStackSteps,
  nextGreaterElements,
} from '../src/lib/dsa/logic/monotonic-stack.mjs';

test('two pointers walks the documented (left, right, sum) states', () => {
  const steps = twoPointersSteps();
  assert.deepEqual(
    steps.map(({ left, right, sum }) => [left, right, sum]),
    [
      [0, 5, 13],
      [0, 4, 11],
      [1, 4, 12],
    ],
  );
  assert.deepEqual(
    steps.map(({ comparison }) => comparison),
    ['greater', 'less', 'equal'],
  );
  assert.equal(steps.at(-1).found, true);
  assert.equal(steps.filter(({ found }) => found).length, 1);
});

test('each two-pointer sum is really the sum of the two cells', () => {
  for (const { left, right, sum } of twoPointersSteps()) {
    assert.equal(sum, TWO_POINTERS_ARRAY[left] + TWO_POINTERS_ARRAY[right]);
  }
});

test('the two-pointer explanation agrees with the comparison it describes', () => {
  for (const state of twoPointersSteps()) {
    if (state.comparison === 'greater') assert.match(state.explanation, /move it left/);
    if (state.comparison === 'less') assert.match(state.explanation, /move it right/);
    if (state.comparison === 'equal') assert.match(state.explanation, /target/);
  }
});

test('two-pointer state lookup clamps instead of returning undefined', () => {
  assert.deepEqual(twoPointersStateAt(-3), twoPointersSteps()[0]);
  assert.deepEqual(twoPointersStateAt(99), twoPointersSteps().at(-1));
});

test('pointers only ever move inwards', () => {
  const steps = twoPointersSteps();
  for (let i = 1; i < steps.length; i += 1) {
    assert.ok(steps[i].left >= steps[i - 1].left);
    assert.ok(steps[i].right <= steps[i - 1].right);
  }
  assert.equal(TWO_POINTERS_TARGET, 12);
});

test('binary search walks the documented (left, right, mid) states', () => {
  const steps = binarySearchSteps();
  assert.deepEqual(
    steps.map(({ left, right, mid }) => [left, right, mid]),
    [
      [0, 7, 3],
      [4, 7, 5],
      [6, 7, 6],
    ],
  );
  assert.deepEqual(
    steps.map(({ value }) => value),
    [7, 11, 13],
  );
  assert.equal(steps.at(-1).found, true);
  assert.equal(steps.at(-1).value, BINARY_SEARCH_TARGET);
});

test('the discarded range only ever grows, and never hides the midpoint', () => {
  const steps = binarySearchSteps();
  for (let i = 1; i < steps.length; i += 1) {
    assert.ok(steps[i].discarded.length > steps[i - 1].discarded.length);
    for (const index of steps[i - 1].discarded) {
      assert.ok(steps[i].discarded.includes(index));
    }
  }
  for (const step of steps) {
    assert.equal(step.discarded.includes(step.mid), false);
    assert.equal(step.value, BINARY_SEARCH_ARRAY[step.mid]);
  }
});

test('binary search state lookup clamps instead of returning undefined', () => {
  assert.deepEqual(binarySearchStateAt(-1), binarySearchSteps()[0]);
  assert.deepEqual(binarySearchStateAt(50), binarySearchSteps().at(-1));
});

test('monotonic stack reproduces the six documented states', () => {
  const states = monotonicStackSteps();
  assert.equal(states.length, MONOTONIC_ARRAY.length + 1);

  // Stacks below are bottom-to-top, as written in the component marker.
  const expected = [
    { processed: 0, stackValues: [], result: [-1, -1, -1, -1, -1] },
    { processed: 1, stackValues: [2], result: [-1, -1, -1, -1, -1] },
    { processed: 2, stackValues: [2, 1], result: [-1, -1, -1, -1, -1] },
    { processed: 3, stackValues: [5], result: [5, 5, -1, -1, -1] },
    { processed: 4, stackValues: [5, 3], result: [5, 5, -1, -1, -1] },
    { processed: 5, stackValues: [5, 4], result: [5, 5, -1, 4, -1] },
  ];

  for (const [index, want] of expected.entries()) {
    assert.equal(states[index].processed, want.processed, `processed at ${index}`);
    assert.deepEqual(states[index].stackValues, want.stackValues, `stack at ${index}`);
    assert.deepEqual(states[index].result, want.result, `result at ${index}`);
  }
});

test('the monotonic stack output for [2,1,5,3,4] ends [5,5,-1,4,-1]', () => {
  assert.deepEqual(nextGreaterElements(), [5, 5, -1, 4, -1]);
  assert.deepEqual(monotonicStackSteps().at(-1).result, [5, 5, -1, 4, -1]);
});

test('the stack holds indices and stays strictly decreasing in value', () => {
  for (const state of monotonicStackSteps()) {
    for (const index of state.stack) {
      assert.ok(Number.isInteger(index) && index >= 0 && index < MONOTONIC_ARRAY.length);
    }
    const values = state.stack.map((index) => MONOTONIC_ARRAY[index]);
    for (let i = 1; i < values.length; i += 1) {
      assert.ok(values[i - 1] > values[i], `stack not decreasing: ${values}`);
    }
  }
});

test('a pending -1 belongs to an index still on the stack', () => {
  for (const state of monotonicStackSteps()) {
    for (const index of state.pending) {
      assert.equal(state.result[index], -1, `index ${index} should still be unanswered`);
    }
    // A resolved index is never pending again.
    for (const [index, value] of state.result.entries()) {
      if (value !== -1) assert.equal(state.pending.includes(index), false);
    }
  }
});

test('each index is pushed exactly once across the whole walkthrough', () => {
  const states = monotonicStackSteps();
  let pushes = 0;
  for (let i = 1; i < states.length; i += 1) {
    pushes += states[i].stack.length - (states[i - 1].stack.length - states[i].resolved.length);
  }
  assert.equal(pushes, MONOTONIC_ARRAY.length);
});

test('the general next-greater implementation holds for other arrays', () => {
  assert.deepEqual(nextGreaterElements([1, 2, 3]), [2, 3, -1]);
  assert.deepEqual(nextGreaterElements([3, 2, 1]), [-1, -1, -1]);
  assert.deepEqual(nextGreaterElements([2, 2, 3]), [3, 3, -1]);
  assert.deepEqual(nextGreaterElements([]), []);
  assert.deepEqual(nextGreaterElements([7]), [-1]);
});
