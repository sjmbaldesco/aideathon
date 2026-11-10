import type { Language, ReadingLevel } from "../content/schema";

/**
 * The only two jobs a model does in LawLo. Both are narrow on purpose:
 * `route` chooses among rules that people wrote, and `explain` rewords text
 * that people wrote. Neither decides a legal outcome or a score.
 */

export interface CatalogRule {
  id: string;
  title: string;
  summary: string;
  examples: string[];
  slots: { id: string; question: string; options: { value: string; label: string }[] }[];
}

export interface RouteInput {
  question: string;
  /** Earlier clarifying questions and the student's answers, in words. */
  replies: { question: string; answer: string }[];
  catalog: CatalogRule[];
}

export interface RoutedFact {
  slotId: string;
  value: string;
  /** Exact words from the student's question that state this fact. */
  evidence: string;
}

export interface RouteOutput {
  decision: "rule" | "out_of_scope" | "serious_risk";
  ruleId: string | null;
  facts: RoutedFact[];
}

export interface ExplainPassage {
  id: string;
  sourceTitle: string;
  locator: string;
  text: string;
}

export interface ExplainInput {
  /** answer: explain a matched branch. mistake: explain a wrong practice answer. */
  purpose: "answer" | "mistake";
  language: Language;
  readingLevel: ReadingLevel;
  /** The student's question, or the practice situation for a mistake. */
  context: string;
  /** The reviewed conclusion. The model must not change it. */
  conclusion: string;
  /** The reviewed explanation the model rewords. */
  reviewedExplanation: string;
  passages: ExplainPassage[];
}

export interface ExplainOutput {
  text: string;
  /** Passages the model quoted, as reported by the provider's citation feature. */
  citedPassageIds: string[];
}

export interface Llm {
  route(input: RouteInput): Promise<RouteOutput>;
  explain(input: ExplainInput): Promise<ExplainOutput>;
}

/** Raised when the provider declines, times out or returns something unusable. */
export class LlmUnavailableError extends Error {}
