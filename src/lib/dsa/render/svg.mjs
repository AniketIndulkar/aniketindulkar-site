// A small SVG kit for the article's trees, graphs and charts.
//
// Every shape draws with `currentColor` or a `--dsa-*` custom property, so the
// diagrams follow the page's theme instead of baking in a palette. The SVG
// itself is `aria-hidden`, because each figure already carries a written
// equivalent — announcing both would read the diagram twice.

import { attrs, esc, join } from './primitives.mjs';

export function svg({ width, height, body, className = '' }) {
  return join([
    `<svg class="dsa-svg${className ? ` ${className}` : ''}" viewBox="0 0 ${width} ${height}" `,
    `width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" `,
    'xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">',
    body,
    '</svg>',
  ]);
}

/** Arrowhead definition; include once per SVG that uses `arrow()`. */
export function arrowDefs(id = 'dsa-arrow') {
  return join([
    '<defs>',
    `<marker id="${esc(id)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">`,
    '<path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"></path>',
    '</marker>',
    '</defs>',
  ]);
}

export function line(x1, y1, x2, y2, options = {}) {
  const { dashed = false, muted = false, accent = false, arrow = false, markerId = 'dsa-arrow' } =
    options;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="dsa-svg__edge${
    muted ? ' is-muted' : ''
  }${accent ? ' is-accent' : ''}"${attrs({
    'stroke-dasharray': dashed ? '4 4' : undefined,
    'marker-end': arrow ? `url(#${markerId})` : undefined,
  })}></line>`;
}

export function path(d, options = {}) {
  const { accent = false, muted = false, arrow = false, markerId = 'dsa-arrow', dashed = false } =
    options;
  return `<path d="${d}" fill="none" class="dsa-svg__edge${muted ? ' is-muted' : ''}${
    accent ? ' is-accent' : ''
  }"${attrs({
    'marker-end': arrow ? `url(#${markerId})` : undefined,
    'stroke-dasharray': dashed ? '4 4' : undefined,
  })}></path>`;
}

/** A circular node. `state` drives both fill and an outline, never colour alone. */
export function nodeCircle(x, y, label, options = {}) {
  const { r = 19, state = 'default', sub } = options;
  return join([
    `<g class="dsa-svg__node" data-state="${esc(state)}">`,
    `<circle cx="${x}" cy="${y}" r="${r}"></circle>`,
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${esc(label)}</text>`,
    sub
      ? `<text x="${x}" y="${y + r + 13}" text-anchor="middle" class="dsa-svg__sub">${esc(sub)}</text>`
      : '',
    '</g>',
  ]);
}

/** A rectangular cell, for arrays and stack frames drawn in SVG. */
export function nodeRect(x, y, w, h, label, options = {}) {
  const { state = 'default', sub, rx = 5 } = options;
  return join([
    `<g class="dsa-svg__box" data-state="${esc(state)}">`,
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"></rect>`,
    `<text x="${x + w / 2}" y="${y + h / 2}" text-anchor="middle" dominant-baseline="central">${esc(
      label,
    )}</text>`,
    sub
      ? `<text x="${x + w / 2}" y="${y + h + 13}" text-anchor="middle" class="dsa-svg__sub">${esc(
          sub,
        )}</text>`
      : '',
    '</g>',
  ]);
}

export function label(x, y, text, options = {}) {
  const { anchor = 'middle', muted = false, accent = false, size } = options;
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" class="dsa-svg__label${
    muted ? ' is-muted' : ''
  }${accent ? ' is-accent' : ''}"${attrs({ 'font-size': size })}>${esc(text)}</text>`;
}
