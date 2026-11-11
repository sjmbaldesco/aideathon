import type { Familiarity, Language, ReadingLevel } from "../content/schema";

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
  /**
   * answer: explain a matched branch.
   * mistake: explain a wrong practice answer.
   * reword: say reviewed lesson text again in simpler words.
   */
  purpose: "answer" | "mistake" | "reword";
  language: Language;
  readingLevel: ReadingLevel;
  /** The student asked for shorter sentences and everyday words. */
  simpler: boolean;
  /** Self-reported civic familiarity. Changes wording only, never the conclusion. */
  familiarity?: Familiarity;
  /** The student's question, or the practice situation for a mistake. Empty for reword. */
  context: string;
  /** The reviewed conclusion. The model must not change it. Empty for reword. */
  conclusion: string;
  /** The reviewed text the model rewords. */
  reviewedExplanation: string;
  passages: ExplainPassage[];
}

export interface ExplainOutput {
  text: string;
  /** Passages the model says it relied on. Checked against the ones supplied. */
  citedPassageIds: string[];
}

export interface Llm {
  route(input: RouteInput): Promise<RouteOutput>;
  explain(input: ExplainInput): Promise<ExplainOutput>;
}

/** Raised when the provider declines, times out or returns something unusable. */
export class LlmUnavailableError extends Error {}

/** The provider's own rate limit was reached. Free tiers hit this under load. */
export class LlmRateLimitedError extends LlmUnavailableError {
  constructor(readonly retryAfterSeconds: number) {
    super("The model provider's rate limit was reached.");
  }
}
