// Two-pointer walkthrough over a sorted array looking for a pair summing to a
// target. The states are fixed teaching data, derived rather than hand-copied
// so the sums shown can never drift from the array.

import { clampStep } from './stepper.mjs';

export const TWO_POINTERS_ARRAY = [1, 2, 4, 7, 10, 12];
export const TWO_POINTERS_TARGET = 12;

const MOVES = [
  { left: 0, right: 5 },
  { left: 0, right: 4 },
  { left: 1, right: 4 },
];

/** One state: both pointers, their sum, and why the next move happens. */
export function twoPointersSteps(values = TWO_POINTERS_ARRAY, target = TWO_POINTERS_TARGET) {
  return MOVES.map(({ left, right }) => {
    const sum = values[left] + values[right];
    const comparison = sum === target ? 'equal' : sum > target ? 'greater' : 'less';
    const explanation =
      comparison === 'equal'
        ? `${values[left]} + ${values[right]} = ${sum}. That is the target, so the pair is found.`
        : comparison === 'greater'
          ? `${values[left]} + ${values[right]} = ${sum}, larger than ${target}. Only the right pointer can shrink the sum, so move it left.`
          : `${values[left]} + ${values[right]} = ${sum}, smaller than ${target}. Only the left pointer can grow the sum, so move it right.`;
    return { left, right, sum, comparison, found: comparison === 'equal', explanation };
  });
}

export function twoPointersStateAt(index) {
  const steps = twoPointersSteps();
  return steps[clampStep(index, steps.length)];
}
