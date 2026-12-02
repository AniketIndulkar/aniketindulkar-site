// Static illustrations for Parts 2 and 3: the shapes of the data structures.

import { cells, esc, figure, join, table } from './primitives.mjs';
import { arrowDefs, label, line, nodeCircle, nodeRect, svg } from './svg.mjs';

/** Panel wrapper used by the overview; CSS stacks these on narrow screens. */
function panel(title, note, body) {
  return join([
    '<section class="dsa-panel">',
    `<h4 class="dsa-panel__title">${esc(title)}</h4>`,
    body,
    note ? `<p class="dsa-panel__note">${note}</p>` : '',
    '</section>',
  ]);
}

export function DataStructureOverview() {
  const listPanel = panel(
    'List',
    'Ordered, indexed, mutable.',
    cells([10, 20, 30, 40, 50], { name: 'list', compact: true }),
  );

  const dictPanel = panel(
    'Dictionary',
    'Keys map to values; no index.',
    join([
      '<div class="dsa-pairs">',
      ...[
        ['apple', 3],
        ['banana', 2],
        ['orange', 1],
      ].map(
        ([key, value]) =>
          `<div class="dsa-pair"><span class="dsa-pair__key">${esc(key)}</span><span class="dsa-pair__arrow" aria-hidden="true">→</span><span class="dsa-pair__value">${value}</span></div>`,
      ),
      '</div>',
    ]),
  );

  const setPanel = panel(
    'Set',
    'Unique members, no index and no guaranteed order.',
    join([
      '<div class="dsa-chips dsa-chips--set">',
      ...[10, 30, 20, 50].map((value) => `<span class="dsa-chip">${value}</span>`),
      '</div>',
    ]),
  );

  const stackPanel = panel(
    'Stack — LIFO',
    'Push and pop happen at the same end.',
    join([
      '<div class="dsa-stack-figure">',
      '<div class="dsa-stack-figure__arrows" aria-hidden="true"><span>push ↓</span><span>pop ↑</span></div>',
      '<div class="dsa-stack-figure__cells">',
      ...[30, 20, 10].map(
        (value, index) =>
          `<div class="dsa-cell" data-state="${index === 0 ? 'selected' : 'default'}"><span class="dsa-cell__value">${value}</span><span class="dsa-cell__index">${
            index === 0 ? 'top' : index === 2 ? 'bottom' : ''
          }</span></div>`,
      ),
      '</div></div>',
    ]),
  );

  const queuePanel = panel(
    'Queue — FIFO',
    'Removal at the front, insertion at the rear.',
    join([
      '<div class="dsa-queue-figure">',
      '<div class="dsa-queue-figure__ends" aria-hidden="true"><span>front — pop</span><span>rear — push</span></div>',
      cells([10, 20, 30], { name: 'queue', indexLabels: false, compact: true }),
      '</div>',
    ]),
  );

  return figure({
    name: 'DataStructureOverview',
    title: 'The five structures that cover most problems',
    description:
      'A list holds 10, 20, 30, 40 and 50 at indices 0 to 4. A dictionary maps apple to 3, banana to 2 and orange to 1. A set holds 10, 30, 20 and 50 with no indices. A stack holds 30 on top of 20 on top of 10, where push and pop both act on the top, which is last in first out. A queue holds 10, 20 and 30, where removal happens at the front and insertion at the rear, which is first in first out.',
    body: `<div class="dsa-grid dsa-grid--overview">${join([
      listPanel,
      dictPanel,
      setPanel,
      stackPanel,
      queuePanel,
    ])}</div>`,
    caption:
      'A list indexes by position, a dictionary by key, a set only answers membership, and the stack and queue differ only in which end they serve.',
  });
}

