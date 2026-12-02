// Quiz scoring and the state transitions around submission.

import test from 'node:test';
import assert from 'node:assert/strict';

import {
  QUIZ_QUESTIONS,
  QUIZ_TOTAL,
  answeredCount,
  canSubmit,
  emptyAnswers,
  gradeQuiz,
  optionLetter,
} from '../src/lib/dsa/logic/quiz.mjs';

const allCorrect = () =>
  Object.fromEntries(QUIZ_QUESTIONS.map((question) => [question.id, question.correct]));

const allWrong = () =>
  Object.fromEntries(
    QUIZ_QUESTIONS.map((question) => [
      question.id,
      question.options.findIndex((_option, index) => index !== question.correct),
    ]),
  );

test('there are ten questions, each with three options and a valid answer', () => {
  assert.equal(QUIZ_TOTAL, 10);
  assert.equal(QUIZ_QUESTIONS.length, 10);
  assert.equal(new Set(QUIZ_QUESTIONS.map((q) => q.id)).size, 10);
  for (const question of QUIZ_QUESTIONS) {
    assert.equal(question.options.length, 3, question.id);
    assert.ok(Number.isInteger(question.correct), question.id);
    assert.ok(question.correct >= 0 && question.correct < question.options.length, question.id);
    assert.ok(question.code.length > 0, question.id);
    assert.ok(question.explanation.length > 0, question.id);
  }
});

test('all correct scores ten and all wrong scores zero', () => {
  assert.equal(gradeQuiz(allCorrect()).score, 10);
  assert.equal(gradeQuiz(allWrong()).score, 0);
  assert.equal(gradeQuiz(allCorrect()).total, 10);
});

test('a partial answer set scores only what was right', () => {
  const answers = { ...allWrong() };
  answers[QUIZ_QUESTIONS[0].id] = QUIZ_QUESTIONS[0].correct;
  answers[QUIZ_QUESTIONS[4].id] = QUIZ_QUESTIONS[4].correct;
  const grade = gradeQuiz(answers);
  assert.equal(grade.score, 2);
  assert.equal(grade.questions.filter((q) => q.isCorrect).length, 2);
});

test('an unanswered question is never counted as correct', () => {
  const grade = gradeQuiz(emptyAnswers());
  assert.equal(grade.score, 0);
  for (const question of grade.questions) {
    assert.equal(question.selected, null);
    assert.equal(question.isCorrect, false);
  }
});

test('checking is blocked until every question is answered', () => {
  const answers = emptyAnswers();
  assert.equal(answeredCount(answers), 0);
  assert.equal(canSubmit(answers), false);

  for (const [index, question] of QUIZ_QUESTIONS.entries()) {
    answers[question.id] = 0;
    assert.equal(answeredCount(answers), index + 1);
    assert.equal(canSubmit(answers), index === QUIZ_QUESTIONS.length - 1);
  }
});

test('changing an answer before submission replaces the selection', () => {
  const answers = emptyAnswers();
  const first = QUIZ_QUESTIONS[0];
  answers[first.id] = 0;
  assert.equal(answeredCount(answers), 1);
  answers[first.id] = 2;
  assert.equal(answeredCount(answers), 1, 'still one answered, not two');
  assert.equal(gradeQuiz(answers).questions[0].selected, 2);
});

test('resetting clears every selection and the score with it', () => {
  const answers = emptyAnswers();
  assert.equal(Object.keys(answers).length, 10);
  assert.ok(Object.values(answers).every((value) => value === null));
  assert.equal(answeredCount(answers), 0);
  assert.equal(gradeQuiz(answers).score, 0);
  assert.equal(canSubmit(answers), false);
});

test('a malformed answer map is treated as unanswered', () => {
  assert.equal(answeredCount({}), 0);
  assert.equal(answeredCount(undefined), 0);
  assert.equal(answeredCount({ [QUIZ_QUESTIONS[0].id]: -1 }), 0);
  assert.equal(answeredCount({ [QUIZ_QUESTIONS[0].id]: 'A' }), 0);
  assert.equal(answeredCount({ [QUIZ_QUESTIONS[0].id]: 1.5 }), 0);
});

test('option letters follow the article', () => {
  assert.equal(optionLetter(0), 'A');
  assert.equal(optionLetter(1), 'B');
  assert.equal(optionLetter(2), 'C');
});
