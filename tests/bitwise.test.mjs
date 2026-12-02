// Four-bit AND / OR / XOR, including the endpoints of the sliders.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  applyBitwise,
  bitwiseState,
  clampOperand,
  toBinaryString,
  toBits,
} from '../src/lib/dsa/logic/bitwise.mjs';

test('satisfies the acceptance cases in the component marker', () => {
  assert.equal(applyBitwise('AND', 5, 3), 1);
  assert.equal(toBinaryString(applyBitwise('AND', 5, 3)), '0001');
  assert.equal(applyBitwise('OR', 5, 3), 7);
  assert.equal(toBinaryString(applyBitwise('OR', 5, 3)), '0111');
  assert.equal(applyBitwise('XOR', 5, 3), 6);
  assert.equal(toBinaryString(applyBitwise('XOR', 5, 3)), '0110');
});

test('works at both endpoints of the 0-15 range', () => {
  for (const operation of ['AND', 'OR', 'XOR']) {
    assert.equal(applyBitwise(operation, 0, 0), 0, `${operation} 0,0`);
  }
  assert.equal(applyBitwise('AND', 15, 15), 15);
  assert.equal(applyBitwise('OR', 0, 15), 15);
  assert.equal(applyBitwise('XOR', 15, 15), 0);
  assert.equal(toBinaryString(15), '1111');
  assert.equal(toBinaryString(0), '0000');
});

test('agrees with the native operators across the whole domain', () => {
  for (let a = 0; a <= 15; a += 1) {
    for (let b = 0; b <= 15; b += 1) {
      assert.equal(applyBitwise('AND', a, b), a & b);
      assert.equal(applyBitwise('OR', a, b), a | b);
      assert.equal(applyBitwise('XOR', a, b), a ^ b);
    }
  }
});

test('clamps anything outside the slider domain', () => {
  assert.equal(clampOperand(-4), 0);
  assert.equal(clampOperand(99), 15);
  assert.equal(clampOperand(3.7), 3);
  assert.equal(clampOperand('5'), 5);
  assert.equal(clampOperand(Number.NaN), 0);
  assert.equal(clampOperand(undefined), 0);
});

test('bits are most significant first and exactly four wide', () => {
  assert.deepEqual(toBits(5), [0, 1, 0, 1]);
  assert.deepEqual(toBits(8), [1, 0, 0, 0]);
  assert.equal(toBits(0).length, 4);
  assert.equal(toBits(15).length, 4);
});

test('an unknown operation falls back to AND rather than throwing', () => {
  const state = bitwiseState('NAND', 5, 3);
  assert.equal(state.operation, 'AND');
  assert.equal(state.result, 1);
});

test('state carries both the decimal and the binary expression', () => {
  const state = bitwiseState('XOR', 5, 3);
  assert.equal(state.expression, '5 ^ 3 = 6');
  assert.equal(state.binaryExpression, '0101 ^ 0011 = 0110');
});