export function SetOperationsDiagram() {
  const diagram = svg({
    width: 420,
    height: 210,
    body: join([
      '<circle cx="160" cy="105" r="78" class="dsa-svg__region" data-region="a"></circle>',
      '<circle cx="260" cy="105" r="78" class="dsa-svg__region" data-region="b"></circle>',
      label(96, 100, '1', { size: 15 }),
      label(96, 124, '2', { size: 15 }),
      label(210, 112, '3', { size: 15 }),
      label(324, 100, '4', { size: 15 }),
      label(324, 124, '5', { size: 15 }),
      label(104, 36, 'A', { accent: true }),
      label(318, 36, 'B', { accent: true }),
      label(210, 192, 'overlap', { muted: true, size: 11 }),
    ]),
  });

  const results = table(
    ['Operation', 'Python', 'Result'],
    [
      ['Union', '<code>a | b</code>', '<code>{1, 2, 3, 4, 5}</code>'],
      ['Intersection', '<code>a &amp; b</code>', '<code>{3}</code>'],
      ['A minus B', '<code>a - b</code>', '<code>{1, 2}</code>'],
      ['Symmetric difference', '<code>a ^ b</code>', '<code>{1, 2, 4, 5}</code>'],
    ],
  );

  return figure({
    name: 'SetOperationsDiagram',
    title: 'Set operations on A = {1, 2, 3} and B = {3, 4, 5}',
    description:
      'Two overlapping circles. A alone contains 1 and 2, the overlap contains 3, and B alone contains 4 and 5. Union gives 1, 2, 3, 4, 5. Intersection gives 3. A minus B gives 1 and 2. Symmetric difference gives 1, 2, 4 and 5.',
    body: join([diagram, results]),
    caption:
      'The braces above list members, not an order: a set makes no promise about iteration order.',
  });
}

export function HeapDiagram() {
  const values = [1, 3, 2, 7, 5, 8, 4];
  const positions = [
    [210, 36],
    [120, 102],
    [300, 102],
    [72, 168],
    [168, 168],
    [252, 168],
    [348, 168],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];

  const tree = svg({
    width: 420,
    height: 200,
    body: join([
      ...edges.map(([from, to]) =>
        line(positions[from][0], positions[from][1], positions[to][0], positions[to][1]),
      ),
      ...values.map((value, index) =>
        nodeCircle(positions[index][0], positions[index][1], value, {
          state: index === 0 ? 'selected' : 'default',
          sub: `i=${index}`,
        }),
      ),
    ]),
  });

  return figure({
    name: 'HeapDiagram',
    title: 'A min-heap is a tree stored in a flat array',
    description:
      'A binary tree with 1 at the root, children 3 and 2, and grandchildren 7, 5, 8 and 4. The array form is [1, 3, 2, 7, 5, 8, 4]. The node at index i has children at 2i+1 and 2i+2 when those indices exist.',
    body: join([
      tree,
      '<p class="dsa-figure__lead">The same heap as an array:</p>',
      cells(values, { name: 'heap', compact: true }),
      '<p class="dsa-figure__note">Index <code>i</code> has children <code>2*i+1</code> and <code>2*i+2</code> where those indices exist, and parent <code>(i-1)//2</code>.</p>',
    ]),
    caption:
      'The heap property only says a parent is no larger than its children. The array is not sorted: 7 sits before 5, and 8 before 4.',
  });
}

export function LinkedListDiagram() {
  const nodes = [10, 20, 30];
  const body = join([
    arrowDefs('dsa-arrow-ll'),
    label(28, 58, 'head', { accent: true, anchor: 'start' }),
    line(28, 70, 28, 92, { arrow: true, markerId: 'dsa-arrow-ll' }),
    ...nodes.flatMap((value, index) => {
      const x = 16 + index * 128;
      return [
        nodeRect(x, 96, 60, 46, String(value), { state: index === 0 ? 'selected' : 'default' }),
        label(x + 30, 160, 'val', { muted: true, size: 10 }),
        nodeRect(x + 60, 96, 40, 46, 'next', { state: 'muted' }),
        line(x + 100, 119, x + 124, 119, { arrow: true, markerId: 'dsa-arrow-ll' }),
      ];
    }),
    label(410, 124, 'None', { muted: true, anchor: 'start' }),
  ]);

  return figure({
    name: 'LinkedListDiagram',
    title: 'A singly linked list',
    description:
      'Head points at a node holding 10, whose next field points at 20, whose next field points at 30, whose next field is None.',
    body: svg({ width: 470, height: 176, body }),
    caption:
      'Each node stores a value and a reference. There is no index, so reaching position k costs k steps.',
  });
}

