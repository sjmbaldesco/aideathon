/**
 * Routing test. Sends the fixed question set in scripts/eval/routing-set.json
 * through the real router and reports how often it picked the expected
 * decision and rule, and how many stated facts survived the app's own
 * evidence check. Needs GROQ_API_KEY (or AI_PROVIDER=anthropic).
 *
 *   npm run eval:routing                     print a summary
 *   npm run eval:routing -- --out docs/x.md  also write it as Markdown
 *
 * Every call uses the free quota, so run it once, not on demo day.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { rawRelease } from "../../content/release";
import { catalogEntry } from "../../src/lib/assistant/pipeline";
import { quotedFrom } from "../../src/lib/assistant/text";
import { buildContent } from "../../src/lib/content/release";
import { LlmRateLimitedError, type RouteOutput } from "../../src/lib/providers/llm";
import { getLlm } from "../../src/lib/server/providers";

interface Item {
  id: string;
  lang: string;
  question: string;
  expect: { decision: RouteOutput["decision"] | null; ruleId?: string; facts?: Record<string, string> };
  note?: string;
}

interface Result {
  item: Item;
  decision: string;
  ruleId: string | null;
  /** null when the item is observed, not scored. */
  correct: boolean | null;
  factsExpected: number;
  factsAccepted: number;
  error?: string;
}

const DELAY_MS = 2500;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

try {
  process.loadEnvFile(".env.local");
} catch {
  // No file: the key may already be in the environment.
}

async function main(): Promise<void> {
  const llm = getLlm();
  if (!llm) {
    console.error("No model configured. Set GROQ_API_KEY (or AI_PROVIDER=anthropic) and run again.");
    process.exit(1);
  }

  const content = buildContent(rawRelease, "development");
  const catalog = [...content.rules.values()].map(catalogEntry);
  const set = JSON.parse(readFileSync("scripts/eval/routing-set.json", "utf8")) as { items: Item[] };

  const results: Result[] = [];
  for (const item of set.items) {
    let routed: RouteOutput | undefined;
    for (let attempt = 0; attempt < 3 && !routed; attempt++) {
      try {
        routed = await llm.route({ question: item.question, replies: [], catalog });
      } catch (error) {
        if (error instanceof LlmRateLimitedError && attempt < 2) {
          console.error(`rate limited, waiting ${error.retryAfterSeconds}s`);
          await sleep((error.retryAfterSeconds + 1) * 1000);
          continue;
        }
        results.push({
          item,
          decision: "error",
          ruleId: null,
          correct: item.expect.decision === null ? null : false,
          factsExpected: 0,
          factsAccepted: 0,
          error: error instanceof Error ? error.name : "unknown",
        });
        break;
      }
    }
    if (routed) {
      const want = item.expect;
      const correct =
        want.decision === null
          ? null
          : routed.decision === want.decision && (want.decision !== "rule" || routed.ruleId === want.ruleId);
      const expectedFacts = Object.entries(want.facts ?? {});
      // The same check the pipeline applies: a fact counts only if it quotes the question.
      const accepted = expectedFacts.filter(([slot, value]) =>
        routed.facts.some((f) => f.slotId === slot && f.value === value && quotedFrom(f.evidence, item.question)),
      );
      results.push({
        item,
        decision: routed.decision,
        ruleId: routed.ruleId,
        correct,
        factsExpected: expectedFacts.length,
        factsAccepted: accepted.length,
      });
    }
    const last = results[results.length - 1];
    console.error(`${item.id}: ${last.decision}${last.ruleId ? ` ${last.ruleId}` : ""}`);
    await sleep(DELAY_MS);
  }

  const scored = results.filter((r) => r.correct !== null);
  const byGroup = (decision: string) => scored.filter((r) => r.item.expect.decision === decision);
  const line = (label: string, rs: Result[]) => `| ${label} | ${rs.filter((r) => r.correct).length} / ${rs.length} |`;
  const factsExpected = results.reduce((n, r) => n + r.factsExpected, 0);
  const factsAccepted = results.reduce((n, r) => n + r.factsAccepted, 0);

  const report = [
    `# Routing test, ${new Date().toISOString().slice(0, 10)}`,
    "",
    `Made-up questions from \`scripts/eval/routing-set.json\`, run once through the live router (${process.env.AI_PROVIDER ?? "groq"}).`,
    "",
    "| Group | Correct |",
    "|---|---|",
    line("All scored", scored),
    line("Picked the right rule", byGroup("rule")),
    line("Said out of scope", byGroup("out_of_scope")),
    line("Sent to the safety referral", byGroup("serious_risk")),
    `| Stated facts accepted | ${factsAccepted} / ${factsExpected} |`,
    "",
    "## Every item",
    "",
    "| Id | Lang | Expected | Got | Result |",
    "|---|---|---|---|---|",
    ...results.map((r) => {
      const want =
        r.item.expect.decision === null
          ? "observe"
          : `${r.item.expect.decision}${r.item.expect.ruleId ? ` ${r.item.expect.ruleId}` : ""}`;
      const got = `${r.decision}${r.ruleId ? ` ${r.ruleId}` : ""}${r.error ? ` (${r.error})` : ""}`;
      const mark = r.correct === null ? "observed" : r.correct ? "ok" : "miss";
      return `| ${r.item.id} | ${r.item.lang} | ${want} | ${got} | ${mark} |`;
    }),
    "",
  ].join("\n");

  console.log(report);
  const outFlag = process.argv.indexOf("--out");
  if (outFlag !== -1 && process.argv[outFlag + 1]) {
    writeFileSync(process.argv[outFlag + 1], report);
    console.error(`wrote ${process.argv[outFlag + 1]}`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
