// The Sätteri MDAST plugin: marker replacement, comment stripping, the two
// wrapping behaviours, and the absorbing behaviour.

import test from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml } from 'satteri';

import { satteriDsa } from '../plugins/satteri-dsa.mjs';

const compile = async (markdown) => {
  const result = markdownToHtml(markdown, {
    mdastPlugins: [satteriDsa],
    features: { gfm: true },
  });
  return typeof result === 'string' ? result : result.html;
};

test('a marker becomes the component it names', async () => {
  const html = await compile(`Before.

<!-- COMPONENT: HeapDiagram
Type: static tree and array representation.
Array [1,3,2,7,5,8,4].
-->

After.`);

  assert.ok(html.includes('data-dsa="HeapDiagram"'));
  assert.ok(html.includes('<p>Before.</p>'));
  assert.ok(html.includes('<p>After.</p>'));
  assert.equal(html.includes('COMPONENT:'), false);
  assert.equal(html.includes('Type: static'), false);
});

test('developer comments are removed from the output', async () => {
  const html = await compile(`<!-- COMPONENT: HeapDiagram -->

<!-- BLOG DEVELOPER APPENDIX
Do not display to readers.
-->

Body.`);

  assert.equal(html.includes('DEVELOPER APPENDIX'), false);
  assert.equal(html.includes('Do not display'), false);
  assert.equal(html.includes('<!--'), false);
  assert.ok(html.includes('<p>Body.</p>'));
});

test('a document with no marker is left completely alone', async () => {
  const source = `<!-- an ordinary note -->

Body.`;
  const html = await compile(source);
  assert.ok(html.includes('<!-- an ordinary note -->'), 'comments elsewhere survive');
  assert.ok(html.includes('<p>Body.</p>'));
});

test('the Kotlin comparison wraps the two code blocks that follow it', async () => {
  const html = await compile(`<!-- COMPONENT: KotlinPythonComparison -->

\`\`\`kotlin
val x = 10
\`\`\`

\`\`\`python
x = 10
\`\`\`

Tail.`);

  assert.ok(html.includes('data-dsa="KotlinPythonComparison"'));
  assert.equal((html.match(/class="dsa-sxs__col"/g) ?? []).length, 2);
  assert.ok(html.includes('val x = 10'), 'Kotlin is still visible');
  assert.ok(html.includes('x = 10'), 'Python is still visible');
  // Both blocks stay real code nodes, so the site's highlighter still sees them.
  assert.equal((html.match(/<pre>/g) ?? []).length, 2);
  assert.ok(html.indexOf('</figure>') < html.indexOf('<p>Tail.</p>'), 'the wrapper closes before the next paragraph');
});

test('the imports marker wraps one code block and adds a copy button', async () => {
  const html = await compile(`<!-- COMPONENT: CopyImports -->

\`\`\`python
from collections import Counter
\`\`\`

Tail.`);

  assert.ok(html.includes('class="dsa-copyblock"'));
  assert.ok(html.includes('data-dsa-action="copy-imports"'));
  assert.ok(html.includes('from collections import Counter'));
  assert.ok(html.indexOf('</div>') < html.indexOf('<p>Tail.</p>'));
});

test('a wrapping marker without its code block reports instead of corrupting the page', async () => {
  const html = await compile(`<!-- COMPONENT: CopyImports -->

Just a paragraph.`);

  assert.equal(html.includes('dsa-copyblock'), false);
  assert.equal(html.includes('COMPONENT:'), false);
  assert.ok(html.includes('<p>Just a paragraph.</p>'));
});

test('an absorbing marker replaces the Markdown it supersedes, up to the next rule', async () => {
  const html = await compile(`Lead in:

<!-- COMPONENT: SubmissionChecklist -->

- [ ] Have I handled an empty input?
- [ ] Can I explain the time and space complexity?

---

Kept.`);

  assert.ok(html.includes('data-dsa-submission="0"'));
  assert.equal(html.includes('<li>Have I handled an empty input?'), false);
  assert.ok(html.includes('<p>Lead in:</p>'), 'the lead-in paragraph survives');
  assert.ok(html.includes('<p>Kept.</p>'), 'content after the rule survives');
  assert.ok(html.includes('<hr'), 'the rule itself survives');
});

test('an absorbing marker stops at the next part heading', async () => {
  const html = await compile(`<!-- COMPONENT: SubmissionChecklist -->

- [ ] Have I handled an empty input?

## Next topic

Kept.`);

  assert.ok(html.includes('data-dsa-submission="0"'));
  assert.equal(html.includes('<li>Have I handled an empty input?'), false);
  assert.ok(html.includes('Next topic'));
  assert.ok(html.includes('<p>Kept.</p>'));
});

test('an unknown marker is dropped rather than printed', async () => {
  const html = await compile(`<!-- COMPONENT: SomethingElse
Type: whatever.
-->

Body.`);

  assert.equal(html.includes('SomethingElse'), false);
  assert.equal(html.includes('COMPONENT:'), false);
  assert.ok(html.includes('<p>Body.</p>'));
});

test('several markers in one document are all replaced', async () => {
  const html = await compile(`<!-- COMPONENT: HeapDiagram -->

<!-- COMPONENT: TrieDiagram -->

<!-- COMPONENT: SlicePlayground -->`);

  for (const name of ['HeapDiagram', 'TrieDiagram', 'SlicePlayground']) {
    assert.ok(html.includes(`data-dsa="${name}"`), name);
  }
});
