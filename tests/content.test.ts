import { describe, expect, it } from "vitest";
import { toPublicContent } from "@/lib/content/views";
import { buildContent, trustLabel } from "@/lib/content/release";
import { Release } from "@/lib/content/schema";
import { branchesOverlap, isServable, validateRelease } from "@/lib/content/validate";
import { rawRelease } from "../content/release";
import { checked, reviewed, sampleRelease } from "../content/sample/release";

describe("validateRelease", () => {
  it("accepts a consistent bundle", () => {
    expect(validateRelease(sampleRelease())).toEqual([]);
  });

  it("catches a passage whose text was edited after hashing", () => {
    const release = sampleRelease();
    release.passages[0].text += " Always.";
    expect(validateRelease(release).join("\n")).toContain("does not match its sha256");
  });

  it("catches references that do not resolve", () => {
    const release = sampleRelease();
    release.rules[0].branches[0].passageIds = ["missing"];
    release.questions[0].actionIds = ["missing-action"];
    release.lessons[0].questionIds.push("missing-question");
    const issues = validateRelease(release).join("\n");
    expect(issues).toContain('cites unknown passage "missing"');
    expect(issues).toContain('unknown action "missing-action"');
    expect(issues).toContain('unknown question "missing-question"');
  });

  it("catches answer keys that cannot be scored", () => {
    const release = sampleRelease();
    release.questions[0].options[1].correct = true;
    for (const option of release.questions[2].options) option.correct = true;
    const issues = validateRelease(release).join("\n");
    expect(issues).toContain("exactly one correct option, found 2");
    expect(issues).toContain("needs both correct and incorrect options");
  });

  it("catches two branches that the same facts could reach", () => {
    const release = sampleRelease();
    release.rules[0].branches[1].when = { member: ["yes"] };
    expect(validateRelease(release).join("\n")).toContain("can both match the same facts");
  });

  it("reserves the value the app adds for 'I don't know'", () => {
    const release = sampleRelease();
    release.rules[0].slots[0].options.push({ value: "unknown", label: { en: "Unknown" } });
    expect(validateRelease(release).join("\n")).toContain('must not define "unknown"');
  });

  it("refuses a review status without the record that earns it", () => {
    const release = sampleRelease();
    release.rules[0].review = { ...release.rules[0].review, status: "legal_reviewed" };
    release.lessons[0].review = { ...release.lessons[0].review, status: "source_checked" };
    const issues = validateRelease(release).join("\n");
    expect(issues).toContain("legal_reviewed needs both");
    expect(issues).toContain("source_checked needs sourceCheckedBy");
  });

  it("rejects fields the schema does not know", () => {
    const release = { ...sampleRelease(), extra: true };
    expect(Release.safeParse(release).success).toBe(false);
  });
});

describe("branchesOverlap", () => {
  const branch = (when: Record<string, string[]>) => ({ ...sampleRelease().rules[0].branches[0], when });
  it("is false when one shared slot has no value in common", () => {
    expect(branchesOverlap(branch({ a: ["x"] }), branch({ a: ["y"], b: ["z"] }))).toBe(false);
  });
  it("is true when the branches constrain different slots", () => {
    expect(branchesOverlap(branch({ a: ["x"] }), branch({ b: ["z"] }))).toBe(true);
  });
});

describe("release modes", () => {
  it("serves drafts only in development", () => {
    expect(buildContent(sampleRelease(), "development").rules.size).toBe(1);
    const demo = buildContent(sampleRelease(), "controlled_demo");
    expect(demo.rules.size).toBe(0);
    expect(demo.questions.size).toBe(0);
    expect(demo.topics.every((t) => t.availability === "coming_soon")).toBe(true);
  });

  it("withholds a checked rule whose source is still a draft", () => {
    const release = sampleRelease();
    release.rules[0].review = checked;
    release.lessons[0].review = checked;
    for (const question of release.questions) question.review = checked;
    expect(buildContent(release, "controlled_demo").rules.size).toBe(0);

    release.sources[0].review = checked;
    const demo = buildContent(release, "controlled_demo");
    expect(demo.rules.size).toBe(1);
    expect(demo.topics[0].availability).toBe("available");
    expect(buildContent(release, "public_pilot").rules.size).toBe(0);
  });

  it("serves legally reviewed content everywhere and suspended content nowhere", () => {
    expect(isServable(reviewed, "public_pilot")).toBe(true);
    expect(isServable({ ...reviewed, status: "suspended" }, "development")).toBe(false);
  });

  it("throws on an inconsistent bundle instead of serving part of it", () => {
    const release = sampleRelease();
    release.passages[0].sha256 = "0".repeat(64);
    expect(() => buildContent(release, "development")).toThrow(/inconsistent/);
  });

  it("never rounds a review label up", () => {
    const draft = sampleRelease().rules[0].review;
    expect(trustLabel(draft)).toBe("ai_draft_unchecked");
    expect(trustLabel({ ...draft, draftedBy: "human" })).toBe("draft_unchecked");
    expect(trustLabel(checked)).toBe("source_checked");
    expect(trustLabel(reviewed)).toBe("legal_reviewed");
  });
});

describe("the shipped bundle", () => {
  it("is consistent", () => {
    expect(validateRelease(Release.parse(rawRelease))).toEqual([]);
  });
});

describe("toPublicContent", () => {
  const view = toPublicContent(buildContent(sampleRelease(), "development"), true);

  it("never sends answer keys, rationales or prepared explanations to the browser", () => {
    const sent = JSON.stringify(view);
    for (const secret of ['"correct"', '"rationale"', '"explanation"', "Sec. 1 allows one book."]) {
      expect(sent).not.toContain(secret);
    }
  });

  it("lists lessons with their reading, the sources they cite and the Ask shortcuts", () => {
    expect(view.lessons[0]).toMatchObject({ id: "sample-lesson", trust: "ai_draft_unchecked" });
    expect(view.lessons[0].reading?.paragraphs).toHaveLength(3);
    expect(view.lessons[0].questions.map((q) => q.id)).toEqual(["q-single", "q-multi"]);
    expect(view.sources[0]).toMatchObject({ id: "sample-charter", lessonIds: ["sample-lesson"] });
    expect(view.sources[0].passages.map((p) => p.locator)).toEqual(["Sec. 1", "Sec. 2"]);
    expect(view.starters).toEqual([
      { ruleId: "sample-borrowing", topicId: "sample-topic", text: expect.objectContaining({ en: "Borrowing a library book" }) },
    ]);
    expect(view).toMatchObject({ sample: true, askAvailable: true });
  });

  it("withholds a lesson whose reading cites a passage that is not served", () => {
    const release = sampleRelease();
    release.lessons[0].reading!.passageIds = ["missing"];
    expect(() => buildContent(release, "development")).toThrow(/reading cites unknown passage/);
  });
});
