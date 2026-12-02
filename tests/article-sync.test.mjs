// The article is the canonical source. Three widgets re-render Markdown that
// follows their marker, so these tests re-parse the prose and assert the data
// modules still agree with it — editing one without the other fails here rather
// than shipping a widget that disagrees with the article it replaced.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { COMPONENT_NAMES, componentKind } from '../src/lib/dsa/render/registry.mjs';
import { PRACTICE_GROUPS } from '../src/lib/dsa/logic/practice.mjs';
import { QUIZ_QUESTIONS, optionLetter } from '../src/lib/dsa/logic/quiz.mjs';
import { SUBMISSION_ITEMS } from '../src/lib/dsa/logic/submission.mjs';

const ARTICLE = readFileSync(
  new URL('../src/content/writing/python-for-dsa.md', import.meta.url),
  'utf8',
);

const markerNames = [...ARTICLE.matchAll(/<!--\s*COMPONENT:\s*([A-Za-z][A-Za-z0-9]*)/g)].map(
  (match) => match[1],
);

test('the article still carries all thirty-four component markers', () => {
  assert.equal(markerNames.length, 34);
  assert.equal(new Set(markerNames).size, 34, 'no marker appears twice');
});

test('every marker has a renderer or a wrapper', () => {
  for (const name of markerNames) {
    assert.notEqual(componentKind(name), 'unknown', `no implementation for ${name}`);
  }
});

test('every implemented component is actually placed in the article', () => {
  const placed = new Set(markerNames);
  for (const name of COMPONENT_NAMES) {
    assert.ok(placed.has(name), `${name} is implemented but never placed`);
  }
});

test('all sixty-three numbered topics and four appendices are present', () => {
  const topics = [...ARTICLE.matchAll(/^## (\d+)\. /gm)].map((match) => Number(match[1]));
  assert.deepEqual(
    topics,
    Array.from({ length: 63 }, (_, i) => i + 1),
  );

  for (const appendix of ['A: Practice problems', 'B: Seven-day refresher plan', 'C: Syntax challenge', 'D: Before submitting']) {
    assert.ok(ARTICLE.includes(`# Appendix ${appendix}`), appendix);
  }
  for (let part = 1; part <= 6; part += 1) {
    assert.ok(new RegExp(`^# Part ${part}: `, 'm').test(ARTICLE), `Part ${part}`);
  }
});

test('the practice data matches the tables in Appendix A', () => {
  // Each group is a `### Title` followed by a GFM table of five rows.
  const section = ARTICLE.slice(
    ARTICLE.indexOf('# Appendix A: Practice problems'),
    ARTICLE.indexOf('# Appendix B:'),
  );

  const parsed = [];
  const groupPattern = /^### (.+)$/gm;
  const headings = [...section.matchAll(groupPattern)];

  for (const [index, heading] of headings.entries()) {
    const from = heading.index + heading[0].length;
    const to = index + 1 < headings.length ? headings[index + 1].index : section.length;
    const rows = [...section.slice(from, to).matchAll(/^\|\s*(\d+)\s*\|\s*(.+?)\s*\|\s*(\w+)\s*\|$/gm)];
    parsed.push({
      title: heading[1].trim(),
      problems: rows.map(([, id, title, difficulty]) => ({ id, title, difficulty })),
    });
  }

  assert.equal(parsed.length, 8, 'eight groups in the prose');
  assert.deepEqual(
    parsed.map((group) => group.title),
    PRACTICE_GROUPS.map((group) => group.title),
  );

  for (const [index, group] of PRACTICE_GROUPS.entries()) {
    assert.deepEqual(parsed[index].problems, group.problems, group.title);
  }
});

test('the quiz data matches the questions in Appendix C', () => {
  const section = ARTICLE.slice(
    ARTICLE.indexOf('# Appendix C: Syntax challenge'),
    ARTICLE.indexOf('# Appendix D:'),
  );

  const blocks = [
    ...section.matchAll(
      /^### (\d+)\. (.+)\n+```python\n([\s\S]*?)\n```\n+(A\..+)$/gm,
    ),
  ];
  assert.equal(blocks.length, 10, 'ten questions in the prose');

  // Answer key rows: | n | B | Explanation. |
  const keyRows = [...section.matchAll(/^\|\s*(\d+)\s*\|\s*([ABC])\s*\|\s*(.+?)\s*\|$/gm)];
  assert.equal(keyRows.length, 10, 'ten answer-key rows');

  for (const [index, question] of QUIZ_QUESTIONS.entries()) {
    const [, number, title, code, optionLine] = blocks[index];
    assert.equal(Number(number), index + 1);
    assert.equal(title.trim(), question.title, `title of question ${number}`);
    assert.equal(code, question.code, `code of question ${number}`);

    // `A. \`x\` · B. \`y\` · C. \`z\``
    const options = optionLine
      .split('·')
      .map((part) => part.trim().replace(/^[ABC]\.\s*/, '').replace(/^`|`$/g, ''));
    assert.deepEqual(options, question.options, `options of question ${number}`);

    const [, keyNumber, keyLetter, explanation] = keyRows[index];
    assert.equal(Number(keyNumber), index + 1);
    assert.equal(keyLetter, optionLetter(question.correct), `answer letter for ${number}`);
    assert.equal(explanation, question.explanation, `explanation for ${number}`);
  }
});

test('the submission items match the list in Appendix D', () => {
  const section = ARTICLE.slice(ARTICLE.indexOf('# Appendix D: Before submitting'));
  const items = [...section.matchAll(/^- \[ \] (.+)$/gm)].map((match) => match[1].trim());
  assert.deepEqual(items, SUBMISSION_ITEMS);
});

test('the Kotlin comparison marker is followed by exactly two code blocks', () => {
  const after = ARTICLE.slice(ARTICLE.indexOf('<!-- COMPONENT: KotlinPythonComparison'));
  const upToNextHeading = after.slice(0, after.search(/^#{1,3} /m) === -1 ? undefined : after.search(/^#{1,3} /m));
  const languages = [...upToNextHeading.matchAll(/^```(\w+)$/gm)].map((match) => match[1]);
  assert.deepEqual(languages, ['kotlin', 'python']);
});

test('the imports marker is followed by one Python code block', () => {
  const after = ARTICLE.slice(ARTICLE.indexOf('<!-- COMPONENT: CopyImports'));
  const fence = after.match(/```(\w+)\n([\s\S]*?)\n```/);
  assert.equal(fence[1], 'python');
  assert.match(fence[2], /^from collections import Counter, defaultdict, deque$/m);
});

test('the developer appendix is still in the source, to be stripped at build time', () => {
  assert.ok(ARTICLE.includes('BLOG DEVELOPER APPENDIX'));
  assert.ok(ARTICLE.includes('BLOG IMPLEMENTATION NOTES'));
});
