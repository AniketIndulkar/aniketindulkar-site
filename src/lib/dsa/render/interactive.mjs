// The eleven interactive demos, the clipboard utility, and the per-state view
// functions they share with the browser.
//
// Each figure is rendered at build time in its documented default state, so the
// page is complete and correct before any script runs. The browser script
// re-renders only the `data-dsa-slot` regions, calling the same `*View`
// functions exported here — there is one markup implementation, not two.

import {
  attrs,
  cells,
  code,
  esc,
  figure,
  join,
  pre,
  progressBar,
  readouts,
  segmented,
  slider,
  stepperControls,
  table,
} from './primitives.mjs';
import { reprList, sliceExpression, sliceIndices, sliceValues } from '../logic/slice.mjs';
import { bisectBoundaries } from '../logic/bisect.mjs';
import { BITWISE_OPERATIONS, bitwiseState } from '../logic/bitwise.mjs';
import { stepLabel } from '../logic/stepper.mjs';
import { TWO_POINTERS_ARRAY, TWO_POINTERS_TARGET, twoPointersSteps } from '../logic/two-pointers.mjs';
import {
  BINARY_SEARCH_ARRAY,
  BINARY_SEARCH_TARGET,
  binarySearchSteps,
} from '../logic/binary-search.mjs';
import { WINDOW_ARRAY, WINDOW_SIZE, maxStart, windowState } from '../logic/sliding-window.mjs';
import { TRAVERSAL_TREE, traversalState } from '../logic/traversal.mjs';
import { MONOTONIC_ARRAY, monotonicStackSteps } from '../logic/monotonic-stack.mjs';
import {
  PRACTICE_GROUPS,
  PRACTICE_TOTAL,
  practiceItemKey,
  practiceProblemUrl,
  practiceProgress,
} from '../logic/practice.mjs';
import { QUIZ_QUESTIONS, QUIZ_TOTAL, optionLetter } from '../logic/quiz.mjs';
import { SUBMISSION_ITEMS, SUBMISSION_TOTAL, submissionProgress } from '../logic/submission.mjs';

/* -- 1. SlicePlayground --------------------------------------------------- */

export const SLICE_ARRAY = [10, 20, 30, 40, 50, 60];
export const SLICE_DEFAULTS = { start: 1, stop: 5, step: 1 };

/** Render the cells, expression and output for one slice state. */
export function sliceView({ start, stop, step }, values = SLICE_ARRAY) {
  let indices = [];
  let error = null;
  try {
    indices = sliceIndices(values.length, start, stop, step);
  } catch (cause) {
    error = cause.message;
  }
  const selected = new Set(indices);
  const states = Object.fromEntries(
    values.map((_value, index) => [index, selected.has(index) ? 'selected' : 'faded']),
  );
  const output = error ? [] : sliceValues(values, start, stop, step);
  const expression = sliceExpression('nums', start, stop, step);

  return join([
    cells(values, { name: 'nums', states, negativeIndices: true }),
    readouts([
      { label: 'Expression', value: code(expression), id: 'slice-expression', live: true },
      {
        label: 'Indices visited',
        value: code(error ? '—' : `[${indices.join(', ')}]`),
        id: 'slice-indices',
      },
      {
        label: 'Result',
        value: code(error ? error : reprList(output)),
        id: 'slice-output',
        live: true,
      },
    ]),
    `<p class="dsa-status">${
      error
        ? esc(error)
        : indices.length === 0
          ? 'Empty result: the step direction never reaches the stop from the start.'
          : `${indices.length} of ${values.length} elements, read in ${step > 0 ? 'forward' : 'reverse'} order.`
    }</p>`,
  ]);
}

const SLICE_BOUND_OPTIONS = [
  '<option value="">omitted</option>',
  ...Array.from({ length: 13 }, (_, i) => i - 6).map((value) => `<option value="${value}">${value}</option>`),
].join('');

function sliceSelect(id, label, value) {
  const options = SLICE_BOUND_OPTIONS.replace(
    value === null ? 'value=""' : `value="${value}"`,
    value === null ? 'value="" selected' : `value="${value}" selected`,
  );
  return join([
    '<div class="dsa-control">',
    `<label class="dsa-control__label" for="${esc(id)}">${esc(label)}</label>`,
    `<select class="dsa-control__select" id="${esc(id)}" data-dsa-input="${esc(id)}">${options}</select>`,
    '</div>',
  ]);
}

