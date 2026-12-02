// Static illustrations for Parts 4 and 5: how the algorithm templates move.

import { cells, esc, figure, join, table } from './primitives.mjs';
import { arrowDefs, label, line, nodeCircle, nodeRect, svg } from './svg.mjs';

export function PrefixSumDiagram() {
  const values = [3, 1, 4, 2, 5];
  const prefix = [0, 3, 4, 8, 10, 15];

  const originalStates = { 1: 'selected', 2: 'selected', 3: 'selected' };
  const prefixStates = { 1: 'current', 4: 'current' };

  return figure({
    name: 'PrefixSumDiagram',
    title: 'One subtraction answers any range sum',
    description:
      'The array is 3, 1, 4, 2, 5. Its prefix array is 0, 3, 4, 8, 10, 15, where prefix[i] is the sum of the first i values. The inclusive range from index 1 to index 3 holds 1, 4 and 2, which sum to 7. The same answer comes from prefix[4] minus prefix[1], which is 10 minus 3, also 7.',
    body: join([
      '<p class="dsa-figure__lead">Original array, with the inclusive range <code>[1, 3]</code> highlighted:</p>',
      cells(values, { name: 'nums', states: originalStates }),
      '<p class="dsa-figure__lead">Prefix array, one slot longer, with the two endpoints marked:</p>',
      cells(prefix, { name: 'prefix', states: prefixStates }),
      table(
        ['Method', 'Work', 'Result'],
        [
          ['Add the range', '<code>1 + 4 + 2</code>', '<code>7</code>'],
          [
            'Subtract two prefixes',
            '<code>prefix[4] - prefix[1]</code>',
            '<code>10 - 3 = 7</code>',
          ],
        ],
      ),
      '<p class="dsa-figure__note">The prefix array is offset by one: <code>prefix[0] = 0</code> so that a range starting at index 0 needs no special case. An inclusive range <code>[l, r]</code> is <code>prefix[r+1] - prefix[l]</code>.</p>',
    ]),
    caption:
      'Building the prefix array costs one pass. After that every range sum is constant time, however many queries arrive.',
  });
}

export function MonotonicFeasibilityDiagram() {
  const candidates = [1, 2, 3, 4, 5, 6, 7, 8];
  return figure({
    name: 'MonotonicFeasibilityDiagram',
    title: 'Binary search needs a monotonic predicate, not a sorted array',
    description:
      'Candidate values 1 to 8. The predicate is false for 1, 2, 3 and 4, and true for 5, 6, 7 and 8. The first feasible value is 5.',
    body: join([
      '<div class="dsa-feasibility">',
      ...candidates.map((value) => {
        const feasible = value >= 5;
        const first = value === 5;
        return join([
          `<div class="dsa-feasibility__cell" data-state="${first ? 'current' : feasible ? 'selected' : 'default'}">`,
          `<span class="dsa-feasibility__value">${value}</span>`,
          `<span class="dsa-feasibility__flag">${feasible ? '✓ true' : '✗ false'}</span>`,
          first ? '<span class="dsa-feasibility__mark">first feasible</span>' : '',
          '</div>',
        ]);
      }),
      '</div>',
      '<p class="dsa-figure__note">Once <code>feasible(x)</code> stays true for every larger <code>x</code>, the answer space is searchable even though the values themselves were never sorted into anything.</p>',
    ]),
    caption:
      'Each cell is labelled true or false in words as well as marked, so the pattern reads without relying on colour.',
  });
}

export function RecursionStackDiagram() {
  const calls = [
    { label: 'factorial(4)', pending: '4 * factorial(3)', returns: '4 * 6 = 24' },
    { label: 'factorial(3)', pending: '3 * factorial(2)', returns: '3 * 2 = 6' },
    { label: 'factorial(2)', pending: '2 * factorial(1)', returns: '2 * 1 = 2' },
    { label: 'factorial(1)', pending: 'base case', returns: '1' },
  ];

  return figure({
    name: 'RecursionStackDiagram',
    title: 'The call stack descends, then unwinds',
    description:
      'Calls descend from factorial of 4 to factorial of 3, factorial of 2 and factorial of 1. factorial of 1 is the base case and returns 1. Unwinding, factorial of 2 returns 2 times 1 which is 2, factorial of 3 returns 3 times 2 which is 6, and factorial of 4 returns 4 times 6 which is 24.',
    body: join([
      '<div class="dsa-callstack">',
      '<div class="dsa-callstack__head"><span>Descending — call</span><span>Unwinding — return</span></div>',
      ...calls.map((call, index) =>
        join([
          `<div class="dsa-callstack__row" style="--depth:${index}">`,
          `<div class="dsa-callstack__frame" data-state="${index === calls.length - 1 ? 'current' : 'default'}">`,
          `<span class="dsa-callstack__name">${esc(call.label)}</span>`,
          `<span class="dsa-callstack__pending">waiting on ${esc(call.pending)}</span>`,
          '</div>',
          `<div class="dsa-callstack__return">${esc(call.returns)}</div>`,
          '</div>',
        ]),
      ),
      '</div>',
      '<p class="dsa-figure__note"><code>4 * factorial(3)</code> is a <em>pending expression</em>, not a value. Nothing multiplies until the base case returns and the stack unwinds upwards.</p>',
    ]),
    caption:
      'Four frames are alive at the deepest point. That depth, not the number of calls, is what a recursion limit measures.',
  });
}

