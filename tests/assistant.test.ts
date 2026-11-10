import { describe, expect, it } from "vitest";
import { giveFeedback } from "@/lib/assistant/feedback";
import { matchBranch } from "@/lib/assistant/match";
import { ask, BadRequestError, explainOrPrepared } from "@/lib/assistant/pipeline";
import { pick, quotedFrom } from "@/lib/assistant/text";
import type { AskRequest } from "@/lib/assistant/types";
import { buildContent } from "@/lib/content/release";
import {
  LlmUnavailableError,
  type ExplainInput,
  type ExplainOutput,
  type Llm,
  type RouteInput,
  type RouteOutput,
} from "@/lib/providers/llm";
import { sampleRelease } from "./fixtures/release";

const content = buildContent(sampleRelease(), "development");
const rule = content.rules.get("sample-borrowing")!;

/** A scripted stand-in for the model. It records what it was asked. */
function fakeLlm(route: RouteOutput, explain?: (input: ExplainInput) => ExplainOutput) {
  const calls = { route: [] as RouteInput[], explain: [] as ExplainInput[] };
  const llm: Llm = {
    async route(input) {
      calls.route.push(input);
      return route;
    },
    async explain(input) {
      calls.explain.push(input);
      if (!explain) throw new LlmUnavailableError("off");
      return explain(input);
    },
  };
  return { llm, calls };
}

const request = (overrides: Partial<AskRequest> = {}): AskRequest => ({
  question: "I am a member and nothing is overdue. Can I borrow a book?",
  language: "en",
  readingLevel: "high_school",
  clarifications: [],
  ...overrides,
});

const routed = (facts: RouteOutput["facts"] = []): RouteOutput => ({
  decision: "rule",
  ruleId: "sample-borrowing",
  facts,
});

describe("matchBranch", () => {
  const facts = (entries: Record<string, string>) => new Map(Object.entries(entries));
  it("matches as soon as the facts settle one branch", () => {
    expect(matchBranch(rule, facts({ member: "no" }))).toMatchObject({ kind: "matched", branch: { id: "not-member" } });
    expect(matchBranch(rule, facts({ member: "yes", overdue: "yes" }))).toMatchObject({
      kind: "matched",
      branch: { id: "member-overdue" },
    });
  });
  it("asks for the next fact a remaining branch needs", () => {
    expect(matchBranch(rule, facts({}))).toEqual({ kind: "need", slotId: "member" });
    expect(matchBranch(rule, facts({ member: "yes" }))).toEqual({ kind: "need", slotId: "overdue" });
  });
  it("gives no answer when a needed fact is unknown", () => {
    expect(matchBranch(rule, facts({ member: "unknown" }))).toEqual({ kind: "none" });
    expect(matchBranch(rule, facts({ member: "yes", overdue: "unknown" }))).toEqual({ kind: "none" });
  });
});

describe("text helpers", () => {
  it("falls back to English when no Filipino text is authored", () => {
    expect(pick({ en: "Hello" }, "fil")).toBe("Hello");
    expect(pick({ en: "Hello", fil: "Kumusta" }, "taglish")).toBe("Kumusta");
    expect(pick({ en: "Hello", fil: "Kumusta" }, "en")).toBe("Hello");
  });
  it("accepts only literal quotes", () => {
    expect(quotedFrom("NOTHING is   overdue", "I am a member and nothing is overdue.")).toBe(true);
    expect(quotedFrom("no overdue books", "I am a member and nothing is overdue.")).toBe(false);
    expect(quotedFrom("", "anything")).toBe(false);
  });
});