export function SlicePlayground() {
  return figure({
    name: 'SlicePlayground',
    interactive: true,
    title: 'Slice playground',
    description:
      'An interactive slice of the list 10, 20, 30, 40, 50, 60. With start 1, stop 5 and step 1 the result is 20, 30, 40, 50. With start and stop omitted and step minus 1 the result is the list reversed: 60, 50, 40, 30, 20, 10.',
    body: join([
      '<div class="dsa-controls dsa-controls--row">',
      sliceSelect('slice-start', 'start', SLICE_DEFAULTS.start),
      sliceSelect('slice-stop', 'stop', SLICE_DEFAULTS.stop),
      join([
        '<div class="dsa-control">',
        '<label class="dsa-control__label" for="slice-step">step</label>',
        '<select class="dsa-control__select" id="slice-step" data-dsa-input="slice-step">',
        ...[-3, -2, -1, 1, 2, 3].map(
          (value) =>
            `<option value="${value}"${value === SLICE_DEFAULTS.step ? ' selected' : ''}>${value}</option>`,
        ),
        '</select></div>',
      ]),
      '<div class="dsa-control dsa-control--actions">',
      '<button type="button" class="dsa-button" data-dsa-action="slice-reverse">Try reversing the array</button>',
      '<button type="button" class="dsa-button dsa-button--quiet" data-dsa-action="slice-reset">Reset</button>',
      '</div>',
      '</div>',
      `<div data-dsa-slot="slice">${sliceView(SLICE_DEFAULTS)}</div>`,
      '<p class="dsa-figure__note">Each cell shows its positive index above and its negative index below. A step of zero is not offered because Python raises <code>ValueError</code> for it.</p>',
    ]),
    caption:
      'Omitting the stop with a negative step walks past index 0. Writing <code>stop=-1</code> instead normalises to the last index, which is why <code>nums[:-1:-1]</code> is empty.',
  });
}

/* -- 2. BisectBoundaryExplorer -------------------------------------------- */

export const BISECT_ARRAY = [1, 2, 2, 2, 4, 5];
export const BISECT_DEFAULT_TARGET = 2;

export function bisectView(target, values = BISECT_ARRAY) {
  const { left, right, count, equalIndices } = bisectBoundaries(values, target);
  const equal = new Set(equalIndices);
  const states = Object.fromEntries(
    values.map((_value, index) => [index, equal.has(index) ? 'selected' : 'faded']),
  );

  // One gap per boundary position, including the gap after the final element.
  const gaps = join([
    '<div class="dsa-gaps" aria-hidden="true">',
    ...Array.from({ length: values.length + 1 }, (_, gap) => {
      const marks = [];
      if (gap === left) marks.push('<span class="dsa-gap__mark" data-mark="left">left</span>');
      if (gap === right) marks.push('<span class="dsa-gap__mark" data-mark="right">right</span>');
      return `<span class="dsa-gap"${attrs({ 'data-coincident': left === right && gap === left })}>${marks.join('')}</span>`;
    }),
    '</div>',
  ]);

  return join([
    gaps,
    cells(values, { name: 'nums', states }),
    readouts([
      {
        label: 'bisect_left',
        value: code(String(left)),
        id: 'bisect-left',
        live: true,
      },
      { label: 'bisect_right', value: code(String(right)), id: 'bisect-right', live: true },
      {
        label: 'Equal to target',
        value: code(`${right} - ${left} = ${count}`),
        id: 'bisect-count',
        live: true,
      },
    ]),
    `<p class="dsa-status">${
      count === 0
        ? `No element equals ${target}. Both boundaries land in the same gap, which is where ${target} would be inserted.`
        : `${count} element${count === 1 ? '' : 's'} equal ${target}, occupying indices ${equalIndices.join(', ')}.`
    }</p>`,
  ]);
}

export function BisectBoundaryExplorer() {
  return figure({
    name: 'BisectBoundaryExplorer',
    interactive: true,
    title: 'Two boundaries, one sorted array',
    description:
      'An interactive view of bisect_left and bisect_right on the sorted array 1, 2, 2, 2, 4, 5. For target 2, bisect_left is 1, bisect_right is 4 and three elements equal the target. For target 3, both boundaries are 4 and the count is zero. For target 0 both are 0, and for target 6 both are 6, which is the insertion point after the final element.',
    body: join([
      '<div class="dsa-controls">',
      slider({ id: 'bisect-target', label: 'target', min: 0, max: 6, value: BISECT_DEFAULT_TARGET }),
      '</div>',
      `<div data-dsa-slot="bisect">${bisectView(BISECT_DEFAULT_TARGET)}</div>`,
      '<p class="dsa-figure__note">The markers sit in the <em>gaps</em> between cells, not on them, because an insertion index names a position between elements — including the gap after the last one.</p>',
    ]),
    caption:
      'bisect_right minus bisect_left counts how many copies of the target the array holds, in O(log n) and without a scan.',
  });
}

