import { z } from "zod";

/**
 * Content contract for LawLo.
 *
 * Everything a student can be scored on or told about the law lives in this
 * bundle and is written and checked by people. The model never adds to it at
 * runtime: it only routes a question to a rule, asks for missing facts and
 * rewords an explanation that is already here.
 */

const id = z
  .string()
  .regex(/^[a-z0-9][a-z0-9-]*$/, "ids are lowercase letters, digits and dashes");

export const readingLevels = ["high_school", "college"] as const;
export const ReadingLevel = z.enum(readingLevels);
export type ReadingLevel = z.infer<typeof ReadingLevel>;

/**
 * How much the student says they already know about rights and the law. Self-reported,
 * revisable, and used only to pitch explanations. It never changes a score, an answer
 * key, a conclusion or what the student is told they qualify for.
 */
export const familiarities = ["new", "some", "familiar"] as const;
export const Familiarity = z.enum(familiarities);
export type Familiarity = z.infer<typeof Familiarity>;

/** Languages a student can pick. Taglish is produced from the two authored ones. */
export const languages = ["en", "fil", "taglish"] as const;
export const Language = z.enum(languages);
export type Language = z.infer<typeof Language>;

/** Authored text. English is required; Filipino falls back to English visibly. */
export const Localized = z.strictObject({
  en: z.string().min(1),
  fil: z.string().min(1).optional(),
});
export type Localized = z.infer<typeof Localized>;

export const LeveledText = z.strictObject({
  high_school: Localized,
  college: Localized,
});
export type LeveledText = z.infer<typeof LeveledText>;

/**
 * draft: written (often AI-drafted) and not yet compared with the source.
 * source_checked: a teammate compared every passage with the official text.
 * legal_reviewed: a qualified Philippine lawyer reviewed the meaning.
 * suspended: withdrawn; never served.
 */
export const reviewStatuses = [
  "draft",
  "source_checked",
  "legal_reviewed",
  "suspended",
] as const;
export const ReviewStatus = z.enum(reviewStatuses);
export type ReviewStatus = z.infer<typeof ReviewStatus>;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "use YYYY-MM-DD");

export const Review = z.strictObject({
  status: ReviewStatus,
  draftedBy: z.enum(["ai", "human"]),
  sourceCheckedBy: z.string().min(1).nullable(),
  sourceCheckedAt: isoDate.nullable(),
  legalReviewedBy: z.string().min(1).nullable(),
  legalReviewedAt: isoDate.nullable(),
});
export type Review = z.infer<typeof Review>;

