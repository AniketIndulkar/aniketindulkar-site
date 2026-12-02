// Fixed-size sliding window: sums, the running best, and what "best so far"
// means when the reader slides backwards.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  WINDOW_ARRAY,
  WINDOW_SIZE,
  clampStart,
  maxStart,
  runningBest,
  windowState,
  windowSums,
} from '../src/lib/dsa/logic/sliding-window.mjs';

test('produces the documented sums and running maximum', () => {
  assert.deepEqual(windowSums(), [8, 7, 9, 6]);
  assert.deepEqual(runningBest(), [8, 8, 9, 9]);
  assert.equal(maxStart(), 3);
});

test('satisfies the acceptance cases in the component marker', () => {
  assert.equal(windowState(2).sum, 9);
  assert.equal(windowState(2).best, 9);
  assert.equal(windowState(3).sum, 6);
  assert.equal(windowState(3).best, 9);
});

test('each sum is recomputed from the input, not carried in state', () => {
  for (let start = 0; start <= maxStart(); start += 1) {
    const state = windowState(start);
    const direct = state.indices.reduce((total, index) => total + WINDOW_ARRAY[index], 0);
    assert.equal(state.sum, direct, `sum at start ${start}`);
    assert.equal(state.window.length, WINDOW_SIZE);
  }
});

test('the best so far never decreases while moving forward', () => {
  let previous = -Infinity;
  for (let start = 0; start <= maxStart(); start += 1) {
    const { best } = windowState(start);
    assert.ok(best >= previous, `best dropped at start ${start}`);
    previous = best;
  }
});

test('moving backwards recomputes the best for that prefix, not the global best', () => {
  const globalBest = Math.max(...windowSums());
  assert.equal(windowState(3).best, globalBest);
  // Sliding back to start 1 must forget the 9 that only appears at start 2.
  assert.equal(windowState(1).best, 8);
  assert.notEqual(windowState(1).best, globalBest);
  assert.equal(windowState(0).best, 8);
});

test('the slide explanation names the value removed and the value added', () => {
  const first = windowState(0);
  assert.equal(first.removed, null);
  assert.equal(first.added, null);
  assert.match(first.explanation, /first window/);

  const second = windowState(1);
  assert.deepEqual(second.removed, { index: 0, value: WINDOW_ARRAY[0] });
  assert.deepEqual(second.added, { index: WINDOW_SIZE, value: WINDOW_ARRAY[WINDOW_SIZE] });
  assert.equal(second.sum, first.sum - second.removed.value + second.added.value);
});

test('the start index is clamped to the available windows', () => {
  assert.equal(clampStart(-4), 0);
  assert.equal(clampStart(99), 3);
  assert.equal(clampStart(Number.NaN), 0);
  assert.equal(windowState(-1).start, 0);
  assert.equal(windowState(99).start, 3);
});

test('a window wider than the array produces nothing rather than throwing', () => {
  assert.deepEqual(windowSums([1, 2], 5), []);
  assert.deepEqual(windowSums([1, 2], 0), []);
  assert.deepEqual(runningBest([1, 2], 5), []);
});