/* -- 3. BitwiseCalculator -------------------------------------------------- */

export const BITWISE_DEFAULTS = { a: 5, b: 3, operation: 'AND' };

export function bitwiseView({ a, b, operation }) {
  const state = bitwiseState(operation, a, b);

  const bitRow = (name, value, bits, highlight) =>
    join([
      '<div class="dsa-bits__row">',
      `<span class="dsa-bits__name">${esc(name)}</span>`,
      '<span class="dsa-bits__cells">',
      ...bits.map(
        (bit) =>
          `<span class="dsa-bits__bit" data-set="${bit === 1}">${bit}</span>`,
      ),
      '</span>',
      `<span class="dsa-bits__decimal${highlight ? ' is-result' : ''}">= ${value}</span>`,
      '</div>',
    ]);

  return join([
    '<div class="dsa-bits">',
    bitRow('A', state.a, state.bits.a, false),
    bitRow('B', state.b, state.bits.b, false),
    `<div class="dsa-bits__operator" aria-hidden="true">${esc(state.symbol)}</div>`,
    bitRow('Result', state.result, state.bits.result, true),
    '</div>',
    readouts([
      { label: 'Decimal', value: code(state.expression), id: 'bitwise-decimal', live: true },
      { label: 'Binary', value: code(state.binaryExpression), id: 'bitwise-binary', live: true },
    ]),
  ]);
}

export function BitwiseCalculator() {
  return figure({
    name: 'BitwiseCalculator',
    interactive: true,
    title: 'Bitwise calculator',
    description:
      'An interactive four-bit calculator over two values from 0 to 15. With A as 5 and B as 3, AND gives 1 or binary 0001, OR gives 7 or binary 0111, and XOR gives 6 or binary 0110.',
    body: join([
      '<div class="dsa-controls dsa-controls--row">',
      slider({ id: 'bitwise-a', label: 'A', min: 0, max: 15, value: BITWISE_DEFAULTS.a }),
      slider({ id: 'bitwise-b', label: 'B', min: 0, max: 15, value: BITWISE_DEFAULTS.b }),
      segmented({
        name: 'bitwise-operation',
        label: 'operation',
        value: BITWISE_DEFAULTS.operation,
        options: BITWISE_OPERATIONS.map((value) => ({ value, label: value })),
      }),
      '</div>',
      `<div data-dsa-slot="bitwise">${bitwiseView(BITWISE_DEFAULTS)}</div>`,
      '<p class="dsa-figure__note">Set bits are marked <code>1</code> and clear bits <code>0</code>, so the rows read correctly without colour. Both operands stay under 16, well inside the 32-bit range JavaScript bitwise operators use.</p>',
    ]),
    caption:
      'AND keeps bits set in both, OR keeps bits set in either, and XOR keeps bits set in exactly one — which is what makes XOR its own inverse.',
  });
}

/* -- 4. TwoPointersWalkthrough -------------------------------------------- */

export function twoPointersView(index) {
  const steps = twoPointersSteps();
  const state = steps[Math.min(steps.length - 1, Math.max(0, index))];
  const states = Object.fromEntries(
    TWO_POINTERS_ARRAY.map((_value, i) => [
      i,
      i === state.left || i === state.right ? 'current' : i > state.right ? 'faded' : 'default',
    ]),
  );

  return join([
    cells(TWO_POINTERS_ARRAY, {
      name: 'nums',
      states,
      pointers: { L: state.left, R: state.right },
    }),
    readouts([
      {
        label: 'Pointers',
        value: code(`left=${state.left}, right=${state.right}`),
        id: 'two-pointers-pointers',
        live: true,
      },
      {
        label: 'Sum',
        value: code(
          `${TWO_POINTERS_ARRAY[state.left]} + ${TWO_POINTERS_ARRAY[state.right]} = ${state.sum}`,
        ),
        id: 'two-pointers-sum',
        live: true,
      },
      {
        label: 'Versus target',
        value: code(
          state.comparison === 'equal'
            ? `= ${TWO_POINTERS_TARGET}`
            : state.comparison === 'greater'
              ? `> ${TWO_POINTERS_TARGET}`
              : `< ${TWO_POINTERS_TARGET}`,
        ),
        id: 'two-pointers-compare',
      },
    ]),
    `<p class="dsa-status" aria-live="polite">${esc(state.explanation)}</p>`,
  ]);
}

