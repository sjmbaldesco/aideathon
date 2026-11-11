import { describe, expect, it } from "vitest";
import { InvalidAnswerError, lessonProgress, pickRetry, scoreAnswer } from "@/lib/quiz/score";
import { sampleRelease } from "../content/sample/release";

const [single, variant, multi] = sampleRelease().questions;

describe("scoreAnswer", () => {
  it("scores a single-choice answer against the key", () => {
    expect(scoreAnswer(single, ["a"]).correct).toBe(true);
    expect(scoreAnswer(single, ["b"]).correct).toBe(false);
  });

  it("needs the exact keyed set for multi-select", () => {
    expect(scoreAnswer(multi, ["member", "overdue"]).correct).toBe(true);
    expect(scoreAnswer(multi, ["overdue", "member"]).correct).toBe(true);
    expect(scoreAnswer(multi, ["member"]).correct).toBe(false);
    expect(scoreAnswer(multi, ["member", "overdue", "shirt"]).correct).toBe(false);
  });

  it("reports each option so the UI can show what was missed", () => {
    const score = scoreAnswer(multi, ["member", "shirt"]);
    expect(score.options).toEqual([
      { id: "member", selected: true, correct: true },
      { id: "overdue", selected: false, correct: true },
      { id: "shirt", selected: true, correct: false },
    ]);
  });

  it("rejects answers that do not fit the question", () => {
    expect(() => scoreAnswer(single, [])).toThrow(InvalidAnswerError);
    expect(() => scoreAnswer(single, ["a", "b"])).toThrow(InvalidAnswerError);
    expect(() => scoreAnswer(single, ["zzz"])).toThrow(InvalidAnswerError);
    expect(() => scoreAnswer(multi, [])).toThrow(InvalidAnswerError);
    expect(() => scoreAnswer(multi, ["member", "member"])).toThrow(InvalidAnswerError);
  });
});

describe("lessonProgress", () => {
  it("uses the latest attempt at each question", () => {
    const ids = ["q-single", "q-multi"];
    expect(lessonProgress(ids, [])).toEqual({ attempted: 0, total: 2, complete: false, mastered: false });
    const attempts = [
      { questionId: "q-single", correct: false },
      { questionId: "q-multi", correct: true },
    ];
    expect(lessonProgress(ids, attempts)).toMatchObject({ complete: true, mastered: false });
    expect(lessonProgress(ids, [...attempts, { questionId: "q-single", correct: true }]).mastered).toBe(true);
  });
});

describe("pickRetry", () => {
  const pool = [single, variant, multi];
  it("offers a prepared variant on the same rule", () => {
    expect(pickRetry(single, pool, new Set(["q-single"]))).toEqual({ question: variant, repeat: false });
  });
  it("repeats the question and says so when no variant exists", () => {
    expect(pickRetry(multi, pool, new Set())).toEqual({ question: multi, repeat: true });
  });
});
