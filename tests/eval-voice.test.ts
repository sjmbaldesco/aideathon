import { describe, expect, it } from "vitest";
import { wordErrorRate, words } from "../scripts/eval/eval-voice";

describe("voice test scoring", () => {
  it("ignores punctuation and capitals", () => {
    expect(words("Pwede ba, Saturday?")).toEqual(["pwede", "ba", "saturday"]);
    expect(wordErrorRate("Pwede ba ang student discount?", "pwede ba ang Student Discount")).toBe(0);
  });

  it("counts substitutions, insertions and deletions per reference word", () => {
    expect(wordErrorRate("a b c d", "a x c d")).toBe(0.25);
    expect(wordErrorRate("a b c d", "a b c d e")).toBe(0.25);
    expect(wordErrorRate("a b c d", "a b")).toBe(0.5);
  });
});