export function TwoPointersWalkthrough() {
  const total = twoPointersSteps().length;
  return figure({
    name: 'TwoPointersWalkthrough',
    interactive: true,
    title: `Two pointers on a sorted array, target ${TWO_POINTERS_TARGET}`,
    description:
      'A three-step walkthrough over the sorted array 1, 2, 4, 7, 10, 12 looking for a pair summing to 12. Step one has left at index 0 and right at index 5, summing to 13, which is too large, so the right pointer moves left. Step two has left at 0 and right at 4, summing to 11, which is too small, so the left pointer moves right. Step three has left at 1 and right at 4, summing to 12, which is the target.',
    body: join([
      stepperControls({ total, index: 0, label: stepLabel(0, total) }),
      `<div data-dsa-slot="two-pointers">${twoPointersView(0)}</div>`,
      '<p class="dsa-figure__note">The array never changes and the pointers only ever move inwards, so the whole scan is one pass: O(n) time, O(1) extra space.</p>',
    ]),
    caption:
      'Sorting is what makes the move decidable. Without order, a sum that is too large says nothing about which pointer to move.',
  });
}

/* -- 5. SlidingWindowExplorer --------------------------------------------- */

export function windowView(start) {
  const state = windowState(start);
  const inWindow = new Set(state.indices);
  const states = Object.fromEntries(
    WINDOW_ARRAY.map((_value, index) => [index, inWindow.has(index) ? 'selected' : 'faded']),
  );

  return join([
    cells(WINDOW_ARRAY, { name: 'nums', states }),
    readouts([
      { label: 'Start index', value: code(String(state.start)), id: 'window-start', live: true },
      {
        label: 'Window sum',
        value: code(`${state.window.join(' + ')} = ${state.sum}`),
        id: 'window-sum',
        live: true,
      },
      { label: 'Best so far', value: code(String(state.best)), id: 'window-best', live: true },
    ]),
    `<p class="dsa-status" aria-live="polite">${esc(state.explanation)}</p>`,
  ]);
}

export function SlidingWindowExplorer() {
  return figure({
    name: 'SlidingWindowExplorer',
    interactive: true,
    title: `Fixed window of ${WINDOW_SIZE} over [${WINDOW_ARRAY.join(', ')}]`,
    description:
      'An interactive window of width 3 over the array 2, 1, 5, 1, 3, 2. The four window sums are 8, 7, 9 and 6, and the running best is 8, 8, 9 and 9. At start 2 the sum is 9 and the best is 9. At start 3 the sum is 6 and the best is still 9.',
    body: join([
      '<div class="dsa-controls">',
      slider({ id: 'window-start', label: 'window start', min: 0, max: maxStart(), value: 0 }),
      '</div>',
      `<div data-dsa-slot="window">${windowView(0)}</div>`,
      '<p class="dsa-figure__note">"Best so far" is what the algorithm knew at that position, so sliding back recomputes it for the shorter prefix rather than keeping the maximum of the whole array.</p>',
    ]),
    caption:
      'Each slide is one subtraction and one addition. Re-summing the window instead would turn an O(n) scan into O(n·k).',
  });
}

/* -- 6. BinarySearchWalkthrough ------------------------------------------- */

export function binarySearchView(index) {
  const steps = binarySearchSteps();
  const state = steps[Math.min(steps.length - 1, Math.max(0, index))];
  const discarded = new Set(state.discarded);
  const states = Object.fromEntries(
    BINARY_SEARCH_ARRAY.map((_value, i) => [
      i,
      discarded.has(i) ? 'faded' : i === state.mid ? 'current' : 'selected',
    ]),
  );

  return join([
    cells(BINARY_SEARCH_ARRAY, {
      name: 'nums',
      states,
      pointers: { L: state.left, M: state.mid, R: state.right },
    }),
    readouts([
      {
        label: 'Search range',
        value: code(`left=${state.left}, right=${state.right}`),
        id: 'binary-range',
        live: true,
      },
      {
        label: 'Midpoint',
        value: code(`mid=${state.mid}, nums[${state.mid}]=${state.value}`),
        id: 'binary-mid',
        live: true,
      },
      {
        label: 'Ruled out',
        value: code(state.discarded.length === 0 ? 'nothing yet' : `${state.discarded.length} cells`),
        id: 'binary-discarded',
      },
    ]),
    `<p class="dsa-status" aria-live="polite">${esc(state.explanation)}</p>`,
  ]);
}

