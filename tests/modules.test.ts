import { describe, expect, it } from "vitest";
import { MAX_CLARIFICATIONS } from "@/lib/assistant/types";
import { matchBranch } from "@/lib/assistant/match";
import { Release, type Rule } from "@/lib/content/schema";
import { validateRelease } from "@/lib/content/validate";
import { rawRelease } from "../content/release";

/**
 * Structural checks on the real modules. They cannot tell whether a passage
 * supports a claim; a person compares each quote with the official page.
 */
const release = Release.parse(rawRelease);

/** Every combination of answers a student could give to a rule's slots. */
function factCombinations(rule: Rule): Map<string, string>[] {
  return rule.slots.reduce<Map<string, string>[]>(
    (all, slot) => all.flatMap((facts) => slot.options.map((o) => new Map(facts).set(slot.id, o.value))),
    [new Map()],
  );
}

describe("real modules", () => {
  it("pass the content check", () => {
    expect(validateRelease(release)).toEqual([]);
  });

  it("stay drafts until a person checks them", () => {
    const reviews = [
      ...release.sources,
      ...release.rules,
      ...release.lessons,
      ...release.questions,
    ].map((item) => item.review);
    expect(reviews.every((r) => r.status === "draft" && r.draftedBy === "ai")).toBe(true);
  });

  it("quote text without website watermarks or stray whitespace", () => {
    for (const passage of release.passages) {
      expect(passage.text, passage.id).not.toMatch(/phi1|lawphi|âш/);
      expect(passage.text, passage.id).toBe(passage.text.trim());
    }
  });

  it("make every rule answerable within the clarifying limit", () => {
    for (const rule of release.rules) {
      expect(rule.slots.length, rule.id).toBeLessThanOrEqual(MAX_CLARIFICATIONS);
      for (const facts of factCombinations(rule)) {
        expect(matchBranch(rule, facts).kind, `${rule.id} ${JSON.stringify([...facts])}`).toBe("matched");
      }
    }
  });

  it("give every rule a starter and every ask a lesson to learn more", () => {
    for (const rule of release.rules) {
      expect(rule.starter, rule.id).toBeDefined();
      expect(rule.slots.every((s) => s.reason && s.check), rule.id).toBe(true);
    }
  });

  it("give every practiced question a prepared retry", () => {
    for (const lesson of release.lessons) {
      for (const qid of lesson.questionIds) {
        const question = release.questions.find((q) => q.id === qid)!;
        const variants = release.questions.filter((q) => q.variantGroup === question.variantGroup);
        expect(variants.length, qid).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("list each topic's lessons and no unused lessons", () => {
    const listed = new Set(release.topics.flatMap((t) => t.lessonIds));
    for (const lesson of release.lessons) expect(listed.has(lesson.id), lesson.id).toBe(true);
  });
});
