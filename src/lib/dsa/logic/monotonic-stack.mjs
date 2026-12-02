// Next greater element to the right, via a decreasing monotonic stack.
//
// The stack stores *indices* — values are only what the diagram prints. Each
// recorded state is the stack and answer array after processing `k` elements,
// so state 0 is the empty start and the last state is the final answer.

export const MONOTONIC_ARRAY = [2, 1, 5, 3, 4];

/**
 * One entry per prefix length 0..n.
 * `pending` marks answers that are still -1 only because their index has not
 * been resolved yet, which is a different thing from a final "no greater
 * element exists".
 */
export function monotonicStackSteps(values = MONOTONIC_ARRAY) {
  const result = new Array(values.length).fill(-1);
  const stack = [];
  const states = [];

  const snapshot = (processed, resolved, note) => ({
    processed,
    stack: [...stack],
    stackValues: stack.map((i) => values[i]),
    result: [...result],
    pending: [...stack],
    resolved,
    note,
  });

  states.push(snapshot(0, [], 'The stack starts empty and every answer is -1.'));

  for (let i = 0; i < values.length; i += 1) {
    const resolved = [];
    while (stack.length > 0 && values[stack[stack.length - 1]] < values[i]) {
      const index = stack.pop();
      result[index] = values[i];
      resolved.push(index);
    }
    stack.push(i);

    const note =
      resolved.length === 0
        ? `${values[i]} is not greater than the stack top, so push index ${i} and wait.`
        : `${values[i]} is greater than ${resolved.map((index) => values[index]).join(' and ')}, so it answers ${resolved
            .map((index) => `index ${index}`)
            .join(' and ')}, then index ${i} is pushed.`;

    states.push(snapshot(i + 1, resolved, note));
  }

  const last = states[states.length - 1];
  last.note += ` The indices left on the stack (${last.stack.join(', ')}) have no greater element to their right, so their -1 is final.`;

  return states;
}

export function nextGreaterElements(values = MONOTONIC_ARRAY) {
  const steps = monotonicStackSteps(values);
  return steps[steps.length - 1].result;
}
