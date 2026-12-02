// Bounds arithmetic shared by the Previous/Next walkthroughs.

import test from 'node:test';
import assert from 'node:assert/strict';

import { atFirst, atLast, clampStep, stepAdvance, stepLabel } from '../src/lib/dsa/logic/stepper.mjs';

test('next and previous never leave the sequence', () => {
  const total = 3;
  let index = 0;
  for (let i = 0; i < 10; i += 1) index = stepAdvance(index, total, 1);
  assert.equal(index, total - 1);
  for (let i = 0; i < 10; i += 1) index = stepAdvance(index, total, -1);
  assert.equal(index, 0);
});

test('clamping tolerates nonsense input', () => {
  assert.equal(clampStep(-5, 3), 0);
  assert.equal(clampStep(99, 3), 2);
  assert.equal(clampStep(1.8, 3), 1);
  assert.equal(clampStep(Number.NaN, 3), 0);
  assert.equal(clampStep(2, 0), 0);
});

test('boundary flags drive the disabled state of the buttons', () => {
  assert.equal(atFirst(0, 3), true);
  assert.equal(atFirst(1, 3), false);
  assert.equal(atLast(2, 3), true);
  assert.equal(atLast(1, 3), false);
  // An empty sequence is simultaneously at both ends, so both buttons stay off.
  assert.equal(atFirst(0, 0), true);
  assert.equal(atLast(0, 0), true);
});

test('the label counts from one for readers', () => {
  assert.equal(stepLabel(0, 3), 'Step 1 of 3');
  assert.equal(stepLabel(2, 3), 'Step 3 of 3');
  assert.equal(stepLabel(9, 3), 'Step 3 of 3');
  assert.equal(stepLabel(0, 0), 'Step 0 of 0');
});
