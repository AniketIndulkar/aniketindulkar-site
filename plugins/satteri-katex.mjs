// Renders math to KaTeX HTML at build time.
//
// Astro 7's default Markdown processor is Sätteri, which parses `$...$` and
// `$$...$$` into mdast `inlineMath` / `math` nodes when `features.math` is on.
// It stops there, so the TeX still needs rendering.
//
// This runs in the MDAST phase, not HAST, on purpose. In HAST the math has
// already become `<pre><code class="language-math math-display">`, and Astro's
// highlight plugin is registered *ahead* of user hast plugins. Its exclusion for
// math reads `code.data.lang`, which Sätteri does not set on math nodes, so the
// language falls back to "plaintext" and Shiki syntax-highlights every display
// equation into a code block before a hast plugin can see it. MDAST runs first,
// so replacing the nodes here leaves the highlighter nothing to grab.
//
// `rehype-katex` is not usable either way: Sätteri plugins are visitor objects,
// not unified plugins.
//
// Nothing ships to the client; the KaTeX stylesheet is imported by global.css.

import katex from 'katex';
import { defineMdastPlugin } from 'satteri';

// KaTeX emits both a MathML branch (for assistive tech) and an HTML one (what
// you see), and relies on its stylesheet to hide the first. If that stylesheet
// does not apply, every equation renders twice: once as native MathML, once as
// flattened unstyled spans. Pinning the same rules inline makes the page
// correct on its own, so a missing or stale stylesheet costs typography, not
// a duplicate of every formula.
const MATHML_HIDDEN =
  'position:absolute;clip-path:inset(50%);-webkit-clip-path:inset(50%);' +
  'width:1px;height:1px;overflow:hidden;padding:0;border:0';

function hideMathml(html) {
  return html.replaceAll(
    '<span class="katex-mathml">',
    `<span class="katex-mathml" style="${MATHML_HIDDEN}">`,
  );
}

function render(node, ctx, displayMode) {
  let html;
  try {
    html = katex.renderToString(node.value ?? '', {
      displayMode,
      throwOnError: false,
      strict: false,
      // Keeps the MathML branch alongside the HTML one, so screen readers and
      // copy-paste get the equation rather than positioned spans.
      output: 'htmlAndMathml',
    });
    html = hideMathml(html);
  } catch (error) {
    ctx.report({
      message: `KaTeX failed to render: ${error.message}`,
      node,
      severity: 'warning',
    });
    return;
  }

  // A declarative `html` node passes through verbatim. The `{ raw }` escape
  // hatch would re-parse the KaTeX markup as Markdown, which is not wanted.
  ctx.replaceNode(node, { type: 'html', value: html });
}

export const satteriKatex = defineMdastPlugin({
  name: 'satteri-katex',
  math: (node, ctx) => render(node, ctx, true),
  inlineMath: (node, ctx) => render(node, ctx, false),
});