export function TreeTraversalDiagram() {
  const positions = { 1: [180, 34], 2: [104, 102], 3: [258, 102], 4: [58, 170], 5: [152, 170] };
  const edges = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
  ];

  const tree = svg({
    width: 330,
    height: 200,
    body: join([
      ...edges.map(([from, to]) =>
        line(positions[from][0], positions[from][1], positions[to][0], positions[to][1]),
      ),
      ...Object.entries(positions).map(([value, [x, y]]) =>
        nodeCircle(x, y, value, { state: value === '1' ? 'selected' : 'default' }),
      ),
    ]),
  });

  const orders = table(
    ['Traversal', 'Visit order', 'Rule'],
    [
      ['Preorder', '<code>[1, 2, 4, 5, 3]</code>', 'node, left, right'],
      ['Inorder', '<code>[4, 2, 5, 1, 3]</code>', 'left, node, right'],
      ['Postorder', '<code>[4, 5, 2, 3, 1]</code>', 'left, right, node'],
      ['Level order', '<code>[1, 2, 3, 4, 5]</code>', 'breadth first, by depth'],
    ],
  );

  return figure({
    name: 'TreeTraversalDiagram',
    title: 'Four traversals of one tree',
    description:
      'A tree with root 1, left child 2, right child 3, and children 4 and 5 under node 2. Preorder visits 1, 2, 4, 5, 3. Inorder visits 4, 2, 5, 1, 3. Postorder visits 4, 5, 2, 3, 1. Level order visits 1, 2, 3, 4, 5.',
    body: join([tree, orders]),
    caption: 'The tree never changes. Only the position of the node visit inside the recursion does.',
  });
}

export function GraphRepresentationDiagram() {
  const positions = { 0: [60, 100], 1: [170, 36], 2: [170, 164], 3: [280, 100] };
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
  ];

  const graph = svg({
    width: 340,
    height: 200,
    body: join([
      ...edges.map(([from, to]) =>
        line(positions[from][0], positions[from][1], positions[to][0], positions[to][1]),
      ),
      ...Object.entries(positions).map(([value, [x, y]]) => nodeCircle(x, y, value)),
    ]),
  });

  const adjacency = table(
    ['Vertex', 'Neighbours'],
    [
      ['0', '<code>[1, 2]</code>'],
      ['1', '<code>[0, 3]</code>'],
      ['2', '<code>[0, 3]</code>'],
      ['3', '<code>[1, 2]</code>'],
    ],
  );

  return figure({
    name: 'GraphRepresentationDiagram',
    title: 'An undirected graph and its adjacency list',
    description:
      'Four vertices 0, 1, 2 and 3 in a diamond. Edges join 0 to 1, 0 to 2, 1 to 3 and 2 to 3. The adjacency list is 0 to [1, 2], 1 to [0, 3], 2 to [0, 3] and 3 to [1, 2].',
    body: `<div class="dsa-split">${graph}${adjacency}</div>`,
    caption:
      'An undirected edge appears twice in the adjacency list, once from each endpoint.',
  });
}

export function MatrixNeighboursDiagram() {
  const cellsGrid = (eight) =>
    join([
      '<div class="dsa-matrix" role="group" aria-label="Three by three grid">',
      ...[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => {
          const centre = r === 1 && c === 1;
          const orthogonal = Math.abs(r - 1) + Math.abs(c - 1) === 1;
          const diagonal = Math.abs(r - 1) === 1 && Math.abs(c - 1) === 1;
          const state = centre
            ? 'current'
            : orthogonal || (eight && diagonal)
              ? 'selected'
              : 'default';
          const delta = `(${r - 1}, ${c - 1})`;
          return join([
            `<div class="dsa-matrix__cell" data-state="${state}">`,
            `<span class="dsa-matrix__coord">${r},${c}</span>`,
            centre
              ? '<span class="dsa-matrix__delta">centre</span>'
              : state === 'selected'
                ? `<span class="dsa-matrix__delta">${delta}</span>`
                : '<span class="dsa-matrix__delta"></span>',
            '</div>',
          ]);
        }),
      ),
      '</div>',
    ]);

  return figure({
    name: 'MatrixNeighboursDiagram',
    interactive: true,
    title: 'Neighbours of a cell',
    description:
      'A three by three grid. The centre cell is at row 1, column 1. Its four orthogonal neighbours are reached by the offsets minus one zero, one zero, zero minus one and zero one. With diagonals included, the four offsets minus one minus one, minus one one, one minus one and one one are added, giving eight neighbours. Row index increases downwards and column index increases rightwards.',
    body: join([
      '<div class="dsa-controls">',
      '<label class="dsa-toggle"><input type="checkbox" data-dsa-input="matrix-eight"> Include diagonals (eight directions)</label>',
      '</div>',
      `<div data-dsa-slot="matrix-four">${cellsGrid(false)}</div>`,
      `<div data-dsa-slot="matrix-eight" hidden>${cellsGrid(true)}</div>`,
      '<p class="dsa-figure__note">Row increases downwards, column increases rightwards. Four directions: <code>[(-1,0),(1,0),(0,-1),(0,1)]</code>. Eight directions add <code>[(-1,-1),(-1,1),(1,-1),(1,1)]</code>.</p>',
    ]),
    caption:
      'Offsets are written as (row delta, column delta). Both forms are listed above, so the toggle only changes which one is highlighted.',
  });
}