export function BinarySearchWalkthrough() {
  const total = binarySearchSteps().length;
  return figure({
    name: 'BinarySearchWalkthrough',
    interactive: true,
    title: `Binary search for ${BINARY_SEARCH_TARGET}`,
    description:
      'A three-step walkthrough over the sorted array 1, 3, 5, 7, 9, 11, 13, 15 searching for 13. Step one searches indices 0 to 7 with midpoint 3, where the value 7 is too small. Step two searches 4 to 7 with midpoint 5, where 11 is too small. Step three searches 6 to 7 with midpoint 6, where the value is 13 and the search ends.',
    body: join([
      stepperControls({ total, index: 0, label: stepLabel(0, total) }),
      `<div data-dsa-slot="binary-search">${binarySearchView(0)}</div>`,
      '<p class="dsa-figure__note">Faded cells have been ruled out and are never read again. <code>L</code>, <code>M</code> and <code>R</code> mark the bounds and the midpoint separately.</p>',
    ]),
    caption:
      'Eight elements, three comparisons. Each step discards half the remaining range, which is the log₂ n in the complexity.',
  });
}

/* -- 7. TraversalExplorer -------------------------------------------------- */

export const TRAVERSAL_DEFAULTS = { mode: 'BFS', step: 3 };

export function traversalView({ mode, step }) {
  const state = traversalState(mode, step);
  const positions = {
    1: [196, 30],
    2: [104, 102],
    3: [288, 102],
    4: [52, 174],
    5: [156, 174],
    6: [236, 174],
    7: [340, 174],
  };
  const edges = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [3, 7],
  ];
  const visited = new Set(state.visited);

  const body = join([
    ...edges.map(([from, to]) => {
      const [x1, y1] = positions[from];
      const [x2, y2] = positions[to];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="dsa-svg__edge${
        visited.has(from) && visited.has(to) ? ' is-accent' : ' is-muted'
      }"></line>`;
    }),
    ...Object.entries(positions).map(([node, [x, y]]) => {
      const value = Number(node);
      const nodeState =
        value === state.current ? 'current' : visited.has(value) ? 'selected' : 'default';
      const order = state.visited.indexOf(value);
      return join([
        `<g class="dsa-svg__node" data-state="${nodeState}">`,
        `<circle cx="${x}" cy="${y}" r="19"></circle>`,
        `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${value}</text>`,
        order >= 0
          ? `<text x="${x}" y="${y + 32}" text-anchor="middle" class="dsa-svg__sub">#${order + 1}</text>`
          : '',
        '</g>',
      ]);
    }),
  ]);

  return join([
    `<svg class="dsa-svg" viewBox="0 0 392 206" width="392" height="206" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${body}</svg>`,
    '<div class="dsa-chips" aria-hidden="true">',
    ...state.order.map((node, i) => {
      const seen = i < state.step;
      return `<span class="dsa-chip" data-state="${
        i === state.step - 1 ? 'current' : seen ? 'selected' : 'default'
      }">${node}</span>`;
    }),
    '</div>',
    readouts([
      { label: 'Mode', value: code(state.mode), id: 'traversal-mode' },
      {
        label: 'Visited',
        value: code(`[${state.visited.join(', ')}]`),
        id: 'traversal-visited',
        live: true,
      },
      { label: 'Current node', value: code(String(state.current)), id: 'traversal-current', live: true },
    ]),
    `<p class="dsa-status" aria-live="polite">${esc(state.explanation)}</p>`,
  ]);
}

export function TraversalExplorer() {
  const total = Object.keys(TRAVERSAL_TREE.values).length;
  return figure({
    name: 'TraversalExplorer',
    interactive: true,
    title: 'Breadth-first and depth-first over the same tree',
    description:
      'An interactive traversal of a complete binary tree with root 1, children 2 and 3, and grandchildren 4, 5, 6 and 7. Breadth-first visits 1, 2, 3, 4, 5, 6, 7. Depth-first preorder visits 1, 2, 4, 5, 3, 6, 7. At step 4, breadth-first has visited 1, 2, 3, 4 and depth-first has visited 1, 2, 4, 5.',
    body: join([
      '<div class="dsa-controls dsa-controls--row">',
      segmented({
        name: 'traversal-mode',
        label: 'traversal',
        value: TRAVERSAL_DEFAULTS.mode,
        options: [
          { value: 'BFS', label: 'BFS — queue' },
          { value: 'DFS', label: 'DFS — stack' },
        ],
      }),
      slider({
        id: 'traversal-step',
        label: 'nodes visited',
        min: 1,
        max: total,
        value: TRAVERSAL_DEFAULTS.step,
      }),
      '</div>',
      `<div data-dsa-slot="traversal">${traversalView(TRAVERSAL_DEFAULTS)}</div>`,
      '<p class="dsa-figure__note">The visited node carries its order number. Changing mode resets the step to 1, because the two orders are not comparable position by position.</p>',
    ]),
    caption:
      'Only the container differs: a queue serves the oldest node and sweeps by level, a stack serves the newest and dives to a leaf.',
  });
}

