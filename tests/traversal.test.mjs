// BFS and DFS over the fixed tree, and the explorer's step state.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  TRAVERSAL_TREE,
  bfsOrder,
  clampTraversalStep,
  dfsOrder,
  traversalOrder,
  traversalState,
} from '../src/lib/dsa/logic/traversal.mjs';

test('produces the documented orders', () => {
  assert.deepEqual(bfsOrder(), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(dfsOrder(), [1, 2, 4, 5, 3, 6, 7]);
});

test('satisfies the acceptance cases in the component marker', () => {
  assert.deepEqual(traversalState('DFS', 4).visited, [1, 2, 4, 5]);
  assert.deepEqual(traversalState('BFS', 4).visited, [1, 2, 3, 4]);
});

test('depth-first is explicitly left-first', () => {
  const order = dfsOrder();
  // Node 2's subtree is finished before node 3 is touched at all.
  assert.ok(order.indexOf(4) < order.indexOf(3));
  assert.ok(order.indexOf(5) < order.indexOf(3));
  // Within each pair the left child comes first.
  assert.ok(order.indexOf(2) < order.indexOf(3));
  assert.ok(order.indexOf(4) < order.indexOf(5));
  assert.ok(order.indexOf(6) < order.indexOf(7));
});

test('every traversal visits each node exactly once', () => {
  const nodes = Object.keys(TRAVERSAL_TREE.values).map(Number);
  for (const mode of ['BFS', 'DFS']) {
    const order = traversalOrder(mode);
    assert.equal(order.length, nodes.length, mode);
    assert.equal(new Set(order).size, nodes.length, mode);
  }
});

test('the highlighted node is always the last of the visited prefix', () => {
  for (const mode of ['BFS', 'DFS']) {
    const order = traversalOrder(mode);
    for (let step = 1; step <= order.length; step += 1) {
      const state = traversalState(mode, step);
      assert.deepEqual(state.visited, order.slice(0, step), `${mode} step ${step}`);
      assert.equal(state.current, order[step - 1], `${mode} current at ${step}`);
      assert.equal(state.step, step);
    }
  }
});

test('the step is clamped to between one node and the whole tree', () => {
  assert.equal(clampTraversalStep(0, 'BFS'), 1);
  assert.equal(clampTraversalStep(-5, 'DFS'), 1);
  assert.equal(clampTraversalStep(99, 'BFS'), 7);
  assert.equal(clampTraversalStep(Number.NaN, 'BFS'), 1);
  assert.equal(traversalState('BFS', 0).step, 1);
});

test('an unknown mode falls back to breadth first', () => {
  const state = traversalState('SIDEWAYS', 3);
  assert.equal(state.mode, 'BFS');
  assert.deepEqual(state.visited, [1, 2, 3]);
});

test('the caption names the container that distinguishes the two modes', () => {
  assert.equal(traversalState('BFS', 1).structure, 'queue');
  assert.equal(traversalState('DFS', 1).structure, 'stack');
  assert.match(traversalState('BFS', 3).explanation, /queue/);
  assert.match(traversalState('DFS', 3).explanation, /stack/);
});
