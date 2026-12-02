// Marker name → renderer, plus the two non-standard placement behaviours.
//
// `replace` components stand alone: the marker becomes the component.
// `absorb` components contain the Markdown that follows them, so that Markdown
//   is removed rather than left on the page twice. The widget renders the same
//   content, and a test asserts the data modules still match the prose.
// `wrap` components surround the fenced code blocks that follow, which keeps
//   Shiki highlighting and the article's own code styling intact.

import * as structures from './static-structures.mjs';
import * as algorithms from './static-algorithms.mjs';
import * as semantics from './static-semantics.mjs';
import * as interactive from './interactive.mjs';

const RENDERERS = {
  ...structures,
  ...algorithms,
  ...semantics,
  SlicePlayground: interactive.SlicePlayground,
  BisectBoundaryExplorer: interactive.BisectBoundaryExplorer,
  BitwiseCalculator: interactive.BitwiseCalculator,
  TwoPointersWalkthrough: interactive.TwoPointersWalkthrough,
  SlidingWindowExplorer: interactive.SlidingWindowExplorer,
  BinarySearchWalkthrough: interactive.BinarySearchWalkthrough,
  TraversalExplorer: interactive.TraversalExplorer,
  MonotonicStackWalkthrough: interactive.MonotonicStackWalkthrough,
  PracticeChecklist: interactive.PracticeChecklist,
  SyntaxQuiz: interactive.SyntaxQuiz,
  SubmissionChecklist: interactive.SubmissionChecklist,
};

/** Components whose own markup supersedes the Markdown that follows them. */
const ABSORBING = new Set(['PracticeChecklist', 'SyntaxQuiz', 'SubmissionChecklist']);

/** Components that wrap following code blocks: name → how many blocks. */
const WRAPPING = { KotlinPythonComparison: 2, CopyImports: 1 };

export const COMPONENT_NAMES = [
  ...Object.keys(RENDERERS),
  ...Object.keys(WRAPPING).filter((name) => !(name in RENDERERS)),
];

export function componentKind(name) {
  if (name in WRAPPING) return 'wrap';
  if (ABSORBING.has(name)) return 'absorb';
  if (name in RENDERERS) return 'replace';
  return 'unknown';
}

export function renderComponent(name) {
  const renderer = RENDERERS[name];
  return renderer ? renderer() : null;
}

export function wrappedBlockCount(name) {
  return WRAPPING[name] ?? 0;
}

/** Opening and closing raw HTML for a `wrap` component. */
export function wrapperParts(name) {
  if (name === 'KotlinPythonComparison') {
    return {
      open:
        '<figure class="article-diagram dsa-figure" data-dsa="KotlinPythonComparison">' +
        '<p class="dsa-figure__title">The same loops and functions in both languages</p>' +
        '<div class="dsa-sxs">' +
        '<section class="dsa-sxs__col"><h4 class="dsa-sxs__lang">Kotlin</h4>',
      between: '</section><section class="dsa-sxs__col"><h4 class="dsa-sxs__lang">Python</h4>',
      close:
        '</section></div>' +
        '<figcaption>Both languages stay visible at every width; below roughly 48rem the columns stack rather than shrink.</figcaption>' +
        '</figure>',
    };
  }

  if (name === 'CopyImports') {
    return {
      open:
        '<div class="dsa-copyblock" data-dsa="CopyImports">' +
        '<div class="dsa-copyblock__bar">' +
        '<p class="dsa-copyblock__title">Essential DSA imports</p>' +
        '<button type="button" class="dsa-button dsa-button--small" data-dsa-action="copy-imports">Copy all</button>' +
        '<p class="dsa-status" data-dsa-readout="copy-imports-status" aria-live="polite"></p>' +
        '</div>',
      between: '',
      close: '</div>',
    };
  }

  return null;
}
