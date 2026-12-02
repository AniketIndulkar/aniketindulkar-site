// Python slice semantics, checked against CPython.
//
// tests/fixtures/python-slice-cases.json holds every allowed combination of the
// SlicePlayground's controls, evaluated by Python itself. That makes this a
// parity test rather than a second reading of the specification.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  reprList,
  sliceExpression,
  sliceIndices,
  sliceValues,
} from '../src/lib/dsa/logic/slice.mjs';

const fixture = JSON.parse(
  readFileSync(new URL('./fixtures/python-slice-cases.json', import.meta.url), 'utf8'),
);

test('matches CPython for every allowed start/stop/step combination', () => {
  assert.equal(fixture.cases.length, 1176);

  for (const { start, stop, step, indices, values } of fixture.cases) {
    const label = `nums[${start ?? ''}:${stop ?? ''}:${step}]`;
    assert.deepEqual(sliceIndices(fixture.values.length, start, stop, step), indices, label);
    assert.deepEqual(sliceValues(fixture.values, start, stop, step), values, label);
  }
});

test('satisfies the acceptance cases in the component marker', () => {
  const nums = [10, 20, 30, 40, 50, 60];
  assert.deepEqual(sliceValues(nums, 1, 5, 1), [20, 30, 40, 50]);
  assert.deepEqual(sliceValues(nums, null, null, -1), [60, 50, 40, 30, 20, 10]);
  assert.deepEqual(sliceValues(nums, null, -1, -1), []);
  assert.deepEqual(sliceValues(nums, -3, null, 1), [40, 50, 60]);
  assert.deepEqual(sliceValues(nums, null, null, 2), [10, 30, 50]);
});

test('an omitted stop differs from an explicit stop of -1 under a negative step', () => {
  const nums = [10, 20, 30, 40, 50, 60];
  // Omitted stop walks past index 0 via the -1 sentinel.
  assert.equal(sliceValues(nums, null, null, -1).length, 6);
  // An explicit -1 normalises to n - 1, so nothing is below the start.
  assert.deepEqual(sliceValues(nums, null, -1, -1), []);
});

test('rejects a zero or non-integer step the way Python does', () => {
  assert.throws(() => sliceIndices(6, 0, 6, 0), RangeError);
  assert.throws(() => sliceIndices(6, 0, 6, 1.5), RangeError);
  assert.throws(() => sliceIndices(-1, 0, 1, 1), RangeError);
});

test('handles an empty sequence without producing indices', () => {
  for (const step of [-3, -1, 1, 3]) {
    assert.deepEqual(sliceIndices(0, null, null, step), []);
  }
});

test('writes the expression the way Python would be written', () => {
  assert.equal(sliceExpression('nums', 1, 5, 1), 'nums[1:5]');
  assert.equal(sliceExpression('nums', null, null, -1), 'nums[::-1]');
  assert.equal(sliceExpression('nums', -3, null, 1), 'nums[-3:]');
  assert.equal(sliceExpression('nums', null, null, 2), 'nums[::2]');
  assert.equal(sliceExpression('nums', 0, -1, -2), 'nums[0:-1:-2]');
});

test('prints a list the way Python reprs one', () => {
  assert.equal(reprList([]), '[]');
  assert.equal(reprList([20, 30]), '[20, 30]');
});