describe("ask", () => {
  it("answers from the matched branch when the student stated every fact", async () => {
    const { llm } = fakeLlm(
      routed([
        { slotId: "member", value: "yes", evidence: "I am a member" },
        { slotId: "overdue", value: "no", evidence: "nothing is overdue" },
      ]),
      () => ({ text: "You are a member, so you may borrow one book.", citedPassageIds: ["charter-s1"] }),
    );
    const reply = await ask(content, llm, request());
    expect(reply).toMatchObject({
      kind: "answer",
      outcome: "yes",
      shortAnswer: "Yes. You may borrow one book.",
      why: "You are a member, so you may borrow one book.",
      generation: "live",
      whatYouCanDo: [{ text: "Show your library card." }],
      learnMore: { lessonId: "sample-lesson", title: "Borrowing basics" },
      trust: "ai_draft_unchecked",
    });
    if (reply.kind !== "answer") throw new Error("expected an answer");
    expect(reply.legalBasis).toEqual([
      expect.objectContaining({
        passageId: "charter-s1",
        locator: "Sec. 1",
        text: "Members may borrow one book at a time.",
        trust: "ai_draft_unchecked",
      }),
    ]);
  });

  it("ignores a fact the model claims but the student never wrote", async () => {
    const { llm } = fakeLlm(
      routed([
        { slotId: "member", value: "yes", evidence: "I am a member" },
        { slotId: "overdue", value: "no", evidence: "I have no overdue books" },
      ]),
    );
    const reply = await ask(content, llm, request());
    expect(reply).toMatchObject({ kind: "clarify", slotId: "overdue", round: 1 });
  });

  it("ignores facts with values the rule does not define", async () => {
    const { llm } = fakeLlm(routed([{ slotId: "member", value: "maybe", evidence: "I am a member" }]));
    expect(await ask(content, llm, request())).toMatchObject({ kind: "clarify", slotId: "member" });
  });

  it("asks one prepared question at a time and offers 'I don't know'", async () => {
    const { llm } = fakeLlm(routed());
    const reply = await ask(content, llm, request({ question: "Pwede ba akong humiram?", language: "fil" }));
    expect(reply).toEqual({
      kind: "clarify",
      ruleId: "sample-borrowing",
      slotId: "member",
      question: "Miyembro ka ba ng aklatan?",
      options: [
        { value: "yes", label: "Oo" },
        { value: "no", label: "Hindi" },
        { value: "unknown", label: "Hindi ko alam" },
      ],
      round: 1,
    });
  });

  it("uses the student's clarifying answers and keeps to the chosen rule", async () => {
    const { llm, calls } = fakeLlm({ decision: "out_of_scope", ruleId: null, facts: [] });
    const reply = await ask(
      content,
      llm,
      request({
        question: "Can I borrow?",
        ruleId: "sample-borrowing",
        clarifications: [
          { slotId: "member", value: "yes" },
          { slotId: "overdue", value: "yes" },
        ],
      }),
    );
    expect(reply).toMatchObject({ kind: "answer", outcome: "depends", generation: "prepared" });
    expect(calls.route[0].catalog.map((r) => r.id)).toEqual(["sample-borrowing"]);
    expect(calls.route[0].replies).toEqual([
      { question: "Are you a member of the library?", answer: "Yes" },
      { question: "Do you have an overdue book?", answer: "Yes" },
    ]);
  });

  it("lets the student's own answer override what the model read", async () => {
    const { llm } = fakeLlm(routed([{ slotId: "member", value: "yes", evidence: "I am a member" }]));
    const reply = await ask(
      content,
      llm,
      request({ ruleId: "sample-borrowing", clarifications: [{ slotId: "member", value: "no" }] }),
    );
    expect(reply).toMatchObject({ kind: "answer", outcome: "no" });
  });

  it("stops after two clarifying questions instead of guessing", async () => {
    const { llm } = fakeLlm(routed());
    const reply = await ask(
      content,
      llm,
      request({
        question: "Can I borrow?",
        ruleId: "sample-borrowing",
        clarifications: [
          { slotId: "member", value: "yes" },
          { slotId: "overdue", value: "unknown" },
        ],
      }),
    );
    expect(reply).toMatchObject({ kind: "insufficient", learnMore: { lessonId: "sample-lesson" } });
  });

  it("says so when the sources do not cover the question", async () => {
    const { llm } = fakeLlm({ decision: "out_of_scope", ruleId: null, facts: [] });
    expect(await ask(content, llm, request({ question: "How do I file taxes?" }))).toMatchObject({
      kind: "out_of_scope",
      coveredTopics: ["Borrowing a book"],
    });
  });

  it("treats a rule the bundle does not serve as out of scope", async () => {
    const { llm } = fakeLlm({ decision: "rule", ruleId: "invented-rule", facts: [] });
    expect(await ask(content, llm, request())).toMatchObject({ kind: "out_of_scope" });
  });

  it("returns the fixed referral for serious risk, without an answer", async () => {
    const { llm, calls } = fakeLlm({ decision: "serious_risk", ruleId: "sample-borrowing", facts: [] });
    expect(await ask(content, llm, request({ language: "fil" }))).toEqual({
      kind: "safety",
      message: "Makipag-usap sa taong makatutulong.",
      actions: [{ label: "Call the test line", url: "tel:000" }],
    });
    expect(calls.explain).toHaveLength(0);
  });

  it("rejects malformed turns", async () => {
    const { llm } = fakeLlm(routed());
    await expect(ask(content, llm, request({ question: "   " }))).rejects.toThrow(BadRequestError);
    await expect(ask(content, llm, request({ ruleId: "nope" }))).rejects.toThrow(BadRequestError);
    await expect(
      ask(content, llm, request({ clarifications: [{ slotId: "member", value: "yes" }] })),
    ).rejects.toThrow(BadRequestError);
    await expect(
      ask(
        content,
        llm,
        request({ ruleId: "sample-borrowing", clarifications: [{ slotId: "member", value: "sometimes" }] }),
      ),
    ).rejects.toThrow(BadRequestError);
  });
});