export function AlphabetIndexDiagram() {
  const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
  return figure({
    name: 'AlphabetIndexDiagram',
    title: 'Letter to index, for the 26 lowercase English letters',
    description:
      'The letters a to z paired with the indices 0 to 25, so a is 0, b is 1 and z is 25.',
    body: join([
      '<div class="dsa-alphabet">',
      ...letters.map(
        (letter, index) =>
          `<div class="dsa-alphabet__cell"><span class="dsa-alphabet__letter">${letter}</span><span class="dsa-alphabet__index">${index}</span></div>`,
      ),
      '</div>',
      "<p class=\"dsa-figure__note\"><code>ord(ch) - ord('a')</code> gives the index, <code>chr(i + ord('a'))</code> gives the letter back.</p>",
    ]),
    caption:
      'A 26-slot array only works for the lowercase English alphabet. Any other text needs a dictionary or Counter.',
  });
}

export function TrieDiagram() {
  const nodes = [
    { id: 'root', x: 44, y: 110, text: '•', state: 'selected' },
    { id: 'c', x: 118, y: 66, text: 'c' },
    { id: 'a', x: 192, y: 66, text: 'a' },
    { id: 'r', x: 266, y: 34, text: 'r', state: 'terminal' },
    { id: 't', x: 266, y: 98, text: 't', state: 'terminal' },
    { id: 'd', x: 118, y: 164, text: 'd' },
    { id: 'o', x: 192, y: 164, text: 'o' },
    { id: 'g', x: 266, y: 164, text: 'g', state: 'terminal' },
  ];
  const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));
  const edges = [
    ['root', 'c'],
    ['c', 'a'],
    ['a', 'r'],
    ['a', 't'],
    ['root', 'd'],
    ['d', 'o'],
    ['o', 'g'],
  ];

  const tree = svg({
    width: 400,
    height: 212,
    body: join([
      ...edges.map(([from, to]) => line(byId[from].x, byId[from].y, byId[to].x, byId[to].y)),
      ...nodes.map((node) =>
        nodeCircle(node.x, node.y, node.text, {
          r: 17,
          state: node.state ?? 'default',
          sub: node.state === 'terminal' ? '■ word' : undefined,
        }),
      ),
      label(155, 48, 'shared prefix "ca"', { muted: true, size: 10, anchor: 'start' }),
    ]),
  });

  return figure({
    name: 'TrieDiagram',
    title: 'A trie holding car, cat and dog',
    description:
      'A rooted tree. The root branches to c and to d. Under c comes a, which branches to r and to t. Under d comes o, then g. The nodes r, t and g are marked as the ends of complete words, giving car, cat and dog. The words car and cat share the prefix ca.',
    body: join([
      tree,
      '<p class="dsa-figure__note">Nodes marked <strong>■ word</strong> end a complete word. An unmarked node is only a prefix: <code>ca</code> is on the path to two words but is not itself stored.</p>',
    ]),
    caption:
      'car and cat share four nodes. That shared prefix is the whole reason a trie beats a set of strings for prefix queries.',
  });
}
