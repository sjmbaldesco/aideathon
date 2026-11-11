import { trustLabel, type Content, type TrustLabel } from "./release";
import type { Localized, Question, ReleaseMode, Topic } from "./schema";

/**
 * What the browser is given. Answer keys, rationales and prepared explanations
 * stay on the server: a question here has its options but not which are right.
 */

export interface PublicQuestion {
  id: string;
  kind: "single" | "multi";
  title: Localized;
  situation: Localized;
  prompt: Localized;
  options: { id: string; text: Localized }[];
}

export interface PublicPassage {
  id: string;
  sourceId: string;
  locator: string;
  /** Exact text from the source. */
  text: string;
}

export interface PublicLesson {
  id: string;
  topicId: string;
  title: Localized;
  summary: Localized;
  reading: { paragraphs: Localized[]; passageIds: string[]; tip?: Localized } | null;
  questions: PublicQuestion[];
  trust: TrustLabel;
}

export interface PublicSource {
  id: string;
  title: string;
  shortTitle: string;
  authority: string;
  url: string;
  retrievedAt: string;
  effectiveDate: string | null;
  trust: TrustLabel;
  sourceCheckedAt: string | null;
  passages: PublicPassage[];
  /** Lessons whose reading or questions cite this source. */
  lessonIds: string[];
}

export interface PublicContent {
  releaseVersion: string;
  mode: ReleaseMode;
  /** True when the made-up sample bundle is loaded for local testing. */
  sample: boolean;
  topics: { id: string; title: Localized; icon: Topic["icon"]; lessonIds: string[] }[];
  lessons: PublicLesson[];
  sources: PublicSource[];
  /** Shortcuts into Ask, one per rule that offers one. */
  starters: { ruleId: string; topicId: string; text: Localized }[];
  askAvailable: boolean;
}

export function toPublicQuestion(question: Question): PublicQuestion {
  return {
    id: question.id,
    kind: question.kind,
    title: question.title,
    situation: question.situation,
    prompt: question.prompt,
    options: question.options.map((o) => ({ id: o.id, text: o.text })),
  };
}

export function toPublicContent(content: Content, sample = false): PublicContent {
  const lessons: PublicLesson[] = [...content.lessons.values()].map((lesson) => ({
    id: lesson.id,
    topicId: lesson.topicId,
    title: lesson.title,
    summary: lesson.summary,
    reading: lesson.reading ?? null,
    questions: lesson.questionIds.flatMap((qid) => {
      const question = content.questions.get(qid);
      return question ? [toPublicQuestion(question)] : [];
    }),
    trust: trustLabel(lesson.review),
  }));

  const citedBy = new Map<string, Set<string>>();
  const cite = (passageId: string, lessonId: string) => {
    const sourceId = content.passages.get(passageId)?.sourceId;
    if (!sourceId) return;
    citedBy.set(sourceId, (citedBy.get(sourceId) ?? new Set()).add(lessonId));
  };
  for (const lesson of content.lessons.values()) {
    for (const pid of lesson.reading?.passageIds ?? []) cite(pid, lesson.id);
  }
  for (const question of content.questions.values()) {
    for (const basis of question.legalBasis) cite(basis.passageId, question.lessonId);
  }

  const sources: PublicSource[] = [...content.sources.values()].map((source) => ({
    id: source.id,
    title: source.title,
    shortTitle: source.shortTitle,
    authority: source.authority,
    url: source.url,
    retrievedAt: source.retrievedAt,
    effectiveDate: source.effectiveDate,
    trust: trustLabel(source.review),
    sourceCheckedAt: source.review.sourceCheckedAt,
    passages: [...content.passages.values()]
      .filter((p) => p.sourceId === source.id)
      .map((p) => ({ id: p.id, sourceId: p.sourceId, locator: p.locator, text: p.text })),
    lessonIds: [...(citedBy.get(source.id) ?? [])],
  }));

  return {
    releaseVersion: content.releaseVersion,
    mode: content.mode,
    sample,
    topics: content.topics.map((t) => ({ id: t.id, title: t.title, icon: t.icon, lessonIds: t.lessonIds })),
    lessons,
    sources,
    starters: [...content.rules.values()].flatMap((rule) =>
      rule.starter ? [{ ruleId: rule.id, topicId: rule.topicId, text: rule.starter }] : [],
    ),
    askAvailable: content.rules.size > 0,
  };
}
