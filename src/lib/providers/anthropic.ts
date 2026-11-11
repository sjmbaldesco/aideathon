import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import {
  LlmUnavailableError,
  type ExplainInput,
  type ExplainOutput,
  type Llm,
  type RouteInput,
  type RouteOutput,
} from "./llm";
import { explainSystem, explainUser, ROUTE_SYSTEM, routeCatalog, routeUser } from "./prompts";

const DEFAULT_MODEL = "claude-opus-5-5";
const efforts = ["low", "medium", "high", "xhigh", "max"] as const;
type Effort = (typeof efforts)[number];

/**
 * When the requested model declines a request for policy reasons, the API
 * retries it on that model's default fallback inside the same call. Models
 * without fallback support ignore this and run alone.
 */
const fallback = (): { betas: Anthropic.Beta.AnthropicBeta[]; fallbacks: "default" } => ({
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
});

const RouteSchema = z.object({
  decision: z.enum(["rule", "out_of_scope", "serious_risk"]),
  ruleId: z.string().nullable(),
  facts: z.array(z.object({ slotId: z.string(), value: z.string(), evidence: z.string() })),
});

/** Groups passages by source, one document per source and one citable block per passage. */
function toDocuments(passages: ExplainInput["passages"]) {
  const bySource = new Map<string, ExplainInput["passages"]>();
  for (const passage of passages) {
    bySource.set(passage.sourceTitle, [...(bySource.get(passage.sourceTitle) ?? []), passage]);
  }
  return [...bySource].map(([title, items]) => ({ title, items }));
}

export class AnthropicLlm implements Llm {
  private readonly client: Anthropic;

  constructor(
    private readonly model: string,
    private readonly effort: Effort,
    client?: Anthropic,
  ) {
    this.client = client ?? new Anthropic();
  }

  async route(input: RouteInput): Promise<RouteOutput> {
    try {
      const response = await this.client.beta.messages.parse(
        {
          model: this.model,
          max_tokens: 8000,
          ...fallback(),
          output_config: { effort: this.effort, format: betaZodOutputFormat(RouteSchema) },
          system: [
            { type: "text", text: ROUTE_SYSTEM },
            {
              type: "text",
              text: routeCatalog(input),
              cache_control: { type: "ephemeral" },
            },
          ],
          messages: [{ role: "user", content: routeUser(input) }],
        },
        { timeout: 20_000, maxRetries: 1 },
      );
      if (response.stop_reason === "refusal" || !response.parsed_output) {
        throw new LlmUnavailableError(`Routing stopped with ${response.stop_reason}.`);
      }
      return response.parsed_output;
    } catch (error) {
      if (error instanceof LlmUnavailableError) throw error;
      if (error instanceof Anthropic.APIError) {
        throw new LlmUnavailableError(`Routing failed with status ${error.status ?? "unknown"}.`);
      }
      throw error;
    }
  }

  async explain(input: ExplainInput): Promise<ExplainOutput> {
    const documents = toDocuments(input.passages);
    try {
      const response = await this.client.beta.messages.create(
        {
          model: this.model,
          max_tokens: 8000,
          ...fallback(),
          output_config: { effort: this.effort },
          system: explainSystem(input),
          messages: [
            {
              role: "user",
              content: [
                ...documents.map((doc) => ({
                  type: "document" as const,
                  title: doc.title,
                  citations: { enabled: true },
                  source: {
                    type: "content" as const,
                    content: doc.items.map((p) => ({ type: "text" as const, text: `${p.locator}: ${p.text}` })),
                  },
                })),
                { type: "text" as const, text: explainUser(input) },
              ],
            },
          ],
        },
        { timeout: 20_000, maxRetries: 0 },
      );
      if (response.stop_reason !== "end_turn") {
        throw new LlmUnavailableError(`Explanation stopped with ${response.stop_reason}.`);
      }

      let text = "";
      const cited = new Set<string>();
      for (const block of response.content) {
        if (block.type !== "text") continue;
        text += block.text;
        for (const citation of block.citations ?? []) {
          if (citation.type !== "content_block_location") continue;
          const items = documents[citation.document_index]?.items ?? [];
          for (let i = citation.start_block_index; i < citation.end_block_index; i += 1) {
            if (items[i]) cited.add(items[i].id);
          }
        }
      }
      return { text, citedPassageIds: [...cited] };
    } catch (error) {
      if (error instanceof LlmUnavailableError) throw error;
      if (error instanceof Anthropic.APIError) {
        throw new LlmUnavailableError(`Explanation failed with status ${error.status ?? "unknown"}.`);
      }
      throw error;
    }
  }
}

/** Claude, used only when AI_PROVIDER=anthropic and a key is set. */
export function anthropicLlm(): Llm | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const effort = efforts.find((e) => e === process.env.AI_EFFORT) ?? "low";
  return new AnthropicLlm(process.env.AI_MODEL || DEFAULT_MODEL, effort);
}
