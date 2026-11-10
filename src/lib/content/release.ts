import {
  Release,
  type Action,
  type Lesson,
  type Passage,
  type Question,
  type ReleaseMode,
  type Review,
  type Rule,
  type Source,
  type Topic,
} from "./schema";
import { isServable, validateRelease } from "./validate";

/** A validated release, narrowed to what may be served, with lookups by id. */
export interface Content {
  releaseVersion: string;
  mode: ReleaseMode;
  sources: Map<string, Source>;
  passages: Map<string, Passage>;
  actions: Map<string, Action>;
  rules: Map<string, Rule>;
  topics: Topic[];
  lessons: Map<string, Lesson>;
  questions: Map<string, Question>;
  safetyReferral: Release["safetyReferral"];
}

function byId<T extends { id: string }>(items: T[]): Map<string, T> {
  return new Map(items.map((item) => [item.id, item]));
}

/**
 * Validates a raw bundle and keeps only what the release mode allows.
 *
 * Withholding cascades: a passage goes with its source, and a rule, question
 * or lesson goes with any passage it depends on. Partly supported content is
 * never served. Throws when the bundle is malformed or inconsistent, so a bad
 * bundle fails the build instead of reaching a student.
 */
export function buildContent(raw: unknown, mode: ReleaseMode): Content {
  const release = Release.parse(raw);
  const issues = validateRelease(release);
  if (issues.length > 0) {
    throw new Error(`Content bundle is inconsistent:\n- ${issues.join("\n- ")}`);
  }

  const ok = (review: Review) => isServable(review, mode);

  const sources = byId(release.sources.filter((s) => ok(s.review)));
  const passages = byId(release.passages.filter((p) => sources.has(p.sourceId)));
  const has = (ids: string[]) => ids.every((pid) => passages.has(pid));
  const actions = byId(release.actions.filter((a) => has(a.passageIds)));
  const hasActions = (ids: string[]) => ids.every((aid) => actions.has(aid));

  const questions = byId(
    release.questions.filter(
      (q) => ok(q.review) && has(q.legalBasis.map((b) => b.passageId)) && hasActions(q.actionIds),
    ),
  );
  const lessons = byId(
    release.lessons.filter(
      (l) => ok(l.review) && l.questionIds.every((qid) => questions.has(qid)) && has(l.reading?.passageIds ?? []),
    ),
  );
  for (const [qid, question] of questions) {
    if (!lessons.has(question.lessonId)) questions.delete(qid);
  }
  const rules = byId(
    release.rules.filter(
      (r) =>
        ok(r.review) &&
        lessons.has(r.lessonId) &&
        r.branches.every((b) => has(b.passageIds) && hasActions(b.actionIds)),
    ),
  );
  const topics = release.topics.map((topic) => {
    const lessonIds = topic.lessonIds.filter((lid) => lessons.has(lid));
    return {
      ...topic,
      lessonIds,
      availability: lessonIds.length > 0 ? topic.availability : ("coming_soon" as const),
    };
  });

  return {
    releaseVersion: release.releaseVersion,
    mode,
    sources,
    passages,
    actions,
    rules,
    topics,
    lessons,
    questions,
    safetyReferral: release.safetyReferral,
  };
}

export type TrustLabel = "ai_draft_unchecked" | "draft_unchecked" | "source_checked" | "legal_reviewed";

/**
 * The honest status to show beside content. Never rounds up: a team source
 * check is not a legal review, and an AI draft says so until a person checks it.
 */
export function trustLabel(review: Review): TrustLabel {
  if (review.status === "legal_reviewed") return "legal_reviewed";
  if (review.status === "source_checked") return "source_checked";
  return review.draftedBy === "ai" ? "ai_draft_unchecked" : "draft_unchecked";
}

export const trustLabelText: Record<TrustLabel, { en: string; fil: string }> = {
  ai_draft_unchecked: {
    en: "AI-drafted. Team source check pending. Legal review pending.",
    fil: "Burador ng AI. Hindi pa nasusuri ng team laban sa orihinal. Hindi pa nasusuri ng abogado.",
  },
  draft_unchecked: {
    en: "Draft. Team source check pending. Legal review pending.",
    fil: "Burador. Hindi pa nasusuri ng team laban sa orihinal. Hindi pa nasusuri ng abogado.",
  },
  source_checked: {
    en: "Source checked by the team. Legal review pending.",
    fil: "Nasuri ng team laban sa orihinal. Hindi pa nasusuri ng abogado.",
  },
  legal_reviewed: {
    en: "Reviewed by a qualified Philippine lawyer.",
    fil: "Nasuri ng kwalipikadong abogadong Pilipino.",
  },
};
