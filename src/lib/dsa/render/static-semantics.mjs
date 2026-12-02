// Object-identity illustrations for Part 5: what a name actually points at.

import { figure, join } from './primitives.mjs';
import { arrowDefs, label, line, nodeRect, svg } from './svg.mjs';

export function SharedReferenceDiagram() {
  const listBox = (x, y, values) =>
    join(values.map((value, index) => nodeRect(x + index * 44, y, 42, 38, String(value))));

  const aliased = svg({
    width: 360,
    height: 168,
    body: join([
      arrowDefs('dsa-arrow-alias'),
      nodeRect(14, 24, 54, 32, 'a', { state: 'selected' }),
      nodeRect(14, 96, 54, 32, 'b', { state: 'selected' }),
      line(68, 40, 150, 70, { arrow: true, markerId: 'dsa-arrow-alias' }),
      line(68, 112, 150, 82, { arrow: true, markerId: 'dsa-arrow-alias' }),
      listBox(156, 57, [1, 2, 3, 4]),
      label(244, 128, 'one list object', { muted: true, size: 11 }),
    ]),
  });

  return figure({
    name: 'SharedReferenceDiagram',
    title: 'Two names, one list',
    description:
      'The names a and b both have arrows pointing at a single list object holding 1, 2, 3 and 4. Appending 4 through b changes the one object, so reading a shows the appended value too.',
    body: join([
      aliased,
      '<p class="dsa-figure__note"><code>b = a</code> copies the reference, not the list. After <code>b.append(4)</code> there is still exactly one list, so <code>a</code> is <code>[1, 2, 3, 4]</code> as well — and <code>a is b</code> is <code>True</code>. Use <code>b = a[:]</code> or <code>list(a)</code> when an independent list is wanted.</p>',
    ]),
    caption:
      'Assignment in Python binds a name to an object. Nothing is duplicated until something explicitly copies.',
  });
}

export function CopySemanticsDiagram() {
  const inner = (x, y, values, state = 'default') =>
    join(values.map((value, index) => nodeRect(x + index * 38, y, 36, 32, String(value), { state })));

  const panelSvg = ({ deep, mutated }) =>
    svg({
      width: 330,
      height: 196,
      body: join([
        arrowDefs(`dsa-arrow-copy-${deep ? 'deep' : 'shallow'}-${mutated ? 'after' : 'before'}`),
        nodeRect(10, 16, 44, 28, 'a', { state: 'selected' }),
        nodeRect(10, 148, 44, 28, 'b', { state: 'selected' }),
        // Outer containers are always distinct in both copy modes.
        nodeRect(84, 10, 68, 40, 'outer', { state: 'muted' }),
        nodeRect(84, 142, 68, 40, 'outer', { state: 'muted' }),
        line(54, 30, 80, 30, {
          arrow: true,
          markerId: `dsa-arrow-copy-${deep ? 'deep' : 'shallow'}-${mutated ? 'after' : 'before'}`,
        }),
        line(54, 162, 80, 162, {
          arrow: true,
          markerId: `dsa-arrow-copy-${deep ? 'deep' : 'shallow'}-${mutated ? 'after' : 'before'}`,
        }),
        deep
          ? join([
              inner(188, 14, mutated ? [1, 2] : [1, 2]),
              inner(188, 54, [3, 4]),
              inner(188, 118, mutated ? [99, 2] : [1, 2], mutated ? 'current' : 'default'),
              inner(188, 158, [3, 4]),
              line(152, 30, 184, 30, {
                arrow: true,
                markerId: 'dsa-arrow-copy-deep-' + (mutated ? 'after' : 'before'),
              }),
              line(152, 162, 184, 162, {
                arrow: true,
                markerId: 'dsa-arrow-copy-deep-' + (mutated ? 'after' : 'before'),
              }),
            ])
          : join([
              inner(196, 66, mutated ? [99, 2] : [1, 2], mutated ? 'current' : 'default'),
              inner(196, 106, [3, 4]),
              line(152, 30, 192, 80, {
                arrow: true,
                markerId: 'dsa-arrow-copy-shallow-' + (mutated ? 'after' : 'before'),
              }),
              line(152, 162, 192, 120, {
                arrow: true,
                markerId: 'dsa-arrow-copy-shallow-' + (mutated ? 'after' : 'before'),
              }),
            ]),
      ]),
    });

  const panel = ({ deep }) => {
    const key = deep ? 'deep' : 'shallow';
    return join([
      '<section class="dsa-panel">',
      `<h4 class="dsa-panel__title">${deep ? 'copy.deepcopy(a)' : 'a.copy() — shallow'}</h4>`,
      `<div data-dsa-slot="copy-${key}-before">${panelSvg({ deep, mutated: false })}</div>`,
      `<div data-dsa-slot="copy-${key}-after" hidden>${panelSvg({ deep, mutated: true })}</div>`,
      `<p class="dsa-panel__note">${
        deep
          ? 'Separate outer list <em>and</em> separate inner lists. <code>b[0][0] = 99</code> leaves <code>a</code> as <code>[[1, 2], [3, 4]]</code>.'
          : 'Separate outer list, shared inner lists. <code>b[0][0] = 99</code> also changes <code>a</code> to <code>[[99, 2], [3, 4]]</code>.'
      }</p>`,
      '</section>',
    ]);
  };

  return figure({
    name: 'CopySemanticsDiagram',
    interactive: true,
    title: 'Shallow and deep copies of a nested list',
    description:
      'Two panels. In the shallow copy, a and b point at two distinct outer lists, but both outer lists reference the same two inner lists [1, 2] and [3, 4], so setting b[0][0] to 99 also changes a. In the deep copy, a and b have separate outer lists and separate inner lists, so setting b[0][0] to 99 leaves a unchanged.',
    body: join([
      '<div class="dsa-controls">',
      '<button type="button" class="dsa-button" data-dsa-action="copy-mutate">Run <code>b[0][0] = 99</code></button>',
      '<button type="button" class="dsa-button dsa-button--quiet" data-dsa-action="copy-reset" disabled>Reset</button>',
      '<p class="dsa-status" data-dsa-readout="copy-status" aria-live="polite">Both copies start as <code>[[1, 2], [3, 4]]</code>.</p>',
      '</div>',
      `<div class="dsa-split dsa-split--stack">${panel({ deep: false })}${panel({ deep: true })}</div>`,
      '<p class="dsa-figure__note"><code>deepcopy</code> recurses through containers; it does not duplicate immutable objects such as integers or strings, which never need it.</p>',
    ]),
    caption:
      'The outer list is copied in both cases. Only the deep copy also copies what the outer list points at.',
  });
}
