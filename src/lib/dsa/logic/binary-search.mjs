// Binary search walkthrough. The states are computed by running the real
// algorithm, so `mid`, the discarded half and the step count cannot disagree.

import { clampStep } from './stepper.mjs';

export const BINARY_SEARCH_ARRAY = [1, 3, 5, 7, 9, 11, 13, 15];
export const BINARY_SEARCH_TARGET = 13;

/**
 * Every iteration of `while left <= right`, recorded.
 * `discarded` lists the indices ruled out *before* this iteration, which is
 * what the diagram fades.
 */
export function binarySearchSteps(values = BINARY_SEARCH_ARRAY, target = BINARY_SEARCH_TARGET) {
  const steps = [];
  let left = 0;
  let right = values.length - 1;

  while (left <= right) {
    const mid = (left + right) >> 1;
    const value = values[mid];
    const comparison = value === target ? 'equal' : value < target ? 'less' : 'greater';
    const discarded = [];
    for (let i = 0; i < values.length; i += 1) {
      if (i < left || i > right) discarded.push(i);
    }
    steps.push({
      left,
      right,
      mid,
      value,
      comparison,
      found: comparison === 'equal',
      discarded,
      explanation:
        comparison === 'equal'
          ? `nums[${mid}] = ${value}, which is the target. Return ${mid}.`
          : comparison === 'less'
            ? `nums[${mid}] = ${value}, smaller than ${target}. Everything up to index ${mid} is too small, so search ${mid + 1}..${right}.`
            : `nums[${mid}] = ${value}, larger than ${target}. Everything from index ${mid} up is too large, so search ${left}..${mid - 1}.`,
    });

    if (comparison === 'equal') break;
    if (comparison === 'less') left = mid + 1;
    else right = mid - 1;
  }

  return steps;
}

export function binarySearchStateAt(index) {
  const steps = binarySearchSteps();
  return steps[clampStep(index, steps.length)];
}