export function BacktrackingDecisionTree() {
  const nodes = [
    { id: 'root', x: 230, y: 30, text: '[ ]' },
    { id: 'i1', x: 120, y: 112, text: '[1]' },
    { id: 's1', x: 340, y: 112, text: '[ ]' },
    { id: 'i1i2', x: 62, y: 196, text: '[1,2]', state: 'terminal' },
    { id: 'i1s2', x: 178, y: 196, text: '[1]', state: 'terminal' },
    { id: 's1i2', x: 292, y: 196, text: '[2]', state: 'terminal' },
    { id: 's1s2', x: 398, y: 196, text: '[ ]', state: 'terminal' },
  ];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const edges = [
    ['root', 'i1', 'take 1'],
    ['root', 's1', 'skip 1'],
    ['i1', 'i1i2', 'take 2'],
    ['i1', 'i1s2', 'skip 2'],
    ['s1', 's1i2', 'take 2'],
    ['s1', 's1s2', 'skip 2'],
  ];

  const tree = svg({
    width: 460,
    height: 232,
    body: join([
      ...edges.map(([from, to]) => line(byId[from].x, byId[from].y, byId[to].x, byId[to].y)),
      ...edges.map(([from, to, text]) =>
        label((byId[from].x + byId[to].x) / 2, (byId[from].y + byId[to].y) / 2 - 4, text, {
          muted: true,
          size: 10,
        }),
      ),
      ...nodes.map((node) =>
        nodeRect(node.x - 34, node.y - 16, 68, 32, node.text, {
          state: node.state ?? (node.id === 'root' ? 'selected' : 'default'),
        }),
      ),
    ]),
  });

  return figure({
    name: 'BacktrackingDecisionTree',
    title: 'Every subset is one path through a take-or-skip tree',
    description:
      'The root is the empty list. At level one, taking 1 gives [1] and skipping 1 gives the empty list. At level two, each branch takes or skips 2, producing the four complete subsets [1,2], [1], [2] and the empty list.',
    body: join([
      tree,
      '<p class="dsa-figure__note">Backtracking is the return journey. After exploring <code>take 2</code>, the algorithm removes 2 from the current path so the <code>skip 2</code> branch starts from exactly the state it had before — hence <code>path.pop()</code> after every recursive call.</p>',
    ]),
    caption:
      'Four leaves for two items, 2^n in general. The tree is the search space; pruning is what makes it affordable.',
  });
}

export function DynamicProgrammingDiagram() {
  const values = [1, 1, 2, 3, 5, 8, 13];
  return figure({
    name: 'DynamicProgrammingDiagram',
    title: 'Each state is built from the two before it',
    description:
      'A table of states 0 to 6 holding 1, 1, 2, 3, 5, 8 and 13. State 0 and state 1 are both 1. The state before the current one is 5 and the current one is 8, so the next state is 5 plus 8, which is 13.',
    body: join([
      cells(values, { name: 'dp', states: { 4: 'selected', 5: 'current', 6: 'selected' } }),
      table(
        ['Role', 'State', 'Value'],
        [
          ['Previous', '<code>dp[4]</code>', '<code>5</code>'],
          ['Current', '<code>dp[5]</code>', '<code>8</code>'],
          ['Next', '<code>dp[6] = dp[4] + dp[5]</code>', '<code>5 + 8 = 13</code>'],
        ],
      ),
      '<p class="dsa-figure__note">Only two states are ever needed at once, so the whole table collapses to two variables: <code>prev, curr = curr, prev + curr</code>. Both <code>dp[0]</code> and <code>dp[1]</code> are 1, which is the base case the recurrence cannot produce.</p>',
    ]),
    caption:
      'Climbing stairs, Fibonacci and the simplest linear recurrences all share this shape: a fixed window of earlier answers.',
  });
}

