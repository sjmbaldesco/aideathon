/**
 * A made-up bundle for testing the engine and the screens. "Sample Library
 * Charter" is not a real law and nothing here is legal content. Real modules
 * live in content/release and are written from official sources.
 *
 * The tests build on it, and `LAWLO_SAMPLE_CONTENT=1` loads it into a local
 * development server so every screen can be seen before real modules exist.
 * It is never loaded in a production build.
 */
import type { Release, Review } from "@/lib/content/schema";
import { sha256 } from "@/lib/content/validate";

const draft: Review = {
  status: "draft",
  draftedBy: "ai",
  sourceCheckedBy: null,
  sourceCheckedAt: null,
  legalReviewedBy: null,
  legalReviewedAt: null,
};

export const checked: Review = {
  ...draft,
  status: "source_checked",
  draftedBy: "human",
  sourceCheckedBy: "Test Checker",
  sourceCheckedAt: "2026-01-02",
};

export const reviewed: Review = {
  ...checked,
  status: "legal_reviewed",
  legalReviewedBy: "Test Lawyer",
  legalReviewedAt: "2026-01-03",
};

const passage = (id: string, locator: string, text: string) => ({
  id,
  sourceId: "sample-charter",
  locator,
  text,
  sha256: sha256(text),
});

const both = (text: string) => ({ high_school: { en: text }, college: { en: `${text} (college)` } });

