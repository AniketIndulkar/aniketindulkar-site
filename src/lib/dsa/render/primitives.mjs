// Markup primitives shared by every build-time component renderer.
//
// Each renderer returns an HTML string that is spliced into the article at its
// COMPONENT marker. The string is the component's *default state*, which means
// it doubles as the no-JavaScript fallback: the browser script only attaches
// listeners to nodes that are already in the document.

/** Escape text for a text node or a double-quoted attribute. */
export function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/** Drop falsy entries and join, so conditional markup stays readable. */
export function join(parts) {
  return parts.filter(Boolean).join('');
}

export function attrs(map) {
  return Object.entries(map)
    .filter(([, value]) => value !== undefined && value !== null && value !== false)
    .map(([key, value]) => (value === true ? ` ${key}` : ` ${key}="${esc(value)}"`))
    .join('');
}

/** Text for assistive technology only — the diagrams' accessible equivalents. */
export function srOnly(text) {
  return `<p class="visually-hidden">${esc(text)}</p>`;
}

/**
 * The article's existing figure convention, with a `data-dsa` hook the browser
 * script uses to find the component it owns.
 */
export function figure({ name, id, title, body, caption, description, interactive = false }) {
  return join([
    `<figure class="article-diagram dsa-figure${interactive ? ' dsa-figure--interactive' : ''}"${attrs(
      { id, 'data-dsa': name },
    )}>`,
    title ? `<p class="dsa-figure__title">${esc(title)}</p>` : '',
    description ? srOnly(description) : '',
    `<div class="dsa-figure__body">${body}</div>`,
    caption ? `<figcaption>${caption}</figcaption>` : '',
    '</figure>',
  ]);
}

/** A labelled key/value pill row, used for sums, counts and expressions. */
export function readouts(items) {
  return join([
    '<dl class="dsa-readouts">',
    ...items.map(
      ({ label, value, id, live }) =>
        `<div class="dsa-readout"><dt>${esc(label)}</dt><dd${attrs({
          id,
          'data-dsa-readout': id,
          'aria-live': live ? 'polite' : undefined,
        })}>${value}</dd></div>`,
    ),
    '</dl>',
  ]);
}

/**
 * A row of array cells.
 *
 * `states` maps an index to one of `selected`, `faded`, `current`, so the
 * diagrams never rely on colour alone — each state also carries a `data-state`
 * the stylesheet pairs with an outline or a marker character.
 */
export function cells(values, options = {}) {
  const {
    states = {},
    indexLabels = true,
    negativeIndices = false,
    pointers = {},
    name = 'nums',
    compact = false,
  } = options;

  const pointerFor = (index) =>
    Object.entries(pointers)
      .filter(([, at]) => at === index)
      .map(([label]) => label);

  return join([
    `<div class="dsa-cells${compact ? ' dsa-cells--compact' : ''}" role="group" aria-label="${esc(
      `${name} contents`,
    )}">`,
    ...values.map((value, index) => {
      const marks = pointerFor(index);
      return join([
        `<div class="dsa-cell"${attrs({ 'data-state': states[index] ?? 'default' })}>`,
        marks.length
          ? `<span class="dsa-cell__pointer">${marks.map((mark) => `<b>${esc(mark)}</b>`).join('')}</span>`
          : '<span class="dsa-cell__pointer"></span>',
        `<span class="dsa-cell__value">${esc(value)}</span>`,
        indexLabels ? `<span class="dsa-cell__index">${index}</span>` : '',
        negativeIndices
          ? `<span class="dsa-cell__index dsa-cell__index--negative">${index - values.length}</span>`
          : '',
        '</div>',
      ]);
    }),
    '</div>',
  ]);
}

/** A plain data table, for the text fallbacks the markers ask for. */
export function table(headers, rows, options = {}) {
  const { caption, className = '' } = options;
  return join([
    `<table class="dsa-table${className ? ` ${className}` : ''}">`,
    caption ? `<caption>${esc(caption)}</caption>` : '',
    '<thead><tr>',
    ...headers.map((header) => `<th scope="col">${header}</th>`),
    '</tr></thead><tbody>',
    ...rows.map(
      (row) =>
        `<tr>${row.map((cell, index) => (index === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`)).join('')}</tr>`,
    ),
    '</tbody></table>',
  ]);
}

/** Previous / Next controls. Bounds are reflected in `disabled`, not only CSS. */
export function stepperControls({ total, index = 0, label }) {
  return join([
    `<div class="dsa-stepper" data-dsa-stepper data-total="${total}" data-index="${index}">`,
    `<button type="button" class="dsa-button" data-dsa-step="-1"${attrs({
      disabled: index <= 0,
    })} aria-label="Previous step">← Previous</button>`,
    `<p class="dsa-stepper__count" data-dsa-step-label aria-live="polite">${esc(label)}</p>`,
    `<button type="button" class="dsa-button" data-dsa-step="1"${attrs({
      disabled: index >= total - 1,
    })} aria-label="Next step">Next →</button>`,
    '</div>',
  ]);
}

/** A labelled range input. Native, so it is keyboard operable for free. */
export function slider({ id, label, min, max, value, step = 1, suffix = '' }) {
  return join([
    '<div class="dsa-control">',
    `<label class="dsa-control__label" for="${esc(id)}">${esc(label)}</label>`,
    `<input class="dsa-control__range" type="range" id="${esc(id)}" data-dsa-input="${esc(id)}" min="${min}" max="${max}" step="${step}" value="${value}">`,
    `<output class="dsa-control__value" for="${esc(id)}" data-dsa-output="${esc(id)}">${esc(value)}${esc(suffix)}</output>`,
    '</div>',
  ]);
}

/** A radio group styled as segmented buttons. */
export function segmented({ name, label, options, value }) {
  return join([
    `<fieldset class="dsa-segmented" data-dsa-segmented="${esc(name)}">`,
    `<legend class="dsa-control__label">${esc(label)}</legend>`,
    '<div class="dsa-segmented__options">',
    ...options.map((option, index) => {
      const id = `${name}-${index}`;
      return join([
        `<input type="radio" id="${esc(id)}" name="${esc(name)}" value="${esc(option.value)}"${attrs({
          checked: option.value === value,
        })}>`,
        `<label for="${esc(id)}">${esc(option.label)}</label>`,
      ]);
    }),
    '</div></fieldset>',
  ]);
}

/** Inline code, pre-escaped. */
export function code(value) {
  return `<code>${esc(value)}</code>`;
}

/** A monospace block for component-owned snippets (quiz questions). */
export function pre(value, language = 'python') {
  return `<pre class="dsa-pre" data-language="${esc(language)}"><code>${esc(value)}</code></pre>`;
}

/** Progress bar with an explicit numeric label beside it. */
export function progressBar({ id, value, max, label }) {
  return join([
    '<div class="dsa-progress">',
    `<div class="dsa-progress__track" role="progressbar" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}" aria-label="${esc(label)}"${attrs(
      { 'data-dsa-progress': id },
    )}>`,
    `<span class="dsa-progress__fill" style="width:${max === 0 ? 0 : (value / max) * 100}%"></span>`,
    '</div></div>',
  ]);
}
