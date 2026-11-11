import type { Question } from "../content/schema";

/**
 * Scoring uses the prepared answer key only. No model is involved, so a lesson
 * scores the same with AI switched off, and the same on every device.
 */

export interface OptionResult {
  id: string;
  selected: boolean;
  correct: boolean;
}

export interface Score {
  questionId: string;
  correct: boolean;
  /** Per-option detail so the UI can show which facts were missed or wrongly picked. */
  options: OptionResult[];
}

export class InvalidAnswerError extends Error {}

/**
 * Scores one attempt.
 * single: correct when the one selected option is the keyed option.
 * multi: correct when the selection equals the keyed set exactly.
 */
export function scoreAnswer(question: Question, selectedIds: readonly string[]): Score {
  const known = new Set(question.options.map((o) => o.id));
  const selected = new Set(selectedIds);
  if (selected.size !== selectedIds.length) {
    throw new InvalidAnswerError("An option was selected twice.");
  }
  for (const sid of selected) {
    if (!known.has(sid)) throw new InvalidAnswerError(`Option "${sid}" is not part of this question.`);
  }
  if (question.kind === "single" && selected.size !== 1) {
    throw new InvalidAnswerError("Pick exactly one answer.");
  }
  if (question.kind === "multi" && selected.size === 0) {
    throw new InvalidAnswerError("Pick at least one fact.");
  }

  const options = question.options.map((o) => ({
    id: o.id,
    selected: selected.has(o.id),
    correct: o.correct,
  }));
  return {
    questionId: question.id,
    correct: options.every((o) => o.selected === o.correct),
    options,
  };
}

export interface Attempt {
  questionId: string;
  correct: boolean;
}

export interface LessonProgress {
  attempted: number;
  total: number;
  /** Every question attempted at least once. */
  complete: boolean;
  /** Every question correct on its latest attempt. */
  mastered: boolean;
}

/** Progress for a lesson from attempts in the order they were made. */
export function lessonProgress(questionIds: readonly string[], attempts: readonly Attempt[]): LessonProgress {
  const latest = new Map<string, boolean>();
  for (const attempt of attempts) latest.set(attempt.questionId, attempt.correct);
  const attempted = questionIds.filter((qid) => latest.has(qid)).length;
  return {
    attempted,
    total: questionIds.length,
    complete: attempted === questionIds.length,
    mastered: questionIds.every((qid) => latest.get(qid) === true),
  };
}

/**
 * Picks a prepared retry on the same rule: another question in the same
 * variant group, preferring one not yet attempted. Returns the same question
 * with `repeat: true` when no other variant exists, so the UI can say so.
 * Retries are always authored in advance; nothing is generated.
 */
export function pickRetry(
  missed: Question,
  pool: Iterable<Question>,
  attemptedIds: ReadonlySet<string>,
): { question: Question; repeat: boolean } {
  const variants = [...pool].filter((q) => q.variantGroup === missed.variantGroup && q.id !== missed.id);
  const fresh = variants.find((q) => !attemptedIds.has(q.id));
  if (fresh) return { question: fresh, repeat: false };
  if (variants.length > 0) return { question: variants[0], repeat: false };
  return { question: missed, repeat: true };
}
