// Browser behaviour for the Python-for-DSA article components.
//
// The markup already exists: plugins/satteri-dsa.mjs renders every widget at
// build time in its documented default state, so the article is complete and
// correct with scripting disabled. This module only attaches listeners and
// re-renders the `data-dsa-slot` regions, calling the same view functions the
// build called — one implementation of each view, not a server copy and a
// client copy.
//
// Loaded by src/components/DsaInteractive.astro, which the article route
// renders only when the post carries COMPONENT markers.

import {
  BITWISE_DEFAULTS,
  SLICE_DEFAULTS,
  TRAVERSAL_DEFAULTS,
  binarySearchView,
  bisectView,
  bitwiseView,
  monotonicView,
  practiceSummaryView,
  quizSummaryView,
  sliceView,
  submissionSummaryView,
  traversalView,
  twoPointersView,
  windowView,
} from '../lib/dsa/render/interactive.mjs';
import { atFirst, atLast, stepAdvance, stepLabel } from '../lib/dsa/logic/stepper.mjs';
import { twoPointersSteps } from '../lib/dsa/logic/two-pointers.mjs';
import { binarySearchSteps } from '../lib/dsa/logic/binary-search.mjs';
import { monotonicStackSteps } from '../lib/dsa/logic/monotonic-stack.mjs';
import { maxStart } from '../lib/dsa/logic/sliding-window.mjs';
import { traversalOrder } from '../lib/dsa/logic/traversal.mjs';
import {
  PRACTICE_STORAGE_KEY,
  practiceProgress,
  practiceProgressMarkdown,
  sanitiseCompleted,
} from '../lib/dsa/logic/practice.mjs';
import {
  QUIZ_QUESTIONS,
  answeredCount,
  canSubmit,
  emptyAnswers,
  gradeQuiz,
  optionLetter,
} from '../lib/dsa/logic/quiz.mjs';
import { submissionProgress } from '../lib/dsa/logic/submission.mjs';

type SliceBound = number | null;
type QuizAnswers = Record<string, number | null>;

const article = document.querySelector<HTMLElement>('.prose');