/* -- 8. MonotonicStackWalkthrough ----------------------------------------- */

export function monotonicView(index) {
  const steps = monotonicStackSteps();
  const state = steps[Math.min(steps.length - 1, Math.max(0, index))];
  const pending = new Set(state.pending);

  const arrayStates = Object.fromEntries(
    MONOTONIC_ARRAY.map((_value, i) => [
      i,
      i === state.processed - 1 ? 'current' : i < state.processed ? 'selected' : 'faded',
    ]),
  );

  const resultCells = join([
    '<div class="dsa-cells dsa-cells--compact" role="group" aria-label="Answer array">',
    ...state.result.map((value, i) => {
      const isPending = value === -1 && pending.has(i);
      const unresolved = value === -1 && i >= state.processed;
      return join([
        `<div class="dsa-cell" data-state="${
          value !== -1 ? 'selected' : isPending ? 'current' : 'faded'
        }">`,
        '<span class="dsa-cell__pointer"></span>',
        `<span class="dsa-cell__value">${value}</span>`,
        `<span class="dsa-cell__index">${
          value !== -1 ? 'final' : isPending ? 'pending' : unresolved ? '—' : 'final'
        }</span>`,
        '</div>',
      ]);
    }),
    '</div>',
  ]);

  // Top of stack first, which is the order the algorithm inspects.
  const stackTopFirst = [...state.stack].reverse();

  return join([
    '<p class="dsa-figure__lead">Input, with processed elements highlighted:</p>',
    cells(MONOTONIC_ARRAY, { name: 'nums', states: arrayStates }),
    '<div class="dsa-split dsa-split--stack">',
    '<section class="dsa-panel"><h4 class="dsa-panel__title">Stack — top first</h4>',
    stackTopFirst.length === 0
      ? '<p class="dsa-panel__note">Empty.</p>'
      : join([
          '<div class="dsa-stack-figure__cells">',
          ...stackTopFirst.map(
            (stackIndex, position) =>
              `<div class="dsa-cell" data-state="${position === 0 ? 'current' : 'default'}"><span class="dsa-cell__value">${
                MONOTONIC_ARRAY[stackIndex]
              }</span><span class="dsa-cell__index">i=${stackIndex}</span></div>`,
          ),
          '</div>',
        ]),
    '<p class="dsa-panel__note">The stack holds indices; the values above are for reading.</p>',
    '</section>',
    `<section class="dsa-panel"><h4 class="dsa-panel__title">Answers</h4>${resultCells}<p class="dsa-panel__note">A <strong>pending</strong> -1 belongs to an index still on the stack. A <strong>final</strong> -1 means no greater element exists to its right.</p></section>`,
    '</div>',
    readouts([
      {
        label: 'Processed',
        value: code(`${state.processed} of ${MONOTONIC_ARRAY.length}`),
        id: 'monotonic-processed',
        live: true,
      },
      {
        label: 'Stack (bottom → top)',
        value: code(`[${state.stackValues.join(', ')}]`),
        id: 'monotonic-stack',
        live: true,
      },
      {
        label: 'Result',
        value: code(`[${state.result.join(', ')}]`),
        id: 'monotonic-result',
        live: true,
      },
    ]),
    `<p class="dsa-status" aria-live="polite">${esc(state.note)}</p>`,
  ]);
}

export function MonotonicStackWalkthrough() {
  const total = monotonicStackSteps().length;
  return figure({
    name: 'MonotonicStackWalkthrough',
    interactive: true,
    title: `Next greater element for [${MONOTONIC_ARRAY.join(', ')}]`,
    description:
      'A six-state walkthrough of a monotonic stack over 2, 1, 5, 3, 4. The stack starts empty with every answer minus one. Pushing 2 and then 1 leaves the stack as 2, 1 from the bottom. Processing 5 resolves both, giving answers 5 and 5, and the stack becomes 5. Pushing 3 gives the stack 5, 3. Processing 4 resolves 3, giving the final answers 5, 5, minus one, 4, minus one.',
    body: join([
      stepperControls({ total, index: 0, label: stepLabel(0, total) }),
      `<div data-dsa-slot="monotonic">${monotonicView(0)}</div>`,
      '<p class="dsa-figure__note">Each index is pushed once and popped at most once, so the whole walkthrough is O(n) despite the inner <code>while</code>.</p>',
    ]),
    caption:
      'The stack stays decreasing from bottom to top. A new, larger value is the answer for every smaller index it pops.',
  });
}