export function UnionFindDiagram() {
  const before = svg({
    width: 330,
    height: 172,
    body: join([
      label(80, 22, 'group A', { muted: true, size: 11 }),
      label(250, 22, 'group B', { muted: true, size: 11 }),
      line(80, 56, 44, 118),
      line(80, 56, 116, 118),
      line(250, 56, 250, 118),
      nodeCircle(80, 56, '0', { state: 'selected' }),
      nodeCircle(44, 118, '1'),
      nodeCircle(116, 118, '2', { state: 'current' }),
      nodeCircle(250, 56, '3', { state: 'selected' }),
      nodeCircle(250, 118, '4', { state: 'current' }),
    ]),
  });

  const after = svg({
    width: 330,
    height: 172,
    body: join([
      label(140, 22, 'union(2, 4) — one group', { muted: true, size: 11 }),
      line(140, 56, 60, 118),
      line(140, 56, 140, 118),
      line(140, 56, 236, 118),
      line(236, 118, 286, 118),
      nodeCircle(140, 56, '0', { state: 'selected' }),
      nodeCircle(60, 118, '1'),
      nodeCircle(140, 118, '2', { state: 'current' }),
      nodeCircle(236, 118, '3'),
      nodeCircle(286, 118, '4', { state: 'current' }),
    ]),
  });

  return figure({
    name: 'UnionFindDiagram',
    title: 'union(2, 4) merges two groups by attaching one root to the other',
    description:
      'Before: group A has root 0 with children 1 and 2; group B has root 3 with child 4. After union of 2 and 4, find returns root 0 for 2 and root 3 for 4, and because group A is larger, root 3 is attached under root 0. All five elements now share root 0.',
    body: join([
      '<div class="dsa-split dsa-split--stack">',
      `<div class="dsa-panel"><h4 class="dsa-panel__title">Before</h4>${before}</div>`,
      `<div class="dsa-panel"><h4 class="dsa-panel__title">After</h4>${after}</div>`,
      '</div>',
      '<p class="dsa-figure__note">Union does not add an edge between 2 and 4. It finds their roots — 0 and 3 — and attaches the smaller tree under the larger one. These parent links record <em>connectivity</em>, and the tree shape says nothing about the original graph edges.</p>',
    ]),
    caption:
      'Union by size keeps trees shallow; path compression flattens them further on the next find.',
  });
}

export function TopologicalSortDiagram() {
  const positions = { A: [50, 96], B: [146, 96], C: [252, 44], D: [252, 148], E: [352, 96] };
  const edges = [
    ['A', 'B'],
    ['B', 'C'],
    ['B', 'D'],
    ['C', 'E'],
    ['D', 'E'],
  ];

  const graph = svg({
    width: 410,
    height: 196,
    body: join([
      arrowDefs('dsa-arrow-topo'),
      ...edges.map(([from, to]) => {
        const [x1, y1] = positions[from];
        const [x2, y2] = positions[to];
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.hypot(dx, dy);
        const r = 21;
        return line(
          x1 + (dx / length) * r,
          y1 + (dy / length) * r,
          x2 - (dx / length) * r,
          y2 - (dy / length) * r,
          { arrow: true, markerId: 'dsa-arrow-topo' },
        );
      }),
      ...Object.entries(positions).map(([name, [x, y]]) =>
        nodeCircle(x, y, name, { state: name === 'A' ? 'selected' : 'default' }),
      ),
    ]),
  });

  return figure({
    name: 'TopologicalSortDiagram',
    title: 'Two valid orders for the same prerequisites',
    description:
      'A directed graph where A points to B, B points to C and to D, and both C and D point to E. A, B, C, D, E is a valid order, and so is A, B, D, C, E, because C and D do not depend on each other.',
    body: join([
      graph,
      table(
        ['Order', 'Sequence', 'Why it is valid'],
        [
          ['First', '<code>A, B, C, D, E</code>', 'C taken before D'],
          ['Second', '<code>A, B, D, C, E</code>', 'D taken before C'],
        ],
      ),
      '<p class="dsa-figure__note">Every arrow means "must come first". C and D are unordered relative to each other, so more than one valid sequence exists — a topological order is not unique.</p>',
    ]),
    caption:
      'The arrowheads carry the meaning. Drawn without them this is just a diamond, which has no ordering at all.',
  });
}

