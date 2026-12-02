// The build-time renderers, which double as the no-JavaScript fallback and as
// the browser's re-render path. What is asserted here is that each component's
// default markup is complete, escaped, and consistent with its logic.

import test from 'node:test';
import assert from 'node:assert/strict';

import { COMPONENT_NAMES, componentKind, renderComponent, wrapperParts } from '../src/lib/dsa/render/registry.mjs';
import { esc, cells } from '../src/lib/dsa/render/primitives.mjs';
import {
  BISECT_DEFAULT_TARGET,
  BITWISE_DEFAULTS,
  SLICE_DEFAULTS,
  TRAVERSAL_DEFAULTS,
  bisectView,
  binarySearchView,
  bitwiseView,
  monotonicView,
  practiceSummaryView,
  quizSummaryView,
  sliceView,
  submissionSummaryView,
  traversalView,
  twoPointersView,
  windowView,
} from '../src/lib/dsa/render/interactive.mjs';

const renderable = COMPONENT_NAMES.filter((name) => componentKind(name) !== 'wrap');

test('every renderable component produces a figure tagged with its own name', () => {
  for (const name of renderable) {
    const html = renderComponent(name);
    assert.equal(typeof html, 'string', name);
    assert.ok(html.length > 200, `${name} is suspiciously short`);
    assert.ok(html.includes(`data-dsa="${name}"`), `${name} missing its data-dsa hook`);
    assert.ok(html.startsWith('<figure'), `${name} is not a figure`);
    assert.ok(html.trimEnd().endsWith('</figure>'), `${name} is unclosed`);
  }
});

test('every component carries a written equivalent and a caption', () => {
  for (const name of renderable) {
    const html = renderComponent(name);
    assert.ok(html.includes('class="visually-hidden"'), `${name} has no text equivalent`);
    assert.ok(html.includes('<figcaption>'), `${name} has no caption`);
  }
});

test('decorative SVG is hidden from assistive technology, so nothing is read twice', () => {
  for (const name of renderable) {
    const html = renderComponent(name);
    for (const svg of html.match(/<svg[^>]*>/g) ?? []) {
      assert.ok(svg.includes('aria-hidden="true"'), `${name} has an exposed svg`);
    }
  }
});

test('no component leaks specification text from the marker', () => {
  for (const name of renderable) {
    const html = renderComponent(name);
    for (const leak of ['COMPONENT:', 'Acceptance:', 'Type: interactive', 'Type: static']) {
      assert.equal(html.includes(leak), false, `${name} leaks "${leak}"`);
    }
  }
});

test('an unknown marker renders nothing rather than guessing', () => {
  assert.equal(renderComponent('NotAComponent'), null);
  assert.equal(componentKind('NotAComponent'), 'unknown');
  assert.equal(wrapperParts('NotAComponent'), null);
});

test('the wrapper components describe an open, a middle and a close', () => {
  const kotlin = wrapperParts('KotlinPythonComparison');
  assert.ok(kotlin.open.includes('data-dsa="KotlinPythonComparison"'));
  assert.ok(kotlin.between.includes('Python'));
  assert.ok(kotlin.close.includes('</figure>'));

  const imports = wrapperParts('CopyImports');
  assert.ok(imports.open.includes('data-dsa-action="copy-imports"'));
  assert.equal(imports.close, '</div>');
});

test('text is escaped, including inside attributes', () => {
  assert.equal(esc('<script>'), '&lt;script&gt;');
  assert.equal(esc('a "b" & \'c\''), 'a &quot;b&quot; &amp; &#39;c&#39;');
  const html = cells(['<b>', '&'], { name: '"x"' });
  assert.ok(html.includes('&lt;b&gt;'));
  assert.ok(html.includes('aria-label="&quot;x&quot; contents"'));
  assert.equal(html.includes('<b>'), false);
});

test('the slice view renders the default state the marker documents', () => {
  const html = sliceView(SLICE_DEFAULTS);
  assert.ok(html.includes('<code>nums[1:5]</code>'));
  assert.ok(html.includes('<code>[20, 30, 40, 50]</code>'));
  assert.equal((html.match(/data-state="selected"/g) ?? []).length, 4);
  assert.equal((html.match(/data-state="faded"/g) ?? []).length, 2);
});