/* -- 9. PracticeChecklist -------------------------------------------------- */

export function practiceSummaryView(completed) {
  const progress = practiceProgress(completed);
  return join([
    readouts([
      {
        label: 'Completed',
        value: `<strong>${progress.completed}</strong> / ${progress.total}`,
        id: 'practice-count',
        live: true,
      },
      { label: 'Progress', value: progress.percentLabel, id: 'practice-percent', live: true },
    ]),
    progressBar({
      id: 'practice',
      value: progress.completed,
      max: progress.total,
      label: `Practice progress: ${progress.completed} of ${progress.total} complete`,
    }),
  ]);
}

export function PracticeChecklist() {
  const progress = practiceProgress([]);
  const groupsById = Object.fromEntries(progress.groups.map((group) => [group.id, group]));

  return figure({
    name: 'PracticeChecklist',
    id: 'practice-checklist',
    interactive: true,
    title: `${PRACTICE_TOTAL} problems, eight groups`,
    description: `A checklist of ${PRACTICE_TOTAL} practice problems in eight groups of five, each with its problem number, title and difficulty, and a link to the problem on LeetCode.`,
    body: join([
      `<div data-dsa-slot="practice-summary">${practiceSummaryView([])}</div>`,
      '<div class="dsa-controls">',
      '<button type="button" class="dsa-button" data-dsa-action="practice-copy">Copy practice progress</button>',
      '<button type="button" class="dsa-button dsa-button--quiet" data-dsa-action="practice-reset">Reset progress</button>',
      '<p class="dsa-status" data-dsa-readout="practice-status" aria-live="polite"></p>',
      '</div>',
      '<div class="dsa-checklist-groups">',
      ...PRACTICE_GROUPS.map((group) =>
        join([
          `<section class="dsa-checklist" data-group="${esc(group.id)}">`,
          '<header class="dsa-checklist__header">',
          `<h4 class="dsa-checklist__title">${esc(group.title)}</h4>`,
          `<p class="dsa-checklist__count" data-dsa-readout="practice-group-${esc(group.id)}" aria-live="polite">${groupsById[group.id].completed}/${group.problems.length}</p>`,
          '</header>',
          '<ul class="dsa-checklist__items">',
          ...group.problems.map((problem) => {
            const key = practiceItemKey(group.id, problem.id);
            const id = `practice-${esc(group.id)}-${esc(problem.id)}`;
            return join([
              '<li class="dsa-checklist__item">',
              `<input type="checkbox" id="${id}" data-dsa-practice="${esc(key)}">`,
              `<label for="${id}"><span class="dsa-checklist__number">${esc(problem.id)}</span><span class="dsa-checklist__name">${esc(problem.title)}</span></label>`,
              `<span class="dsa-tag" data-difficulty="${esc(problem.difficulty.toLowerCase())}">${esc(problem.difficulty)}</span>`,
              `<a class="dsa-checklist__link" href="${esc(practiceProblemUrl(problem.id))}" target="_blank" rel="noreferrer noopener">Open on LeetCode<span class="visually-hidden"> — ${esc(problem.title)}</span></a>`,
              '</li>',
            ]);
          }),
          '</ul>',
          '</section>',
        ]),
      ),
      '</div>',
      '<p class="dsa-figure__note">Progress is kept in this browser only, under the key <code>python-dsa-practice-v1</code>. Nothing is sent anywhere, and clearing site data clears it.</p>',
    ]),
    caption:
      'Links open LeetCode’s problem set filtered by problem number, so every link resolves even where a problem slug has changed.',
  });
}

/* -- 10. SyntaxQuiz -------------------------------------------------------- */

export function quizSummaryView({ answered, submitted, score }) {
  return readouts([
    {
      label: submitted ? 'Score' : 'Answered',
      value: submitted
        ? `<strong>${score}</strong> / ${QUIZ_TOTAL}`
        : `<strong>${answered}</strong> / ${QUIZ_TOTAL}`,
      id: 'quiz-summary',
      live: true,
    },
  ]);
}