export const Source = z.strictObject({
  id,
  title: z.string().min(1),
  shortTitle: z.string().min(1),
  authority: z.string().min(1),
  url: z.string().regex(/^https:\/\//, "sources must be https links"),
  retrievedAt: isoDate,
  effectiveDate: isoDate.nullable(),
  review: Review,
});
export type Source = z.infer<typeof Source>;

export const Passage = z.strictObject({
  id,
  sourceId: id,
  /** Exact place in the source, for example "Sec. 4" or "Art. III, Sec. 12(1)". */
  locator: z.string().min(1),
  /** Exact text copied from the source. Never paraphrased, never generated. */
  text: z.string().min(1),
  /** SHA-256 of `text`, so an accidental edit is caught at build time. */
  sha256: z.string().regex(/^[a-f0-9]{64}$/),
});
export type Passage = z.infer<typeof Passage>;

export const Action = z.strictObject({
  id,
  text: Localized,
  passageIds: z.array(id),
  referralUrl: z
    .string()
    .regex(/^https:\/\//)
    .optional(),
});
export type Action = z.infer<typeof Action>;

export const SlotOption = z.strictObject({ value: id, label: Localized });

/** One fact the rule needs, asked as a short multiple-choice question. */
export const Slot = z.strictObject({
  id,
  question: Localized,
  /** Why the fact matters, shown under the question: "I ask because...". */
  reason: Localized.optional(),
  /** How a student who does not know could find out. Shown when no answer can be given. */
  check: Localized.optional(),
  options: z.array(SlotOption).min(2),
});
export type Slot = z.infer<typeof Slot>;

export const Branch = z.strictObject({
  id,
  /** Every listed slot must hold one of the listed values for the branch to apply. */
  when: z.record(id, z.array(id).min(1)),
  outcome: z.enum(["yes", "no", "depends"]),
  shortAnswer: Localized,
  explanation: LeveledText,
  passageIds: z.array(id).min(1),
  actionIds: z.array(id),
});
export type Branch = z.infer<typeof Branch>;

export const Rule = z.strictObject({
  id,
  topicId: id,
  title: Localized,
  /** One or two plain sentences the router reads to decide if a question fits. */
  summary: z.string().min(1),
  /** Sample questions, including Taglish ones, to help routing. */
  examples: z.array(z.string().min(1)),
  /** A short situation shown on the Ask screen as a shortcut into this rule. */
  starter: Localized.optional(),
  slots: z.array(Slot),
  branches: z.array(Branch).min(1),
  lessonId: id,
  review: Review,
});
export type Rule = z.infer<typeof Rule>;

export const QuestionOption = z.strictObject({
  id,
  text: Localized,
  correct: z.boolean(),
  /** Why this option is right or wrong. Shown after the student answers. */
  rationale: Localized,
});
export type QuestionOption = z.infer<typeof QuestionOption>;

export const Question = z.strictObject({
  id,
  lessonId: id,
  /** single: pick the best answer. multi: tap every fact that counts. */
  kind: z.enum(["single", "multi"]),
  title: Localized,
  situation: Localized,
  prompt: Localized,
  options: z.array(QuestionOption).min(2),
  explanation: LeveledText,
  steps: z.array(Localized).max(4),
  legalBasis: z.array(z.strictObject({ passageId: id, note: Localized })).min(1),
  actionIds: z.array(id),
  /** Questions that test the same rule share a group; retries draw from it. */
  variantGroup: id,
  review: Review,
});
export type Question = z.infer<typeof Question>;

/** The short reading a lesson opens with, before practice. */
export const Reading = z.strictObject({
  paragraphs: z.array(Localized).min(1).max(4),
  /** Passages the reading rests on. Shown as source chips under it. */
  passageIds: z.array(id).min(1),
  /** One line to remember, said by Lolo. */
  tip: Localized.optional(),
});
export type Reading = z.infer<typeof Reading>;

export const Lesson = z.strictObject({
  id,
  topicId: id,
  title: Localized,
  summary: Localized,
  reading: Reading.optional(),
  /** Questions in the order they are practised. Retries are not listed here. */
  questionIds: z.array(id).min(1),
  review: Review,
});
export type Lesson = z.infer<typeof Lesson>;

export const Topic = z.strictObject({
  id,
  title: Localized,
  icon: z.enum(["school", "shield", "lock", "home", "bus"]),
  availability: z.enum(["available", "coming_soon"]),
  lessonIds: z.array(id),
});
export type Topic = z.infer<typeof Topic>;

/** Fixed, reviewed reply for questions about abuse, violence or other serious risk. */
export const SafetyReferral = z.strictObject({
  id,
  message: Localized,
  actions: z.array(
    z.strictObject({
      label: Localized,
      url: z
        .string()
        .regex(/^(https:\/\/|tel:)/)
        .optional(),
    }),
  ),
  review: Review,
});
export type SafetyReferral = z.infer<typeof SafetyReferral>;

export const Release = z.strictObject({
  releaseVersion: z.string().min(1),
  sources: z.array(Source),
  passages: z.array(Passage),
  actions: z.array(Action),
  rules: z.array(Rule),
  topics: z.array(Topic),
  lessons: z.array(Lesson),
  questions: z.array(Question),
  safetyReferral: SafetyReferral,
});
export type Release = z.infer<typeof Release>;

/**
 * development: drafts are served, each labeled as not yet source-checked.
 * controlled_demo: only source-checked or legally reviewed content is served.
 * public_pilot: only legally reviewed content is served.
 */
export const releaseModes = ["development", "controlled_demo", "public_pilot"] as const;
export const ReleaseMode = z.enum(releaseModes);
export type ReleaseMode = z.infer<typeof ReleaseMode>;
