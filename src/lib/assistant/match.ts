import type { Branch, Rule } from "../content/schema";

export const UNKNOWN = "unknown";

/** Known facts by slot id. A value of "unknown" means the student said they do not know. */
export type Facts = ReadonlyMap<string, string>;

export type MatchResult =
  | { kind: "matched"; branch: Branch }
  | { kind: "need"; slotId: string }
  /** No reviewed branch covers these facts, or a needed fact is unknown. */
  | { kind: "none" };

function couldApply(branch: Branch, facts: Facts): boolean {
  return Object.entries(branch.when).every(([slot, values]) => {
    const fact = facts.get(slot);
    return fact === undefined || (fact !== UNKNOWN && values.includes(fact));
  });
}

function fullyApplies(branch: Branch, facts: Facts): boolean {
  return Object.entries(branch.when).every(([slot, values]) => {
    const fact = facts.get(slot);
    return fact !== undefined && values.includes(fact);
  });
}

/**
 * Decides the outcome from facts alone. This is ordinary code so the same
 * facts always reach the same reviewed branch, whatever a model says.
 *
 * Branches of one rule cannot overlap (the content check enforces it), so at
 * most one branch can fully apply.
 */
export function matchBranch(rule: Rule, facts: Facts): MatchResult {
  const candidates = rule.branches.filter((branch) => couldApply(branch, facts));
  const matched = candidates.find((branch) => fullyApplies(branch, facts));
  if (matched) return { kind: "matched", branch: matched };

  const missing = rule.slots.find(
    (slot) => !facts.has(slot.id) && candidates.some((branch) => slot.id in branch.when),
  );
  return missing ? { kind: "need", slotId: missing.id } : { kind: "none" };
}