if (article) {
  // Lets the stylesheet distinguish an enhanced page from a static one.
  document.documentElement.classList.add('dsa-js');

  /* -- helpers ----------------------------------------------------------- */

  const slot = (name: string) => article.querySelector<HTMLElement>(`[data-dsa-slot="${name}"]`);
  const field = <T extends HTMLElement>(name: string) =>
    article.querySelector<T>(`[data-dsa-input="${name}"]`);
  const readout = (name: string) =>
    article.querySelector<HTMLElement>(`[data-dsa-readout="${name}"]`);
  const action = (name: string) =>
    article.querySelector<HTMLButtonElement>(`[data-dsa-action="${name}"]`);

  /** Replace a slot's contents, leaving the rest of the figure alone. */
  const paint = (name: string, html: string) => {
    const target = slot(name);
    if (target) target.innerHTML = html;
  };

  /** Keep a range input's visible `<output>` in step with its value. */
  const syncOutput = (element: HTMLInputElement) => {
    const name = element.dataset.dsaInput;
    if (!name) return;
    const out = article.querySelector<HTMLElement>(`[data-dsa-output="${name}"]`);
    if (out) out.textContent = element.value;
  };

  const onRange = (name: string, handler: (element: HTMLInputElement) => void) => {
    const element = field<HTMLInputElement>(name);
    if (!element) return;
    element.addEventListener('input', () => {
      syncOutput(element);
      handler(element);
    });
  };

  const onClick = (name: string, handler: (event: MouseEvent) => void) => {
    action(name)?.addEventListener('click', handler);
  };

  const onRadioGroup = (name: string, handler: (value: string) => void) => {
    for (const radio of article.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)) {
      radio.addEventListener('change', () => {
        if (radio.checked) handler(radio.value);
      });
    }
  };

  /**
   * Wire one Previous/Next stepper. `render` receives the new index; bounds are
   * enforced by `stepAdvance` and reflected in the buttons' `disabled`, so the
   * controls can never describe a state the walkthrough does not have.
   */
  const wireStepper = (figureName: string, total: number, render: (index: number) => void) => {
    const root = article.querySelector<HTMLElement>(
      `[data-dsa="${figureName}"] [data-dsa-stepper]`,
    );
    if (!root) return;

    const label = root.querySelector<HTMLElement>('[data-dsa-step-label]');
    const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-dsa-step]')];

    const apply = (next: number) => {
      root.dataset.index = String(next);
      if (label) label.textContent = stepLabel(next, total);
      for (const button of buttons) {
        const delta = Number(button.dataset.dsaStep);
        button.disabled = delta < 0 ? atFirst(next, total) : atLast(next, total);
      }
      render(next);
    };

    for (const button of buttons) {
      button.addEventListener('click', () => {
        const current = Number(root.dataset.index) || 0;
        apply(stepAdvance(current, total, Number(button.dataset.dsaStep)));
      });
    }

    apply(Number(root.dataset.index) || 0);
  };

  /**
   * Copy text and report what actually happened.
   *
   * The Clipboard API rejects on a denied permission and is absent outside a
   * secure context, so the failure path is not hypothetical. On failure the
   * source text is selected instead, so a manual copy still works.
   */
  const copyText = async (
    text: string,
    status: HTMLElement | null,
    successMessage: string,
    fallbackNode?: Node | null,
  ): Promise<boolean> => {
    const say = (message: string) => {
      if (status) status.textContent = message;
    };

    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      say(successMessage);
      return true;
    } catch {
      if (fallbackNode) {
        const range = document.createRange();
        range.selectNodeContents(fallbackNode);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        say('Copying was blocked. The text is selected — press Ctrl/Cmd + C.');
      } else {
        say('Copying was blocked by the browser. Select the text and copy it manually.');
      }
      return false;
    }
  };

  /* -- 1. SlicePlayground ------------------------------------------------ */

  {
    const state: { start: SliceBound; stop: SliceBound; step: number } = { ...SLICE_DEFAULTS };
    const parseBound = (value: string): SliceBound => (value === '' ? null : Number(value));
    const render = () => paint('slice', sliceView(state));

    const setControls = () => {
      const start = field<HTMLSelectElement>('slice-start');
      const stop = field<HTMLSelectElement>('slice-stop');
      const step = field<HTMLSelectElement>('slice-step');
      if (start) start.value = state.start === null ? '' : String(state.start);
      if (stop) stop.value = state.stop === null ? '' : String(state.stop);
      if (step) step.value = String(state.step);
    };

    for (const [name, key] of [
      ['slice-start', 'start'],
      ['slice-stop', 'stop'],
    ] as const) {
      const element = field<HTMLSelectElement>(name);
      element?.addEventListener('change', () => {
        state[key] = parseBound(element.value);
        render();
      });
    }

    const stepSelect = field<HTMLSelectElement>('slice-step');
    stepSelect?.addEventListener('change', () => {
      state.step = Number(stepSelect.value);
      render();
    });

    onClick('slice-reverse', () => {
      state.start = null;
      state.stop = null;
      state.step = -1;
      setControls();
      render();
    });

    onClick('slice-reset', () => {
      Object.assign(state, SLICE_DEFAULTS);
      setControls();
      render();
    });
  }

  /* -- 2. BisectBoundaryExplorer ----------------------------------------- */

  onRange('bisect-target', (element) => paint('bisect', bisectView(Number(element.value))));

  /* -- 3. BitwiseCalculator ---------------------------------------------- */

  {
    const state = { ...BITWISE_DEFAULTS };
    const render = () => paint('bitwise', bitwiseView(state));

    onRange('bitwise-a', (element) => {
      state.a = Number(element.value);
      render();
    });
    onRange('bitwise-b', (element) => {
      state.b = Number(element.value);
      render();
    });
    onRadioGroup('bitwise-operation', (value) => {
      state.operation = value;
      render();
    });
  }

  /* -- 4, 6, 8. Steppers -------------------------------------------------- */

  wireStepper('TwoPointersWalkthrough', twoPointersSteps().length, (index) =>
    paint('two-pointers', twoPointersView(index)),
  );

  wireStepper('BinarySearchWalkthrough', binarySearchSteps().length, (index) =>
    paint('binary-search', binarySearchView(index)),
  );

  wireStepper('MonotonicStackWalkthrough', monotonicStackSteps().length, (index) =>
    paint('monotonic', monotonicView(index)),
  );

  /* -- 5. SlidingWindowExplorer ------------------------------------------ */

  onRange('window-start', (element) => {
    const value = Math.min(maxStart(), Math.max(0, Number(element.value)));
    paint('window', windowView(value));
  });

  /* -- 7. TraversalExplorer ----------------------------------------------- */

  {
    const state = { ...TRAVERSAL_DEFAULTS };
    const render = () => paint('traversal', traversalView(state));

    onRange('traversal-step', (element) => {
      state.step = Number(element.value);
      render();
    });

    onRadioGroup('traversal-mode', (value) => {
      state.mode = value;
      // The two orders are not comparable position by position, so a mode
      // change restarts rather than keeping a step that meant something else.
      state.step = 1;
      const stepInput = field<HTMLInputElement>('traversal-step');
      if (stepInput) {
        stepInput.max = String(traversalOrder(state.mode).length);
        stepInput.value = '1';
        syncOutput(stepInput);
      }
      render();
    });
  }

  /* -- 9. PracticeChecklist ----------------------------------------------- */

  {
    const boxes = [...article.querySelectorAll<HTMLInputElement>('[data-dsa-practice]')];

    if (boxes.length > 0) {
      const status = readout('practice-status');

      const read = (): string[] => {
        try {
          const raw = window.localStorage?.getItem(PRACTICE_STORAGE_KEY);
          return sanitiseCompleted(raw ? JSON.parse(raw) : []);
        } catch {
          // Private browsing, a full quota, disabled storage or corrupt JSON:
          // the checklist still works, it just will not survive a reload.
          return [];
        }
      };

      const write = (completed: string[]): boolean => {
        try {
          window.localStorage?.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(completed));
          return true;
        } catch {
          return false;
        }
      };

      let completed = read();

      const render = ({ persist = true }: { persist?: boolean } = {}) => {
        const progress = practiceProgress(completed);
        paint('practice-summary', practiceSummaryView(completed));

        for (const group of progress.groups) {
          const target = readout(`practice-group-${group.id}`);
          if (target) target.textContent = `${group.completed}/${group.total}`;
        }

        for (const box of boxes) {
          const key = box.dataset.dsaPractice ?? '';
          const checked = completed.includes(key);
          box.checked = checked;
          box.closest('.dsa-checklist__item')?.classList.toggle('is-complete', checked);
        }

        if (persist && !write(completed) && status) {
          status.textContent = 'Progress cannot be saved in this browser, but the list still works.';
        }
      };

      for (const box of boxes) {
        box.addEventListener('change', () => {
          const key = box.dataset.dsaPractice ?? '';
          completed = box.checked
            ? [...new Set([...completed, key])]
            : completed.filter((value) => value !== key);
          if (status) status.textContent = '';
          render();
        });
      }

      onClick('practice-copy', (event) => {
        const figure = (event.currentTarget as HTMLElement | null)?.closest('.dsa-figure');
        void copyText(
          practiceProgressMarkdown(completed),
          status,
          'Practice progress copied as Markdown.',
          figure?.querySelector('.dsa-checklist-groups'),
        );
      });

      onClick('practice-reset', () => {
        if (completed.length > 0 && !window.confirm('Clear all 40 ticks? This cannot be undone.')) {
          return;
        }
        completed = [];
        render();
        if (status) status.textContent = 'Progress cleared.';
      });

      // First paint reflects stored progress without writing it straight back.
      render({ persist: false });
    }
  }

  /* -- 10. SyntaxQuiz ----------------------------------------------------- */

  {
    const form = article.querySelector<HTMLFormElement>('[data-dsa-quiz]');

    if (form) {
      const status = readout('quiz-status');
      const submitButton = action('quiz-submit');
      let answers: QuizAnswers = emptyAnswers();
      let submitted = false;

      const render = () => {
        const answered = answeredCount(answers);
        const grade = gradeQuiz(answers);
        paint('quiz-summary', quizSummaryView({ answered, submitted, score: grade.score }));

        if (submitButton) submitButton.disabled = submitted || !canSubmit(answers);

        for (const question of QUIZ_QUESTIONS) {
          const item = article.querySelector<HTMLElement>(
            `.dsa-quiz__item[data-question="${question.id}"]`,
          );
          const feedback = article.querySelector<HTMLElement>(
            `[data-dsa-feedback="${question.id}"]`,
          );

          // Selections freeze on submission, so a score cannot be edited after
          // the answers have been revealed.
          for (const radio of form.querySelectorAll<HTMLInputElement>(
            `input[name="quiz-${question.id}"]`,
          )) {
            radio.disabled = submitted;
          }

          if (!submitted) {
            item?.removeAttribute('data-result');
            if (feedback) {
              feedback.hidden = true;
              feedback.replaceChildren();
            }
            continue;
          }

          const isCorrect = answers[question.id] === question.correct;
          item?.setAttribute('data-result', isCorrect ? 'correct' : 'incorrect');

          if (feedback) {
            // Built as nodes rather than a string, so neither an option nor an
            // explanation can be parsed as markup.
            const verdict = document.createTextNode(
              `${isCorrect ? '✓ Correct.' : '✗ Not this one.'} Answer ${optionLetter(
                question.correct,
              )}: `,
            );
            const answer = document.createElement('code');
            answer.textContent = question.options[question.correct];
            const because = document.createTextNode(
              ` — ${question.explanation.replaceAll('`', '')}`,
            );
            feedback.replaceChildren(verdict, answer, because);
            feedback.hidden = false;
          }
        }

        if (status) {
          status.textContent = submitted
            ? `You scored ${grade.score} out of ${grade.total}.`
            : answered === QUIZ_QUESTIONS.length
              ? 'All answered — check your score.'
              : `${answered} of ${QUIZ_QUESTIONS.length} answered.`;
        }
      };

      form.addEventListener('change', (event) => {
        const target = event.target as HTMLInputElement | null;
        if (submitted || !target?.matches('[data-dsa-quiz-option]')) return;
        answers[target.name.replace(/^quiz-/, '')] = Number(target.value);
        render();
      });

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!canSubmit(answers)) return;
        submitted = true;
        render();
      });

      onClick('quiz-reset', () => {
        answers = emptyAnswers();
        submitted = false;
        form.reset();
        render();
      });

      render();
    }
  }

  /* -- 11. SubmissionChecklist -------------------------------------------- */

  {
    const boxes = [...article.querySelectorAll<HTMLInputElement>('[data-dsa-submission]')];

    if (boxes.length > 0) {
      const status = readout('submission-status');
      // Session-only on purpose: a checklist carrying ticks from the previous
      // problem is worse than no checklist.
      let checked: number[] = [];

      const render = () => {
        paint('submission-summary', submissionSummaryView(checked));
        for (const box of boxes) {
          const isChecked = checked.includes(Number(box.dataset.dsaSubmission));
          box.checked = isChecked;
          box.closest('.dsa-checklist__item')?.classList.toggle('is-complete', isChecked);
        }
      };

      for (const box of boxes) {
        box.addEventListener('change', () => {
          const index = Number(box.dataset.dsaSubmission);
          checked = box.checked
            ? [...new Set([...checked, index])]
            : checked.filter((value) => value !== index);
          if (status) status.textContent = '';
          render();
        });
      }

      onClick('submission-reset', () => {
        checked = [];
        render();
        if (status) status.textContent = `Checklist reset to ${submissionProgress(checked).label}.`;
      });
    }
  }

  /* -- CopySemanticsDiagram: the optional mutate button -------------------- */

  {
    const mutate = action('copy-mutate');
    const reset = action('copy-reset');
    const status = readout('copy-status');

    const show = (mutated: boolean) => {
      for (const key of ['shallow', 'deep']) {
        slot(`copy-${key}-before`)?.toggleAttribute('hidden', mutated);
        slot(`copy-${key}-after`)?.toggleAttribute('hidden', !mutated);
      }
      if (mutate) mutate.disabled = mutated;
      if (reset) reset.disabled = !mutated;
      if (status) {
        status.innerHTML = mutated
          ? 'After <code>b[0][0] = 99</code>: the shallow copy changed <code>a</code> too, the deep copy did not.'
          : 'Both copies start as <code>[[1, 2], [3, 4]]</code>.';
      }
    };

    mutate?.addEventListener('click', () => show(true));
    reset?.addEventListener('click', () => show(false));
  }

  /* -- MatrixNeighboursDiagram: the optional diagonal toggle --------------- */

  {
    const toggle = field<HTMLInputElement>('matrix-eight');
    toggle?.addEventListener('change', () => {
      slot('matrix-four')?.toggleAttribute('hidden', toggle.checked);
      slot('matrix-eight')?.toggleAttribute('hidden', !toggle.checked);
    });
  }

  /* -- Printing ------------------------------------------------------------ */

  {
    // The complexity table and the quiz answer key live in a `<details>`. They
    // are content rather than chrome, so a printed copy that omits them is
    // incomplete — and `open` is an attribute, which CSS cannot set. Whatever
    // the reader had collapsed is restored afterwards, so printing does not
    // quietly rearrange the page they were reading.
    let reopened: HTMLDetailsElement[] = [];

    const expand = () => {
      reopened = [...article.querySelectorAll<HTMLDetailsElement>('.dsa-details')].filter(
        (element) => !element.open,
      );
      for (const element of reopened) element.open = true;
    };

    const restore = () => {
      for (const element of reopened) element.open = false;
      reopened = [];
    };

    window.addEventListener('beforeprint', expand);
    window.addEventListener('afterprint', restore);

    // Safari fires neither event; it only flips this media query.
    const printing = window.matchMedia?.('print');
    printing?.addEventListener?.('change', (event) => (event.matches ? expand() : restore()));
  }

  /* -- CopyImports and per-block code copy -------------------------------- */

  {
    const importsBlock = article.querySelector<HTMLElement>(
      '.dsa-copyblock[data-dsa="CopyImports"]',
    );
    const importsPre = importsBlock?.querySelector('pre');

    onClick('copy-imports', () => {
      if (!importsPre) return;
      void copyText(
        importsPre.textContent ?? '',
        readout('copy-imports-status'),
        'Imports copied.',
        importsPre,
      );
    });

    // Every other fenced block gets its own button. Added by script, so a page
    // without JavaScript simply shows the code with no dead control beside it.
    for (const block of article.querySelectorAll<HTMLPreElement>('pre')) {
      if (block.closest('.dsa-copyblock') || block.classList.contains('dsa-pre')) continue;

      const wrapper = document.createElement('div');
      wrapper.className = 'dsa-codewrap';
      block.parentNode?.insertBefore(wrapper, block);
      wrapper.append(block);

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'dsa-copy';
      button.textContent = 'Copy';
      button.setAttribute('aria-label', 'Copy this code block');

      const live = document.createElement('span');
      live.className = 'visually-hidden';
      live.setAttribute('aria-live', 'polite');

      wrapper.append(button, live);

      button.addEventListener('click', async () => {
        // `textContent` keeps the exact whitespace and newlines that Shiki
        // wrapped in spans; `innerText` would rewrite the line breaks.
        const ok = await copyText(block.textContent ?? '', live, 'Code copied.', block);
        button.textContent = ok ? 'Copied' : 'Press Ctrl/Cmd + C';
        button.classList.toggle('is-done', ok);
        window.setTimeout(() => {
          button.textContent = 'Copy';
          button.classList.remove('is-done');
        }, 2200);
      });
    }
  }
}
