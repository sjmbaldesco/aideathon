import type { Content } from "../content/release";
import { trustLabel } from "../content/release";
import type { Language, Rule } from "../content/schema";
import type { CatalogRule, ExplainInput, Llm } from "../providers/llm";
import { matchBranch, UNKNOWN } from "./match";
import { pick, quotedFrom } from "./text";
import {
  MAX_CLARIFICATIONS,
  type AskRequest,
  type AskResponse,
  type Citation,
  type NextStep,
  type UsedFact,
} from "./types";

/** The request is malformed or refers to content that is not being served. */
export class BadRequestError extends Error {}

const MAX_EXPLANATION_CHARS = 900;

const copy = {
  outOfScope: {
    en: "Our compiled sources do not cover this yet, so I can't give a supported answer.",
    fil: "Hindi pa ito saklaw ng aming mga pinagkunan, kaya hindi ako makapagbibigay ng sagot na may batayan.",
  },
  insufficient: {
    en: "I can't give a supported answer without that detail. The lesson below explains what matters and why.",
    fil: "Hindi ako makapagbibigay ng sagot na may batayan kung wala ang detalyeng iyon. Ipinapaliwanag ng aralin sa ibaba kung ano ang mahalaga at bakit.",
  },
  noBranch: {
    en: "Our compiled sources do not cover this exact situation, so I can't give a supported answer.",
    fil: "Hindi saklaw ng aming mga pinagkunan ang eksaktong sitwasyong ito, kaya hindi ako makapagbibigay ng sagot na may batayan.",
  },
  unknownOption: { en: "I don't know", fil: "Hindi ko alam" },
};

/** What the router sees of one rule. Exported so the routing test sends exactly this. */
export function catalogEntry(rule: Rule): CatalogRule {
  return {
    id: rule.id,
    title: rule.title.en,
    summary: rule.summary,
    examples: rule.examples,
    slots: rule.slots.map((slot) => ({
      id: slot.id,
      question: slot.question.en,
      options: slot.options.map((o) => ({ value: o.value, label: o.label.en })),
    })),
  };
}

export function citationsFor(content: Content, passageIds: readonly string[]): Citation[] {
  return passageIds.flatMap((pid) => {
    const passage = content.passages.get(pid);
    const source = passage && content.sources.get(passage.sourceId);
    if (!passage || !source) return [];
    return [
      {
        passageId: passage.id,
        sourceTitle: source.shortTitle,
        locator: passage.locator,
        text: passage.text,
        url: source.url,
        retrievedAt: source.retrievedAt,
        trust: trustLabel(source.review),
      },
    ];
  });
}

function nextSteps(content: Content, actionIds: readonly string[], language: Language): NextStep[] {
  return actionIds.flatMap((aid) => {
    const action = content.actions.get(aid);
    return action ? [{ text: pick(action.text, language), referralUrl: action.referralUrl }] : [];
  });
}

function usedFacts(rule: Rule, facts: ReadonlyMap<string, string>, language: Language): UsedFact[] {
  return rule.slots.flatMap((slot) => {
    const value = facts.get(slot.id);
    if (value === undefined) return [];
    const option = slot.options.find((o) => o.value === value);
    return [{ slotId: slot.id, label: option ? pick(option.label, language) : pick(copy.unknownOption, language) }];
  });
}

function learnMore(content: Content, rule: Rule, language: Language) {
  const lesson = content.lessons.get(rule.lessonId);
  if (!lesson) throw new Error(`Rule ${rule.id} points at a lesson that is not being served.`);
  return { lessonId: lesson.id, title: pick(lesson.title, language) };
}

/**
 * Rewords reviewed text with the model, or returns the reviewed text unchanged
 * when the model is off, fails, or returns something outside the bounds.
 * A model failure therefore never blocks an answer and never changes it.
 */
export async function explainOrPrepared(
  llm: Llm | null,
  input: ExplainInput,
): Promise<{ text: string; generation: "live" | "prepared" }> {
  const prepared = { text: input.reviewedExplanation, generation: "prepared" as const };
  if (!llm) return prepared;
  try {
    const output = await llm.explain(input);
    const text = output.text.trim();
    const allowed = new Set(input.passages.map((p) => p.id));
    const citesOnlySupplied = output.citedPassageIds.every((pid) => allowed.has(pid));
    // A rewording may run a little longer than the text it rewords, never several times longer.
    const maxChars = Math.max(MAX_EXPLANATION_CHARS, input.reviewedExplanation.length * 2);
    if (text.length === 0 || text.length > maxChars || !citesOnlySupplied) {
      return prepared;
    }
    return { text, generation: "live" };
  } catch {
    return prepared;
  }
}

/**
 * Answers one Ask turn.
 *
 * The model proposes a rule and facts; this function checks every proposal
 * against the content bundle and the student's own words, then lets
 * `matchBranch` decide. The short answer, sources, next steps and lesson link
 * always come from the matched branch.
 */