test('the slice view renders the reverse state the button produces', () => {
  const html = sliceView({ start: null, stop: null, step: -1 });
  assert.ok(html.includes('<code>nums[::-1]</code>'));
  assert.ok(html.includes('<code>[60, 50, 40, 30, 20, 10]</code>'));
  assert.equal((html.match(/data-state="selected"/g) ?? []).length, 6);
});

test('the slice view explains an empty result instead of showing a blank', () => {
  const html = sliceView({ start: null, stop: -1, step: -1 });
  assert.ok(html.includes('<code>[]</code>'));
  assert.match(html, /Empty result/);
});

test('an invalid step is reported, not thrown, when the view renders', () => {
  const html = sliceView({ start: 0, stop: 5, step: 0 });
  assert.match(html, /non-zero integer/);
});

test('the bisect view marks both boundaries, including the gap after the last cell', () => {
  const html = bisectView(BISECT_DEFAULT_TARGET);
  assert.ok(html.includes('data-mark="left"'));
  assert.ok(html.includes('data-mark="right"'));
  // Six cells means seven boundary gaps.
  assert.equal((html.match(/class="dsa-gap"/g) ?? []).length + (html.match(/class="dsa-gap" data-coincident/g) ?? []).length, 7);
  assert.ok(html.includes('<code>4 - 1 = 3</code>'));

  const after = bisectView(6);
  assert.ok(after.includes('data-coincident'), 'coincident boundaries are flagged');
});

test('the bitwise view renders four bits per row and the right expressions', () => {
  for (const [operation, decimal, binary] of [
    ['AND', '5 & 3 = 1', '0101 & 0011 = 0001'],
    ['OR', '5 | 3 = 7', '0101 | 0011 = 0111'],
    ['XOR', '5 ^ 3 = 6', '0101 ^ 0011 = 0110'],
  ]) {
    const html = bitwiseView({ ...BITWISE_DEFAULTS, operation });
    assert.equal((html.match(/class="dsa-bits__bit"/g) ?? []).length, 12, `${operation}: 3 rows x 4 bits`);
    assert.ok(html.includes(esc(decimal)), `${operation} decimal`);
    assert.ok(html.includes(esc(binary)), `${operation} binary`);
  }
});

test('the walkthrough views agree with their step index', () => {
  assert.ok(twoPointersView(0).includes('<code>left=0, right=5</code>'));
  assert.ok(twoPointersView(2).includes('<code>left=1, right=4</code>'));
  assert.ok(twoPointersView(99).includes('<code>left=1, right=4</code>'), 'clamps');

  assert.ok(binarySearchView(0).includes('<code>mid=3, nums[3]=7</code>'));
  assert.ok(binarySearchView(2).includes('<code>mid=6, nums[6]=13</code>'));

  assert.ok(monotonicView(0).includes('<code>[-1, -1, -1, -1, -1]</code>'));
  assert.ok(monotonicView(5).includes('<code>[5, 5, -1, 4, -1]</code>'));
});

test('the window view shows the sum and the best for its position', () => {
  assert.ok(windowView(0).includes('<code>8</code>'));
  assert.ok(windowView(2).includes('<code>5 + 1 + 3 = 9</code>'));
  assert.ok(windowView(3).includes('<code>1 + 3 + 2 = 6</code>'));
  // Three cells highlighted, three faded.
  assert.equal((windowView(0).match(/data-state="selected"/g) ?? []).length, 3);
});

test('the traversal view highlights the visited prefix and the current node', () => {
  const bfs = traversalView(TRAVERSAL_DEFAULTS);
  assert.ok(bfs.includes('<code>[1, 2, 3]</code>'));
  assert.ok(bfs.includes('<code>BFS</code>'));

  const dfs = traversalView({ mode: 'DFS', step: 4 });
  assert.ok(dfs.includes('<code>[1, 2, 4, 5]</code>'));
  assert.ok(dfs.includes('<code>DFS</code>'));
  // Exactly one node is current at any step.
  assert.equal((dfs.match(/data-state="current"/g) ?? []).length, 1 + 1, 'one node plus one chip');
});

