import type { Language, ReadingLevel } from "../content/schema";
import type { TrustLabel } from "../content/release";

/** A clarifying answer the student gave earlier in the same exchange. */
export interface ClarificationReply {
  slotId: string;
  /** One of the slot's option values, or "unknown" when the student does not know. */
  value: string;
}

export interface AskRequest {
  question: string;
  language: Language;
  readingLevel: ReadingLevel;
  /** Set once a rule was chosen, so follow-up turns stay on the same rule. */
  ruleId?: string;
  clarifications: ClarificationReply[];
}

export interface Citation {
  passageId: string;
  sourceTitle: string;
  locator: string;
  /** Exact text from the content bundle. Never model output. */
  text: string;
  url: string;
  retrievedAt: string;
  trust: TrustLabel;
}

export interface NextStep {
  text: string;
  referralUrl?: string;
}

export type AskResponse =
  | {
      kind: "clarify";
      ruleId: string;
      slotId: string;
      question: string;
      options: { value: string; label: string }[];
      /** 1 or 2: which clarifying question this is. */
      round: number;
    }
  | {
      kind: "answer";
      ruleId: string;
      outcome: "yes" | "no" | "depends";
      shortAnswer: string;
      why: string;
      /** live: reworded by the model. prepared: the reviewed text, shown as is. */
      generation: "live" | "prepared";
      legalBasis: Citation[];
      whatYouCanDo: NextStep[];
      learnMore: { lessonId: string; title: string };
      trust: TrustLabel;
    }
  | {
      /** Facts are still missing after the clarifying limit, or no reviewed branch fits. */
      kind: "insufficient";
      ruleId: string;
      message: string;
      learnMore: { lessonId: string; title: string };
    }
  | { kind: "out_of_scope"; message: string; coveredTopics: string[] }
  | { kind: "safety"; message: string; actions: { label: string; url?: string }[] };

export const MAX_CLARIFICATIONS = 2;
export const MAX_QUESTION_CHARS = 600;