export function DijkstraPathDiagram() {
  const positions = { A: [50, 100], B: [190, 36], C: [190, 164], D: [330, 100] };
  const edges = [
    ['A', 'B', 2, false],
    ['B', 'D', 8, false],
    ['A', 'C', 3, true],
    ['C', 'D', 2, true],
  ];

  const graph = svg({
    width: 390,
    height: 200,
    body: join([
      ...edges.map(([from, to, , onPath]) =>
        line(positions[from][0], positions[from][1], positions[to][0], positions[to][1], {
          accent: onPath,
          muted: !onPath,
        }),
      ),
      ...edges.map(([from, to, weight, onPath]) =>
        label(
          (positions[from][0] + positions[to][0]) / 2,
          (positions[from][1] + positions[to][1]) / 2 - 6,
          String(weight),
          { accent: onPath, muted: !onPath, size: 12 },
        ),
      ),
      ...Object.entries(positions).map(([name, [x, y]]) =>
        nodeCircle(x, y, name, {
          state: name === 'A' || name === 'D' ? 'selected' : name === 'C' ? 'current' : 'default',
        }),
      ),
    ]),
  });

  return figure({
    name: 'DijkstraPathDiagram',
    title: 'Fewer edges is not the same as shorter',
    description:
      'A weighted graph. A to B costs 2, B to D costs 8, A to C costs 3 and C to D costs 2. The route A, B, D costs 10. The route A, C, D costs 5 and is the shortest, even though both use two edges.',
    body: join([
      graph,
      table(
        ['Route', 'Edges', 'Total cost'],
        [
          ['A → C → D', '<code>3 + 2</code>', '<strong>5 — shortest</strong>'],
          ['A → B → D', '<code>2 + 8</code>', '10'],
        ],
      ),
      '<p class="dsa-figure__note">The first edge out of A is cheaper towards B, so a greedy single step would pick the worse route. Dijkstra commits to a node only when it is popped with its smallest known distance.</p>',
    ]),
    caption:
      'Both routes cross two edges. Weights, not edge counts, decide — which is why BFS alone cannot answer this.',
  });
}

const GROWTH_FUNCTIONS = [
  { id: 'const', label: 'O(1)', dash: null, fn: () => 1 },
  { id: 'log', label: 'O(log n)', dash: '2 3', fn: (n) => Math.log2(n) },
  { id: 'linear', label: 'O(n)', dash: null, fn: (n) => n },
  { id: 'nlogn', label: 'O(n log n)', dash: '6 3', fn: (n) => n * Math.log2(n) },
  { id: 'quad', label: 'O(n²)', dash: '1 3', fn: (n) => n * n },
  { id: 'exp', label: 'O(2ⁿ)', dash: '8 3 2 3', fn: (n) => 2 ** n },
];

export function ComplexityGrowthChart() {
  const ns = Array.from({ length: 10 }, (_, i) => i + 1);
  const clip = 100;
  const plot = { x: 52, y: 16, w: 348, h: 210 };
  const sx = (n) => plot.x + ((n - 1) / 9) * plot.w;
  const sy = (value) => plot.y + plot.h - (Math.min(value, clip) / clip) * plot.h;

  const series = GROWTH_FUNCTIONS.map(({ id, label: name, dash, fn }) => {
    const points = ns.map((n) => [sx(n), sy(fn(n))]);
    const d = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
    return { id, name, dash, d, clipped: fn(10) > clip };
  });

  const chart = svg({
    width: 420,
    height: 268,
    body: join([
      // Axes and gridlines.
      ...[0, 25, 50, 75, 100].map((tick) =>
        join([
          line(plot.x, sy(tick), plot.x + plot.w, sy(tick), { muted: true, dashed: tick !== 0 }),
          label(plot.x - 8, sy(tick) + 4, String(tick), { anchor: 'end', muted: true, size: 10 }),
        ]),
      ),
      ...ns.map((n) => label(sx(n), plot.y + plot.h + 16, String(n), { muted: true, size: 10 })),
      line(plot.x, plot.y, plot.x, plot.y + plot.h, { muted: true }),
      label(plot.x + plot.w / 2, plot.y + plot.h + 34, 'input size n', { muted: true, size: 11 }),
      label(14, plot.y + plot.h / 2, 'relative work', {
        muted: true,
        size: 11,
      }).replace('<text', `<text transform="rotate(-90 14 ${plot.y + plot.h / 2})"`),
      ...series.map(
        ({ d, dash, id }) =>
          `<path d="${d}" fill="none" class="dsa-chart__line" data-series="${id}"${
            dash ? ` stroke-dasharray="${dash}"` : ''
          }></path>`,
      ),
    ]),
  });

  const legend = join([
    '<ul class="dsa-legend">',
    ...series.map(
      ({ id, name, clipped }) =>
        `<li class="dsa-legend__item"><span class="dsa-legend__swatch" data-series="${id}" aria-hidden="true"></span>${esc(
          name,
        )}${clipped ? ' <span class="dsa-legend__note">clipped</span>' : ''}</li>`,
    ),
    '</ul>',
  ]);

  const fallback = table(
    ['n', ...GROWTH_FUNCTIONS.map((f) => f.label)],
    [1, 2, 4, 8, 10].map((n) => [
      String(n),
      ...GROWTH_FUNCTIONS.map((f) => {
        const value = f.fn(n);
        return `<code>${Number.isInteger(value) ? value : value.toFixed(1)}</code>`;
      }),
    ]),
    { caption: 'Relative work for selected input sizes' },
  );

  return figure({
    name: 'ComplexityGrowthChart',
    title: 'How six growth rates separate as n grows',
    description:
      'A chart of relative work against input size n from 1 to 10, for constant, logarithmic, linear, n log n, quadratic and exponential growth, with the vertical axis stopping at 100. Constant stays at 1 and logarithmic reaches about 3.3 at n equals 10, while linear reaches 10, n log n about 33, quadratic 100 and exponential 1024, so the quadratic and exponential curves leave the top of the chart.',
    body: join([
      chart,
      legend,
      '<details class="dsa-details"><summary>Values as a table</summary>',
      fallback,
      '</details>',
      '<p class="dsa-figure__note">Each line also has its own dash pattern, so the six series are distinguishable without colour. The vertical axis stops at 100; <code>O(n²)</code> reaches it exactly at n = 10 and <code>O(2ⁿ)</code> passes it at n = 7, continuing to 1024.</p>',
    ]),
    caption:
      'Relative shapes only. These are not runtime benchmarks, and constant factors can reorder any two curves at small n.',
  });
}