test('the summary views report the counts they are given', () => {
  assert.ok(practiceSummaryView([]).includes('<strong>0</strong> / 40'));
  assert.ok(practiceSummaryView(['arrays-hashing:1']).includes('<strong>1</strong> / 40'));
  assert.ok(practiceSummaryView(['arrays-hashing:1']).includes('3%'));

  assert.ok(quizSummaryView({ answered: 4, submitted: false, score: 0 }).includes('<strong>4</strong> / 10'));
  assert.ok(quizSummaryView({ answered: 10, submitted: true, score: 7 }).includes('<strong>7</strong> / 10'));
  assert.match(quizSummaryView({ answered: 10, submitted: true, score: 7 }), /Score/);

  assert.ok(submissionSummaryView([]).includes('<strong>0</strong> / 10'));
  assert.ok(submissionSummaryView([0, 1, 2]).includes('<strong>3</strong> / 10'));
});

test('the practice checklist renders forty native checkboxes and no pre-ticked state', () => {
  const html = renderComponent('PracticeChecklist');
  assert.equal((html.match(/data-dsa-practice="/g) ?? []).length, 40);
  // The attribute, not the word: the surrounding prose says "checked" too.
  assert.equal(/<input[^>]*\bchecked\b/.test(html), false, 'nothing is ticked before the reader acts');
  assert.equal((html.match(/data-difficulty="/g) ?? []).length, 40);
});

test('the quiz renders thirty radios, none preselected, and does not mark the answers', () => {
  const html = renderComponent('SyntaxQuiz');
  assert.equal((html.match(/data-dsa-quiz-option/g) ?? []).length, 30);
  assert.equal(/<input[^>]*\bchecked\b/.test(html), false, 'no option is preselected');
  assert.equal((html.match(/class="dsa-quiz__item"/g) ?? []).length, 10);
  // The submit button starts disabled, and feedback starts hidden.
  assert.match(html, /data-dsa-action="quiz-submit"[^>]*disabled/);
  assert.equal((html.match(/data-dsa-feedback="[^"]+" aria-live="polite" hidden/g) ?? []).length, 10);
  // Correctness is not expressed on the options themselves.
  assert.equal(html.includes('data-result='), false);
});

test('the submission checklist renders ten native checkboxes, unticked', () => {
  const html = renderComponent('SubmissionChecklist');
  assert.equal((html.match(/data-dsa-submission="/g) ?? []).length, 10);
  assert.equal(/<input[^>]*\bchecked\b/.test(html), false);
  assert.ok(html.includes('<strong>0</strong> / 10'));
});

test('stepper controls start at the first step with Previous disabled', () => {
  for (const name of ['TwoPointersWalkthrough', 'BinarySearchWalkthrough', 'MonotonicStackWalkthrough']) {
    const html = renderComponent(name);
    assert.match(html, /data-dsa-step="-1"[^>]*disabled/, `${name} previous should start disabled`);
    assert.equal(/data-dsa-step="1"[^>]*disabled/.test(html), false, `${name} next should be enabled`);
    assert.match(html, /Step 1 of \d+/, name);
  }
});

test('the complexity chart ships a table fallback alongside the drawing', () => {
  const html = renderComponent('ComplexityGrowthChart');
  assert.ok(html.includes('<details'));
  assert.ok(html.includes('Values as a table'));
  assert.equal((html.match(/class="dsa-chart__line"/g) ?? []).length, 6);
  assert.equal((html.match(/class="dsa-legend__item"/g) ?? []).length, 6);
  // Dash patterns as well as colour.
  assert.ok((html.match(/stroke-dasharray/g) ?? []).length >= 4);
});

test('states that use colour also carry a word or a symbol', () => {
  const feasibility = renderComponent('MonotonicFeasibilityDiagram');
  assert.equal((feasibility.match(/true|false/g) ?? []).length >= 8, true);

  const trie = renderComponent('TrieDiagram');
  assert.ok(trie.includes('■ word'), 'terminal nodes carry a symbol');

  const matrix = renderComponent('MatrixNeighboursDiagram');
  assert.ok(matrix.includes('(-1, 0)'), 'offsets are written out');
});