export function SyntaxQuiz() {
  return figure({
    name: 'SyntaxQuiz',
    id: 'syntax-quiz',
    interactive: true,
    title: `${QUIZ_TOTAL} questions on Python behaviour`,
    description: `A ${QUIZ_TOTAL}-question multiple-choice quiz. Each question shows a Python snippet and three options. Answers are checked only after all ten are selected, and the answer key is also published below the quiz.`,
    body: join([
      `<div data-dsa-slot="quiz-summary">${quizSummaryView({ answered: 0, submitted: false, score: 0 })}</div>`,
      '<form class="dsa-quiz" data-dsa-quiz novalidate>',
      '<ol class="dsa-quiz__list">',
      ...QUIZ_QUESTIONS.map((question, index) =>
        join([
          `<li class="dsa-quiz__item" data-question="${esc(question.id)}">`,
          `<fieldset class="dsa-quiz__fieldset">`,
          `<legend class="dsa-quiz__legend"><span class="dsa-quiz__number">${index + 1}</span> ${esc(question.title)}</legend>`,
          pre(question.code),
          '<div class="dsa-quiz__options">',
          ...question.options.map((option, optionIndex) => {
            const id = `quiz-${question.id}-${optionIndex}`;
            return join([
              `<input type="radio" id="${esc(id)}" name="quiz-${esc(question.id)}" value="${optionIndex}" data-dsa-quiz-option>`,
              `<label for="${esc(id)}"><span class="dsa-quiz__letter">${optionLetter(optionIndex)}</span><code>${esc(option)}</code></label>`,
            ]);
          }),
          '</div>',
          `<p class="dsa-quiz__feedback" data-dsa-feedback="${esc(question.id)}" aria-live="polite" hidden></p>`,
          '</fieldset>',
          '</li>',
        ]),
      ),
      '</ol>',
      '<div class="dsa-controls">',
      '<button type="submit" class="dsa-button" data-dsa-action="quiz-submit" disabled>Check answers</button>',
      '<button type="button" class="dsa-button dsa-button--quiet" data-dsa-action="quiz-reset">Try again</button>',
      '<p class="dsa-status" data-dsa-readout="quiz-status" aria-live="polite">Answer all ten questions to check your score.</p>',
      '</div>',
      '</form>',
      '<details class="dsa-details"><summary>Answer key</summary>',
      table(
        ['Question', 'Answer', 'Explanation'],
        QUIZ_QUESTIONS.map((question, index) => [
          `${index + 1}. ${esc(question.title)}`,
          `${optionLetter(question.correct)} — <code>${esc(question.options[question.correct])}</code>`,
          question.explanation.replaceAll('`', ''),
        ]),
      ),
      '</details>',
      '<p class="dsa-figure__note">Nothing is submitted anywhere; the quiz is marked in this browser and keeps no record between visits.</p>',
    ]),
    caption:
      'Predict each output before selecting. The answer key stays available for reading without taking the quiz.',
  });
}

/* -- 11. SubmissionChecklist ---------------------------------------------- */

export function submissionSummaryView(checked) {
  const progress = submissionProgress(checked);
  return readouts([
    {
      label: 'Checked',
      value: `<strong>${progress.completed}</strong> / ${progress.total}`,
      id: 'submission-count',
      live: true,
    },
  ]);
}

export function SubmissionChecklist() {
  return figure({
    name: 'SubmissionChecklist',
    id: 'submission-checklist',
    interactive: true,
    title: `The ${SUBMISSION_TOTAL}-item pre-submission pass`,
    description: `A checklist of ${SUBMISSION_TOTAL} checks to run before submitting a solution, covering empty and single-element inputs, duplicates and negatives, loop boundaries, input mutation, data structure choice, expensive operations inside loops, recursion depth, return type and complexity.`,
    body: join([
      `<div data-dsa-slot="submission-summary">${submissionSummaryView([])}</div>`,
      '<ul class="dsa-checklist__items dsa-checklist__items--plain">',
      ...SUBMISSION_ITEMS.map((item, index) => {
        const id = `submission-${index}`;
        return join([
          '<li class="dsa-checklist__item">',
          `<input type="checkbox" id="${id}" data-dsa-submission="${index}">`,
          `<label for="${id}">${esc(item)}</label>`,
          '</li>',
        ]);
      }),
      '</ul>',
      '<div class="dsa-controls">',
      '<button type="button" class="dsa-button dsa-button--quiet" data-dsa-action="submission-reset">Reset checklist</button>',
      '<p class="dsa-status" data-dsa-readout="submission-status" aria-live="polite"></p>',
      '</div>',
      '<p class="dsa-figure__note">Deliberately session-only: the list is worth nothing if it still carries ticks from the previous problem.</p>',
    ]),
    caption:
      'Thirty seconds of this catches more interview mistakes than another minute of re-reading the algorithm.',
  });
}
