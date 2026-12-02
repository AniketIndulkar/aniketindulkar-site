// Breadth-first and depth-first order over a fixed complete binary tree.
//
// Both run the real queue/stack algorithm. DFS pushes the right child first so
// that popping yields the left child next, which is what makes the order a
// left-first preorder rather than a mirror image of it.

export const TRAVERSAL_TREE = {
  values: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 },
  children: { 1: [2, 3], 2: [4, 5], 3: [6, 7], 4: [], 5: [], 6: [], 7: [] },
  root: 1,
};

export const TRAVERSAL_MODES = /** @type {const} */ (['BFS', 'DFS']);

/** Level order: a queue, taking children left to right. */
export function bfsOrder(tree = TRAVERSAL_TREE) {
  const order = [];
  const queue = [tree.root];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const child of tree.children[node] ?? []) queue.push(child);
  }
  return order;
}

/** Preorder: a stack, pushing children right to left so the left pops first. */
export function dfsOrder(tree = TRAVERSAL_TREE) {
  const order = [];
  const stack = [tree.root];
  while (stack.length > 0) {
    const node = stack.pop();
    order.push(node);
    const children = tree.children[node] ?? [];
    for (let i = children.length - 1; i >= 0; i -= 1) stack.push(children[i]);
  }
  return order;
}

export function traversalOrder(mode, tree = TRAVERSAL_TREE) {
  return mode === 'DFS' ? dfsOrder(tree) : bfsOrder(tree);
}

export function clampTraversalStep(step, mode, tree = TRAVERSAL_TREE) {
  const total = traversalOrder(mode, tree).length;
  const n = Number.isFinite(step) ? Math.trunc(step) : 1;
  return Math.min(total, Math.max(1, n));
}

/**
 * `step` is 1-based: how many nodes have been visited.
 * `visited` is the prefix, `current` the node just visited, `frontier` whatever
 * the queue or stack is holding — the detail that distinguishes the two modes.
 */
export function traversalState(mode, step, tree = TRAVERSAL_TREE) {
  const safeMode = TRAVERSAL_MODES.includes(mode) ? mode : 'BFS';
  const order = traversalOrder(safeMode, tree);
  const count = clampTraversalStep(step, safeMode, tree);
  const visited = order.slice(0, count);
  const current = visited[visited.length - 1];

  return {
    mode: safeMode,
    step: count,
    total: order.length,
    order,
    visited,
    current,
    structure: safeMode === 'BFS' ? 'queue' : 'stack',
    explanation:
      safeMode === 'BFS'
        ? `A queue removes the oldest node first, so level ${depthOf(current, tree)} finishes before level ${depthOf(current, tree) + 1} starts.`
        : `A stack removes the newest node first, so the traversal descends to a leaf before coming back for node ${tree.children[tree.root][1]}.`,
  };
}

function depthOf(target, tree) {
  let depth = 0;
  let frontier = [tree.root];
  while (frontier.length > 0) {
    if (frontier.includes(target)) return depth;
    frontier = frontier.flatMap((node) => tree.children[node] ?? []);
    depth += 1;
  }
  return depth;
}