export async function ask(content: Content, llm: Llm, request: AskRequest): Promise<AskResponse> {
  const { language, readingLevel } = request;
  const question = request.question.trim();
  if (question.length === 0) throw new BadRequestError("Ask a question first.");
  if (request.clarifications.length > MAX_CLARIFICATIONS) {
    throw new BadRequestError("Too many clarifying answers.");
  }

  const pinned = request.ruleId ? content.rules.get(request.ruleId) : undefined;
  if (request.ruleId && !pinned) throw new BadRequestError("That topic is not available.");
  if (!pinned && request.clarifications.length > 0) {
    throw new BadRequestError("Clarifying answers need the rule they belong to.");
  }

  const answered = new Map<string, string>();
  for (const reply of request.clarifications) {
    const slot = pinned?.slots.find((s) => s.id === reply.slotId);
    const valid = slot && (reply.value === UNKNOWN || slot.options.some((o) => o.value === reply.value));
    if (!slot || !valid || answered.has(reply.slotId)) {
      throw new BadRequestError("A clarifying answer does not fit the question that was asked.");
    }
    answered.set(reply.slotId, reply.value);
  }

  const routed = await llm.route({
    question,
    replies: [...answered].map(([slotId, value]) => {
      const slot = pinned!.slots.find((s) => s.id === slotId)!;
      const option = slot.options.find((o) => o.value === value);
      return { question: slot.question.en, answer: option ? option.label.en : copy.unknownOption.en };
    }),
    catalog: (pinned ? [pinned] : [...content.rules.values()]).map(catalogEntry),
  });

  if (routed.decision === "serious_risk") {
    const referral = content.safetyReferral;
    return {
      kind: "safety",
      message: pick(referral.message, language),
      actions: referral.actions.map((a) => ({ label: pick(a.label, language), url: a.url })),
      trust: trustLabel(referral.review),
    };
  }

  // A follow-up turn stays on the rule the first turn chose; the model is then
  // only reading facts. On a first turn the model's choice must be a served rule.
  const rule =
    pinned ?? (routed.decision === "rule" && routed.ruleId ? content.rules.get(routed.ruleId) : undefined);
  if (!rule) {
    return {
      kind: "out_of_scope",
      message: pick(copy.outOfScope, language),
      coveredTopics: content.topics
        .filter((topic) => [...content.rules.values()].some((r) => r.topicId === topic.id))
        .map((topic) => pick(topic.title, language)),
    };
  }

  // The student's own answers win. A fact from the model counts only when it
  // names a real option and quotes the student's question word for word.
  const facts = new Map(answered);
  for (const fact of routed.facts) {
    const slot = rule.slots.find((s) => s.id === fact.slotId);
    if (!slot || facts.has(slot.id)) continue;
    if (!slot.options.some((o) => o.value === fact.value)) continue;
    if (!quotedFrom(fact.evidence, question)) continue;
    facts.set(slot.id, fact.value);
  }

  const match = matchBranch(rule, facts);

  if (match.kind === "need" && answered.size < MAX_CLARIFICATIONS) {
    const slot = rule.slots.find((s) => s.id === match.slotId)!;
    return {
      kind: "clarify",
      ruleId: rule.id,
      slotId: slot.id,
      question: pick(slot.question, language),
      reason: slot.reason ? pick(slot.reason, language) : undefined,
      facts: usedFacts(rule, facts, language),
      options: [
        ...slot.options.map((o) => ({ value: o.value, label: pick(o.label, language) })),
        { value: UNKNOWN, label: pick(copy.unknownOption, language) },
      ],
      round: answered.size + 1,
    };
  }

  if (match.kind !== "matched") {
    const missingSlot =
      rule.slots.find((s) => facts.get(s.id) === UNKNOWN) ??
      (match.kind === "need" ? rule.slots.find((s) => s.id === match.slotId) : undefined);
    return {
      kind: "insufficient",
      ruleId: rule.id,
      message: pick(missingSlot ? copy.insufficient : copy.noBranch, language),
      missing: missingSlot && {
        question: pick(missingSlot.question, language),
        check: missingSlot.check ? pick(missingSlot.check, language) : undefined,
      },
      learnMore: learnMore(content, rule, language),
      trust: trustLabel(rule.review),
      facts: usedFacts(rule, facts, language),
    };
  }

  const branch = match.branch;
  const legalBasis = citationsFor(content, branch.passageIds);
  const shortAnswer = pick(branch.shortAnswer, language);
  const why = await explainOrPrepared(llm, {
    purpose: "answer",
    language,
    readingLevel,
    simpler: request.simpler ?? false,
    familiarity: request.familiarity,
    context: question,
    conclusion: shortAnswer,
    reviewedExplanation: pick(branch.explanation[readingLevel], language),
    passages: legalBasis.map((c) => ({
      id: c.passageId,
      sourceTitle: c.sourceTitle,
      locator: c.locator,
      text: c.text,
    })),
  });

  return {
    kind: "answer",
    ruleId: rule.id,
    branchId: branch.id,
    outcome: branch.outcome,
    shortAnswer,
    why: why.text,
    generation: why.generation,
    legalBasis,
    whatYouCanDo: nextSteps(content, branch.actionIds, language),
    learnMore: learnMore(content, rule, language),
    trust: trustLabel(rule.review),
    facts: usedFacts(rule, facts, language),
  };
}