const DECISION_ROWS = [
  ['Fast lookup, membership or counting?', 'Set, HashMap or <code>Counter</code>'],
  ['A contiguous region of the input?', 'Sliding window or prefix sums'],
  ['A sorted array, or a monotonic answer space?', 'Binary search or two pointers'],
  ['Repeatedly needing the smallest or largest?', 'Heap or monotonic queue'],
  ['Nodes, edges or dependencies?', 'DFS, BFS, Union-Find or topological sort'],
  ['Every possible choice enumerated?', 'Backtracking'],
  ['Repeated states with an optimal decision?', 'Dynamic programming'],
  ['A local choice that is provably safe?', 'Greedy'],
];

export function AlgorithmDecisionTree() {
  return figure({
    name: 'AlgorithmDecisionTree',
    title: 'A reading order for the problem statement',
    description:
      'Eight questions asked in order. Fast lookup, membership or counting suggests a set, hash map or Counter. A contiguous region suggests a sliding window or prefix sums. A sorted array or monotonic answer space suggests binary search or two pointers. Repeatedly needing the smallest or largest suggests a heap or monotonic queue. Nodes, edges or dependencies suggest depth-first search, breadth-first search, union-find or topological sort. Enumerating every possible choice suggests backtracking. Repeated states with an optimal decision suggest dynamic programming. A provably safe local choice suggests greedy. A no answer moves to the next question, and if none fits, re-read the constraints and consider alternative algorithms.',
    body: join([
      '<ol class="dsa-flow">',
      ...DECISION_ROWS.map(([question, answer], index) =>
        join([
          '<li class="dsa-flow__step">',
          `<span class="dsa-flow__order">${index + 1}</span>`,
          `<span class="dsa-flow__question">${question}</span>`,
          `<span class="dsa-flow__yes"><b>yes →</b> ${answer}</span>`,
          '<span class="dsa-flow__no">no ↓</span>',
          '</li>',
        ]),
      ),
      '<li class="dsa-flow__step dsa-flow__step--end">',
      '<span class="dsa-flow__order">·</span>',
      '<span class="dsa-flow__question">None of the above fits.</span>',
      '<span class="dsa-flow__yes">Re-read the constraints: input size, value ranges and what the output has to be. They usually name the intended complexity, and therefore the family of algorithms.</span>',
      '</li>',
      '</ol>',
      '<p class="dsa-figure__note">This is a heuristic for the first 60 seconds, not a classifier. Plenty of problems match two rows, and the hardest ones match none until the constraints are read properly.</p>',
    ]),
    caption:
      'Read top to bottom and stop at the first row that fits. A "no" simply moves to the next question.',
  });
}
