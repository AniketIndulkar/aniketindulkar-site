// Appendix C, as data. Questions, code, options, correct choice and
// explanation come straight from the article; a test re-parses the Markdown and
// asserts the two still match.
//
// `correct` is an index into `options`. It ships to the browser, because the
// quiz is a self-check and marking it on the client is the point — nothing is
// gated behind the score, and the answer key is published in the article
// anyway. The widget just must not *reveal* it before submission.

export const QUIZ_QUESTIONS = [
  {
    id: 'shared-reference',
    title: 'Shared reference',
    code: 'a = [1,2]\nb = a\nb.append(3)\nprint(a)',
    options: ['[1,2]', '[1,2,3]', 'TypeError'],
    correct: 1,
    explanation: 'Assignment creates a reference to the same list.',
  },
  {
    id: 'floor-division',
    title: 'Floor division',
    code: 'print(-7//3)',
    options: ['-2', '-3', '-2.333...'],
    correct: 1,
    explanation: 'Floor division rounds toward negative infinity.',
  },
  {
    id: 'sorting',
    title: 'Sorting',
    code: 'a = [3,1,2]\nprint(a.sort())',
    options: ['[1,2,3]', '[3,1,2]', 'None'],
    correct: 2,
    explanation: '`sort` mutates the list and returns None.',
  },
  {
    id: 'shared-rows',
    title: 'Shared rows',
    code: 'a = [[0]*2]*2\na[0][0] = 5\nprint(a)',
    options: ['[[5,0],[0,0]]', '[[5,0],[5,0]]', 'TypeError'],
    correct: 1,
    explanation: 'Both rows reference the same inner list.',
  },
  {
    id: 'missing-counter-key',
    title: 'Missing Counter key',
    code: "from collections import Counter\nc = Counter('hello')\nprint(c['z'])",
    options: ['0', 'None', 'KeyError'],
    correct: 0,
    explanation: 'Counter returns zero for missing keys.',
  },
  {
    id: 'range',
    title: 'Range',
    code: 'print(list(range(5,0,-2)))',
    options: ['[5,3,1]', '[5,3,1,0]', '[4,2,0]'],
    correct: 0,
    explanation: 'Range excludes its stop even with a negative step.',
  },
  {
    id: 'xor',
    title: 'XOR',
    code: 'print(5^3)',
    options: ['125', '8', '6'],
    correct: 2,
    explanation: '0101 XOR 0011 = 0110.',
  },
  {
    id: 'negative-slice',
    title: 'Negative slice',
    code: 'a = [1,2,3,4]\nprint(a[-2:])',
    options: ['[1,2]', '[3,4]', '[2,3,4]'],
    correct: 1,
    explanation: 'Index -2 starts at the second-last element.',
  },
  {
    id: 'empty-iterables',
    title: 'Empty iterables',
    code: 'print(all([]),any([]))',
    options: ['False False', 'True True', 'True False'],
    correct: 2,
    explanation: 'No element violates all(), and none satisfies any().',
  },
  {
    id: 'bisect-boundary',
    title: 'Bisect boundary',
    code: 'from bisect import bisect_right\nprint(bisect_right([1,2,2,3],2))',
    options: ['1', '2', '3'],
    correct: 2,
    explanation: 'Bisect right gives the position after equal values.',
  },
];

export const QUIZ_TOTAL = QUIZ_QUESTIONS.length;

/** A, B, C … for the option labels the article uses. */
export function optionLetter(index) {
  return String.fromCharCode(65 + index);
}

/** How many questions carry a selection. */
export function answeredCount(answers) {
  return QUIZ_QUESTIONS.reduce(
    (count, question) => count + (isAnswered(answers, question.id) ? 1 : 0),
    0,
  );
}

function isAnswered(answers, id) {
  const value = answers?.[id];
  return Number.isInteger(value) && value >= 0;
}

/** Checking is only allowed once every question has a selection. */
export function canSubmit(answers) {
  return answeredCount(answers) === QUIZ_TOTAL;
}

/** Score plus per-question marking, used after submission. */
export function gradeQuiz(answers) {
  const questions = QUIZ_QUESTIONS.map((question) => {
    const selected = isAnswered(answers, question.id) ? answers[question.id] : null;
    return {
      id: question.id,
      selected,
      correct: question.correct,
      isCorrect: selected === question.correct,
    };
  });
  return {
    score: questions.filter((question) => question.isCorrect).length,
    total: QUIZ_TOTAL,
    questions,
  };
}

/** A fresh, fully unselected answer map. */
export function emptyAnswers() {
  return Object.fromEntries(QUIZ_QUESTIONS.map((question) => [question.id, null]));
}