describe("explainOrPrepared", () => {
  const input: ExplainInput = {
    purpose: "answer",
    language: "en",
    readingLevel: "college",
    context: "question",
    conclusion: "Yes.",
    reviewedExplanation: "The reviewed text.",
    passages: [{ id: "charter-s1", sourceTitle: "Sample Charter", locator: "Sec. 1", text: "..." }],
  };
  const prepared = { text: "The reviewed text.", generation: "prepared" };

  it("keeps the reviewed text when the model is off or fails", async () => {
    expect(await explainOrPrepared(null, input)).toEqual(prepared);
    expect(await explainOrPrepared(fakeLlm(routed()).llm, input)).toEqual(prepared);
  });

  it("keeps the reviewed text when the model's output is out of bounds", async () => {
    const tooLong = fakeLlm(routed(), () => ({ text: "x".repeat(901), citedPassageIds: [] })).llm;
    const empty = fakeLlm(routed(), () => ({ text: "  ", citedPassageIds: [] })).llm;
    const strayCitation = fakeLlm(routed(), () => ({ text: "Fine.", citedPassageIds: ["other"] })).llm;
    expect(await explainOrPrepared(tooLong, input)).toEqual(prepared);
    expect(await explainOrPrepared(empty, input)).toEqual(prepared);
    expect(await explainOrPrepared(strayCitation, input)).toEqual(prepared);
  });
});

describe("giveFeedback", () => {
  const base = { language: "en", readingLevel: "high_school" } as const;

  it("scores a correct answer without calling the model", async () => {
    const { llm, calls } = fakeLlm(routed(), () => ({ text: "unused", citedPassageIds: [] }));
    const feedback = await giveFeedback(content, llm, { ...base, questionId: "q-single", selectedIds: ["a"] });
    expect(feedback).toMatchObject({
      score: { correct: true },
      explanation: "A member with nothing overdue may borrow one book.",
      generation: "prepared",
      optionNotes: [],
      steps: ["Check membership.", "Check for overdue books."],
      trust: "ai_draft_unchecked",
    });
    expect(feedback.legalBasis[0]).toMatchObject({ passageId: "charter-s1", note: "Sets the one-book limit." });
    expect(calls.explain).toHaveLength(0);
  });

  it("explains a wrong answer from the reviewed rationale", async () => {
    const { llm, calls } = fakeLlm(routed(), () => ({ text: "Sec. 1 allows only one.", citedPassageIds: [] }));
    const feedback = await giveFeedback(content, llm, { ...base, questionId: "q-single", selectedIds: ["b"] });
    expect(feedback.score.correct).toBe(false);
    expect(feedback).toMatchObject({ explanation: "Sec. 1 allows only one.", generation: "live" });
    expect(feedback.optionNotes.map((n) => n.optionId)).toEqual(["a", "b"]);
    expect(calls.explain[0]).toMatchObject({ purpose: "mistake", conclusion: "Yes, one book." });
  });

  it("still gives prepared feedback with the model switched off", async () => {
    const feedback = await giveFeedback(content, null, { ...base, questionId: "q-multi", selectedIds: ["member", "shirt"] });
    expect(feedback).toMatchObject({ score: { correct: false }, generation: "prepared" });
    expect(feedback.optionNotes.map((n) => n.optionId)).toEqual(["overdue", "shirt"]);
  });

  it("rejects a question that is not being served", async () => {
    await expect(
      giveFeedback(content, null, { ...base, questionId: "missing", selectedIds: ["a"] }),
    ).rejects.toThrow(BadRequestError);
  });
});
