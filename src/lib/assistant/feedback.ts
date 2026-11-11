import type { Content } from "../content/release";
import { trustLabel, type TrustLabel } from "../content/release";
import type { Language, ReadingLevel } from "../content/schema";
import type { Llm } from "../providers/llm";
import { toPublicQuestion, type PublicQuestion } from "../content/views";
import { pickRetry, scoreAnswer, type Score } from "../quiz/score";
import { BadRequestError, citationsFor, explainOrPrepared } from "./pipeline";
import { pick } from "./text";
import type { Citation, NextStep } from "./types";

export interface FeedbackRequest {
  questionId: string;
  selectedIds: string[];
  language: Language;
  readingLevel: ReadingLevel;
  simpler?: boolean;
  /**
   * false returns the prepared explanation at once, with no model call, so the
   * answer key can show while a personal explanation is still being written.
   */
  personalize?: boolean;
  /** Questions already tried in this sitting, so a retry prefers a new one. */
  attemptedIds?: string[];
}

export interface Feedback {
  score: Score;
  /** Why the keyed answer is right. Reworded live only after a wrong answer. */
  explanation: string;
  generation: "live" | "prepared";
  steps: string[];
  /** One line per option the student got wrong: picked in error, or missed. */
  optionNotes: { optionId: string; text: string; rationale: string }[];
  legalBasis: (Citation & { note: string })[];
  whatYouCanDo: NextStep[];
  trust: TrustLabel;
  /**
   * After a wrong answer: a prepared question on the same rule. `repeat` means
   * no other variant exists and the same question is offered again.
   */
  retry: { question: PublicQuestion; repeat: boolean } | null;
}

/**
 * Scores a practice answer and explains it.
 *
 * The score is recomputed here from the prepared key; whatever the browser
 * believes about correctness is ignored. The model is used only after a wrong
 * answer, and only to reword the reviewed rationale.
 */
export async function giveFeedback(content: Content, llm: Llm | null, request: FeedbackRequest): Promise<Feedback> {
  const question = content.questions.get(request.questionId);
  if (!question) throw new BadRequestError("That question is not available.");
  const { language, readingLevel } = request;

  const score = scoreAnswer(question, request.selectedIds);
  const wrong = score.options.filter((o) => o.selected !== o.correct);
  const optionNotes = wrong.map((result) => {
    const option = question.options.find((o) => o.id === result.id)!;
    return { optionId: option.id, text: pick(option.text, language), rationale: pick(option.rationale, language) };
  });

  const citations = citationsFor(
    content,
    question.legalBasis.map((b) => b.passageId),
  );
  const reviewed = pick(question.explanation[readingLevel], language);
  const correctText = question.options
    .filter((o) => o.correct)
    .map((o) => pick(o.text, language))
    .join("; ");

  const explanation =
    score.correct || request.personalize === false
    ? { text: reviewed, generation: "prepared" as const }
    : await explainOrPrepared(llm, {
        purpose: "mistake",
        language,
        readingLevel,
        simpler: request.simpler ?? false,
        context: [
          pick(question.situation, language),
          pick(question.prompt, language),
          `The student chose: ${optionNotes.map((n) => n.text).join("; ")}`,
          ...optionNotes.map((n) => `Reviewed note on "${n.text}": ${n.rationale}`),
        ].join("\n"),
        conclusion: correctText,
        reviewedExplanation: reviewed,
        passages: citations.map((c) => ({
          id: c.passageId,
          sourceTitle: c.sourceTitle,
          locator: c.locator,
          text: c.text,
        })),
      });

  return {
    score,
    explanation: explanation.text,
    generation: explanation.generation,
    steps: question.steps.map((s) => pick(s, language)),
    optionNotes,
    legalBasis: citations.map((c) => ({
      ...c,
      note: pick(question.legalBasis.find((b) => b.passageId === c.passageId)!.note, language),
    })),
    whatYouCanDo: question.actionIds.flatMap((aid) => {
      const action = content.actions.get(aid);
      return action ? [{ text: pick(action.text, language), referralUrl: action.referralUrl }] : [];
    }),
    trust: trustLabel(question.review),
    retry: score.correct ? null : retryFor(content, question.id, request.attemptedIds ?? []),
  };
}

function retryFor(content: Content, questionId: string, attemptedIds: string[]): Feedback["retry"] {
  const missed = content.questions.get(questionId)!;
  const retry = pickRetry(missed, content.questions.values(), new Set([...attemptedIds, questionId]));
  return { question: toPublicQuestion(retry.question), repeat: retry.repeat };
}