/** A fresh copy each call, so a test can change it freely. */
export function sampleRelease(): Release {
  return {
    releaseVersion: "test",
    sources: [
      {
        id: "sample-charter",
        title: "Sample Library Charter (test fixture, not a real law)",
        shortTitle: "Sample Charter",
        authority: "Test fixture",
        url: "https://example.com/sample-charter",
        retrievedAt: "2026-01-01",
        effectiveDate: null,
        review: draft,
      },
    ],
    passages: [
      passage("charter-s1", "Sec. 1", "Members may borrow one book at a time."),
      passage("charter-s2", "Sec. 2", "A member with an overdue book may borrow again after returning it."),
    ],
    actions: [
      { id: "show-card", text: { en: "Show your library card.", fil: "Ipakita ang iyong library card." }, passageIds: ["charter-s1"] },
      { id: "return-book", text: { en: "Return the overdue book first." }, passageIds: ["charter-s2"] },
    ],
    rules: [
      {
        id: "sample-borrowing",
        topicId: "sample-topic",
        title: { en: "Borrowing a book", fil: "Paghiram ng aklat" },
        summary: "Whether a student can borrow a book from the sample library.",
        examples: ["Can I borrow a book?", "Pwede ba akong humiram ng libro?"],
        starter: { en: "Borrowing a library book", fil: "Paghiram ng aklat sa aklatan" },
        slots: [
          {
            id: "member",
            question: { en: "Are you a member of the library?", fil: "Miyembro ka ba ng aklatan?" },
            reason: {
              en: "I ask because only members may borrow.",
              fil: "Tinatanong ko dahil mga miyembro lang ang maaaring humiram.",
            },
            check: { en: "Look for your library card, or ask at the front desk." },
            options: [
              { value: "yes", label: { en: "Yes", fil: "Oo" } },
              { value: "no", label: { en: "No", fil: "Hindi" } },
            ],
          },
          {
            id: "overdue",
            question: { en: "Do you have an overdue book?" },
            reason: { en: "An overdue book has to come back before a new loan." },
            check: { en: "Ask the librarian to look up your record." },
            options: [
              { value: "yes", label: { en: "Yes" } },
              { value: "no", label: { en: "No" } },
            ],
          },
        ],
        branches: [
          {
            id: "not-member",
            when: { member: ["no"] },
            outcome: "no",
            shortAnswer: { en: "No. Only members may borrow.", fil: "Hindi. Mga miyembro lang ang maaaring humiram." },
            explanation: both("Borrowing is for members."),
            passageIds: ["charter-s1"],
            actionIds: [],
          },
          {
            id: "member-clear",
            when: { member: ["yes"], overdue: ["no"] },
            outcome: "yes",
            shortAnswer: { en: "Yes. You may borrow one book." },
            explanation: both("Members may borrow one book at a time."),
            passageIds: ["charter-s1"],
            actionIds: ["show-card"],
          },
          {
            id: "member-overdue",
            when: { member: ["yes"], overdue: ["yes"] },
            outcome: "depends",
            shortAnswer: { en: "Not yet. Return the overdue book first." },
            explanation: both("An overdue book must come back before a new loan."),
            passageIds: ["charter-s1", "charter-s2"],
            actionIds: ["return-book"],
          },
        ],
        lessonId: "sample-lesson",
        review: draft,
      },
    ],
    topics: [
      {
        id: "sample-topic",
        title: { en: "Sample: library rules", fil: "Sample: mga tuntunin sa aklatan" },
        icon: "school",
        availability: "available",
        lessonIds: ["sample-lesson"],
      },
      { id: "empty-topic", title: { en: "Empty topic" }, icon: "home", availability: "coming_soon", lessonIds: [] },
    ],
    lessons: [
      {
        id: "sample-lesson",
        topicId: "sample-topic",
        title: { en: "Borrowing basics", fil: "Mga batayan ng paghiram" },
        summary: { en: "Who may borrow, and when.", fil: "Sino ang maaaring humiram, at kailan." },
        reading: {
          paragraphs: [
            {
              en: "If you are a member of the sample library, you may borrow one book at a time.",
              fil: "Kung miyembro ka ng sample na aklatan, maaari kang humiram ng isang aklat sa bawat pagkakataon.",
            },
            { en: "If you have an overdue book, return it first. After that you may borrow again." },
            { en: "Bring your library card when you borrow." },
          ],
          passageIds: ["charter-s1", "charter-s2"],
          tip: { en: "Remember this one: being a member matters more than which book you want." },
        },
        questionIds: ["q-single", "q-multi"],
        review: draft,
      },
    ],
    questions: [
      {
        id: "q-single",
        lessonId: "sample-lesson",
        kind: "single",
        title: { en: "What can Ana do?" },
        situation: { en: "Ana is a member with no overdue books." },
        prompt: { en: "Can Ana borrow a book?" },
        options: [
          { id: "a", text: { en: "Yes, one book." }, correct: true, rationale: { en: "Sec. 1 allows one book." } },
          { id: "b", text: { en: "Yes, any number." }, correct: false, rationale: { en: "Sec. 1 limits it to one." } },
          { id: "c", text: { en: "No." }, correct: false, rationale: { en: "Members may borrow." } },
        ],
        explanation: both("A member with nothing overdue may borrow one book."),
        steps: [{ en: "Check membership." }, { en: "Check for overdue books." }],
        legalBasis: [{ passageId: "charter-s1", note: { en: "Sets the one-book limit." } }],
        actionIds: ["show-card"],
        variantGroup: "borrow-single",
        review: draft,
      },
      {
        id: "q-single-variant",
        lessonId: "sample-lesson",
        kind: "single",
        title: { en: "What can Ben do?" },
        situation: { en: "Ben is not a member." },
        prompt: { en: "Can Ben borrow a book?" },
        options: [
          { id: "a", text: { en: "Yes." }, correct: false, rationale: { en: "Only members may borrow." } },
          { id: "b", text: { en: "No." }, correct: true, rationale: { en: "Sec. 1 covers members only." } },
        ],
        explanation: both("Borrowing is for members."),
        steps: [],
        legalBasis: [{ passageId: "charter-s1", note: { en: "Covers members only." } }],
        actionIds: [],
        variantGroup: "borrow-single",
        review: draft,
      },
      {
        id: "q-multi",
        lessonId: "sample-lesson",
        kind: "multi",
        title: { en: "Which facts matter?" },
        situation: { en: "Cara wants to borrow a book." },
        prompt: { en: "Tap every fact that changes the answer." },
        options: [
          { id: "member", text: { en: "She is a member." }, correct: true, rationale: { en: "Membership decides it." } },
          { id: "overdue", text: { en: "She has an overdue book." }, correct: true, rationale: { en: "Sec. 2 applies." } },
          { id: "shirt", text: { en: "She wears a blue shirt." }, correct: false, rationale: { en: "Clothing is irrelevant." } },
        ],
        explanation: both("Membership and overdue books are what count."),
        steps: [],
        legalBasis: [
          { passageId: "charter-s1", note: { en: "Membership." } },
          { passageId: "charter-s2", note: { en: "Overdue books." } },
        ],
        actionIds: [],
        variantGroup: "borrow-facts",
        review: draft,
      },
    ],
    safetyReferral: {
      id: "serious-risk",
      message: { en: "Please talk to a person who can help.", fil: "Makipag-usap sa taong makatutulong." },
      actions: [{ label: { en: "Call the test line" }, url: "tel:000" }],
      review: draft,
    },
  };
}
