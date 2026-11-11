import { createHash } from "node:crypto";
import type { Branch, Release, ReleaseMode, Review } from "./schema";

export function sha256(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

/** Whether content with this review record may be served in the given mode. */
export function isServable(review: Review, mode: ReleaseMode): boolean {
  switch (review.status) {
    case "suspended":
      return false;
    case "draft":
      return mode === "development";
    case "source_checked":
      return mode !== "public_pilot";
    case "legal_reviewed":
      return true;
  }
}

function duplicates(ids: string[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const value of ids) {
    if (seen.has(value)) dup.add(value);
    seen.add(value);
  }
  return [...dup];
}

function reviewIssues(where: string, review: Review): string[] {
  const issues: string[] = [];
  const checked = review.sourceCheckedBy !== null && review.sourceCheckedAt !== null;
  const reviewed = review.legalReviewedBy !== null && review.legalReviewedAt !== null;
  if (review.status === "draft" && (checked || reviewed)) {
    issues.push(`${where}: status is draft but a check or review is recorded`);
  }
  if (review.status === "source_checked" && !checked) {
    issues.push(`${where}: source_checked needs sourceCheckedBy and sourceCheckedAt`);
  }
  if (review.status === "legal_reviewed" && !(checked && reviewed)) {
    issues.push(`${where}: legal_reviewed needs both the source check and the legal review recorded`);
  }
  if ((review.sourceCheckedBy === null) !== (review.sourceCheckedAt === null)) {
    issues.push(`${where}: sourceCheckedBy and sourceCheckedAt must be set together`);
  }
  if ((review.legalReviewedBy === null) !== (review.legalReviewedAt === null)) {
    issues.push(`${where}: legalReviewedBy and legalReviewedAt must be set together`);
  }
  return issues;
}

/** Two branches overlap when some set of facts could satisfy both. */
export function branchesOverlap(a: Branch, b: Branch): boolean {
  for (const [slot, values] of Object.entries(a.when)) {
    const other = b.when[slot];
    if (other && !values.some((value) => other.includes(value))) return false;
  }
  return true;
}

/**
 * Checks the schema cannot express: references resolve, keys are well formed,
 * quoted text is unchanged, and no set of facts can reach two branches.
 * Returns human-readable problems; an empty list means the bundle is consistent.
 * It cannot tell whether a passage really supports a claim. People check that.
 */
export function validateRelease(release: Release): string[] {
  const issues: string[] = [];
  const collections = {
    sources: release.sources,
    passages: release.passages,
    actions: release.actions,
    rules: release.rules,
    topics: release.topics,
    lessons: release.lessons,
    questions: release.questions,
  };
  for (const [name, items] of Object.entries(collections)) {
    for (const dup of duplicates(items.map((item) => item.id))) {
      issues.push(`${name}: duplicate id "${dup}"`);
    }
  }

  const sources = new Set(release.sources.map((s) => s.id));
  const passages = new Set(release.passages.map((p) => p.id));
  const actions = new Set(release.actions.map((a) => a.id));
  const topics = new Set(release.topics.map((t) => t.id));
  const lessons = new Map(release.lessons.map((l) => [l.id, l]));
  const questions = new Map(release.questions.map((q) => [q.id, q]));

  for (const source of release.sources) {
    issues.push(...reviewIssues(`source ${source.id}`, source.review));
  }

  for (const passage of release.passages) {
    if (!sources.has(passage.sourceId)) {
      issues.push(`passage ${passage.id}: unknown source "${passage.sourceId}"`);
    }
    if (sha256(passage.text) !== passage.sha256) {
      issues.push(`passage ${passage.id}: text does not match its sha256; the quote was edited`);
    }
  }

  for (const action of release.actions) {
    for (const pid of action.passageIds) {
      if (!passages.has(pid)) issues.push(`action ${action.id}: unknown passage "${pid}"`);
    }
  }

  for (const rule of release.rules) {
    const where = `rule ${rule.id}`;
    issues.push(...reviewIssues(where, rule.review));
    if (!topics.has(rule.topicId)) issues.push(`${where}: unknown topic "${rule.topicId}"`);
    if (!lessons.has(rule.lessonId)) issues.push(`${where}: unknown lesson "${rule.lessonId}"`);
    for (const dup of duplicates(rule.slots.map((s) => s.id))) {
      issues.push(`${where}: duplicate slot "${dup}"`);
    }
    for (const dup of duplicates(rule.branches.map((b) => b.id))) {
      issues.push(`${where}: duplicate branch "${dup}"`);
    }
    const slotValues = new Map(
      rule.slots.map((slot) => [slot.id, new Set(slot.options.map((o) => o.value))]),
    );
    for (const slot of rule.slots) {
      for (const dup of duplicates(slot.options.map((o) => o.value))) {
        issues.push(`${where}: slot ${slot.id} repeats option "${dup}"`);
      }
      if (slot.options.some((o) => o.value === "unknown")) {
        issues.push(`${where}: slot ${slot.id} must not define "unknown"; the app adds it`);
      }
    }
    for (const branch of rule.branches) {
      for (const [slot, values] of Object.entries(branch.when)) {
        const allowed = slotValues.get(slot);
        if (!allowed) {
          issues.push(`${where}: branch ${branch.id} uses unknown slot "${slot}"`);
          continue;
        }
        for (const value of values) {
          if (!allowed.has(value)) {
            issues.push(`${where}: branch ${branch.id} uses unknown value "${value}" for ${slot}`);
          }
        }
      }
      for (const pid of branch.passageIds) {
        if (!passages.has(pid)) issues.push(`${where}: branch ${branch.id} cites unknown passage "${pid}"`);
      }
      for (const aid of branch.actionIds) {
        if (!actions.has(aid)) issues.push(`${where}: branch ${branch.id} uses unknown action "${aid}"`);
      }
    }
    for (let i = 0; i < rule.branches.length; i += 1) {
      for (let j = i + 1; j < rule.branches.length; j += 1) {
        if (branchesOverlap(rule.branches[i], rule.branches[j])) {
          issues.push(
            `${where}: branches ${rule.branches[i].id} and ${rule.branches[j].id} can both match the same facts`,
          );
        }
      }
    }
  }

  for (const question of release.questions) {
    const where = `question ${question.id}`;
    issues.push(...reviewIssues(where, question.review));
    if (!lessons.has(question.lessonId)) issues.push(`${where}: unknown lesson "${question.lessonId}"`);
    for (const dup of duplicates(question.options.map((o) => o.id))) {
      issues.push(`${where}: duplicate option "${dup}"`);
    }
    const correct = question.options.filter((o) => o.correct).length;
    if (question.kind === "single" && correct !== 1) {
      issues.push(`${where}: a single-choice question needs exactly one correct option, found ${correct}`);
    }
    if (question.kind === "multi" && (correct === 0 || correct === question.options.length)) {
      issues.push(`${where}: a multi-select question needs both correct and incorrect options`);
    }
    for (const basis of question.legalBasis) {
      if (!passages.has(basis.passageId)) issues.push(`${where}: cites unknown passage "${basis.passageId}"`);
    }
    for (const aid of question.actionIds) {
      if (!actions.has(aid)) issues.push(`${where}: uses unknown action "${aid}"`);
    }
  }

  for (const lesson of release.lessons) {
    const where = `lesson ${lesson.id}`;
    issues.push(...reviewIssues(where, lesson.review));
    if (!topics.has(lesson.topicId)) issues.push(`${where}: unknown topic "${lesson.topicId}"`);
    for (const pid of lesson.reading?.passageIds ?? []) {
      if (!passages.has(pid)) issues.push(`${where}: reading cites unknown passage "${pid}"`);
    }
    for (const qid of lesson.questionIds) {
      const question = questions.get(qid);
      if (!question) issues.push(`${where}: unknown question "${qid}"`);
      else if (question.lessonId !== lesson.id) {
        issues.push(`${where}: question ${qid} belongs to lesson ${question.lessonId}`);
      }
    }
  }

  for (const topic of release.topics) {
    for (const lid of topic.lessonIds) {
      const lesson = lessons.get(lid);
      if (!lesson) issues.push(`topic ${topic.id}: unknown lesson "${lid}"`);
      else if (lesson.topicId !== topic.id) {
        issues.push(`topic ${topic.id}: lesson ${lid} belongs to topic ${lesson.topicId}`);
      }
    }
    if (topic.availability === "available" && topic.lessonIds.length === 0) {
      issues.push(`topic ${topic.id}: marked available but has no lessons`);
    }
  }

  issues.push(...reviewIssues("safetyReferral", release.safetyReferral.review));
  return issues;
}
