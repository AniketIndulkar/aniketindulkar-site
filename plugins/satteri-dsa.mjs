// Turns the article's `<!-- COMPONENT: Name … -->` markers into real markup, and
// strips every other HTML comment so developer notes never reach the page.
//
// Why MDAST rather than HAST: Astro registers its Shiki highlighter ahead of
// user HAST plugins, so anything still shaped like a code node by then has
// already been highlighted. Replacing markers in MDAST also means the raw HTML
// this plugin emits passes through untouched, while the article's own fenced
// code blocks still get highlighted normally.
//
// Only documents that actually carry a COMPONENT marker are touched. Every
// other article keeps the default behaviour, its HTML comments included, so
// adding this plugin changes nothing for the rest of the site.

import { defineMdastPlugin } from 'satteri';
import {
  componentKind,
  renderComponent,
  wrappedBlockCount,
  wrapperParts,
} from '../src/lib/dsa/render/registry.mjs';

const MARKER = /^<!--\s*COMPONENT:\s*([A-Za-z][A-Za-z0-9]*)/;
const COMMENT = /^<!--/;

function html(value) {
  return { type: 'html', value };
}

/** Nodes an `absorb` component takes over: up to the next rule or part heading. */
function absorbRange(children, from) {
  let end = from;
  while (end < children.length) {
    const node = children[end];
    if (node.type === 'thematicBreak') break;
    if (node.type === 'heading' && (node.depth ?? 6) <= 2) break;
    end += 1;
  }
  return end;
}

export const satteriDsa = defineMdastPlugin({
  name: 'satteri-dsa',

  after(root, ctx) {
    const children = root.children ?? [];

    // Opt in by content: a document with no COMPONENT marker is left exactly as
    // it is, comments and all.
    const hasMarker = children.some(
      (node) => node.type === 'html' && MARKER.test(node.value ?? ''),
    );
    if (!hasMarker) return;

    for (let index = 0; index < children.length; index += 1) {
      const node = children[index];
      if (node.type !== 'html') continue;

      const value = node.value ?? '';
      const match = MARKER.exec(value);

      if (!match) {
        // Any other HTML comment is a developer note: drop it from the output.
        if (COMMENT.test(value.trimStart())) ctx.removeNode(node);
        continue;
      }

      const name = match[1];
      const kind = componentKind(name);

      if (kind === 'unknown') {
        ctx.report({
          message: `Unknown DSA component marker: ${name}`,
          node,
          severity: 'error',
        });
        ctx.removeNode(node);
        continue;
      }

      if (kind === 'wrap') {
        const parts = wrapperParts(name);
        const wanted = wrappedBlockCount(name);
        const blocks = [];
        for (let i = index + 1; i < children.length && blocks.length < wanted; i += 1) {
          if (children[i].type === 'code') blocks.push(children[i]);
          else if (children[i].type === 'heading' || children[i].type === 'thematicBreak') break;
        }

        if (blocks.length !== wanted) {
          ctx.report({
            message: `${name} expected ${wanted} following code block(s), found ${blocks.length}`,
            node,
            severity: 'error',
          });
          ctx.removeNode(node);
          continue;
        }

        ctx.replaceNode(node, html(parts.open));
        if (parts.between) ctx.insertAfter(blocks[0], html(parts.between));
        ctx.insertAfter(blocks[blocks.length - 1], html(parts.close));
        continue;
      }

      const rendered = renderComponent(name);
      if (rendered === null) {
        ctx.report({ message: `No renderer for ${name}`, node, severity: 'error' });
        ctx.removeNode(node);
        continue;
      }

      ctx.replaceNode(node, html(rendered));

      if (kind === 'absorb') {
        const end = absorbRange(children, index + 1);
        for (let i = index + 1; i < end; i += 1) ctx.removeNode(children[i]);
        index = end - 1;
      }
    }
  },
});
