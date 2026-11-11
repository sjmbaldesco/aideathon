import type { Content } from "../content/release";
import type { Familiarity, Language, ReadingLevel } from "../content/schema";
import type { ExplainPassage, Llm } from "../providers/llm";
import { BadRequestError, citationsFor, explainOrPrepared } from "./pipeline";
import { pick } from "./text";

export type RewordRequest = {
  language: Language;
  readingLevel: ReadingLevel;
  simpler: boolean;
  familiarity?: Familiarity;
} & (
  | { target: "lesson"; lessonId: string }
  | { target: "answer"; ruleId: string; branchId: string; question: string }
);

export interface Reworded {
  paragraphs: string[];
  /** live: reworded by the model. prepared: the reviewed text, shown as is. */
  generation: "live" | "prepared";
}

function passagesFor(content: Content, passageIds: readonly string[]): ExplainPassage[] {
  return citationsFor(content, passageIds).map((c) => ({
    id: c.passageId,
    sourceTitle: c.sourceTitle,
    locator: c.locator,
    text: c.text,
  }));
}

/**
 * Says reviewed text again in simpler or standard words. Used by the "Say it
 * simply" button on a lesson and on an answer. The reviewed conclusion, the
 * sources and the next steps are never part of this; only the explanation is.
 */
export async function reword(content: Content, llm: Llm | null, request: RewordRequest): Promise<Reworded> {
  const { language, readingLevel, simpler, familiarity } = request;

  if (request.target === "lesson") {
    const reading = content.lessons.get(request.lessonId)?.reading;
    if (!reading) throw new BadRequestError("That lesson is not available.");
    const original = reading.paragraphs.map((p) => pick(p, language));
    const result = await explainOrPrepared(llm, {
      purpose: "reword",
      language,
      readingLevel,
      simpler,
      familiarity,
      context: "",
      conclusion: "",
      reviewedExplanation: original.join("\n\n"),
      passages: passagesFor(content, reading.passageIds),
    });
    const paragraphs = result.text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    // A rewording that merges or drops a paragraph may have dropped a condition with it.
    if (result.generation === "prepared" || paragraphs.length !== original.length) {
      return { paragraphs: original, generation: "prepared" };
    }
    return { paragraphs, generation: "live" };
  }

  const branch = content.rules.get(request.ruleId)?.branches.find((b) => b.id === request.branchId);
  if (!branch) throw new BadRequestError("That answer is not available.");
  const result = await explainOrPrepared(llm, {
    purpose: "answer",
    language,
    readingLevel,
    simpler,
    familiarity,
    context: request.question,
    conclusion: pick(branch.shortAnswer, language),
    reviewedExplanation: pick(branch.explanation[readingLevel], language),
    passages: passagesFor(content, branch.passageIds),
  });
  return { paragraphs: [result.text], generation: result.generation };
}
