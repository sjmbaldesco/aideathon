import { z } from "zod";
import {
  LlmRateLimitedError,
  LlmUnavailableError,
  type ExplainInput,
  type ExplainOutput,
  type Llm,
  type RouteInput,
  type RouteOutput,
} from "./llm";
import { explainSystem, explainUser, ROUTE_SYSTEM, routeCatalog, routeUser } from "./prompts";

const ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const TIMEOUT_MS = 20_000;

/** Both models support strict structured output, which this adapter relies on. */
export const GROQ_ROUTE_MODEL = "openai/gpt-oss-120b";
export const GROQ_EXPLAIN_MODEL = "openai/gpt-oss-20b";

const RouteSchema = z.strictObject({
  decision: z.enum(["rule", "out_of_scope", "serious_risk"]),
  ruleId: z.string().nullable(),
  facts: z.array(z.strictObject({ slotId: z.string(), value: z.string(), evidence: z.string() })),
});

const ExplainSchema = z.strictObject({
  text: z.string(),
  citedPassageIds: z.array(z.string()),
});

/** Strict mode needs every property listed as required and no extra properties. */
const routeJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["decision", "ruleId", "facts"],
  properties: {
    decision: { type: "string", enum: ["rule", "out_of_scope", "serious_risk"] },
    ruleId: { type: ["string", "null"] },
    facts: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["slotId", "value", "evidence"],
        properties: {
          slotId: { type: "string" },
          value: { type: "string" },
          evidence: { type: "string" },
        },
      },
    },
  },
};

const explainJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["text", "citedPassageIds"],
  properties: {
    text: { type: "string" },
    citedPassageIds: { type: "array", items: { type: "string" } },
  },
};

interface CompletionBody {
  choices?: { finish_reason?: string; message?: { content?: string | null } }[];
}

/**
 * The Ask model on Groq's free tier. Two models are used so routing and
 * rewording draw on separate per-model limits. Each call asks for JSON that
 * must match a fixed schema, and the reply is parsed again here before use.
 */
export class GroqLlm implements Llm {
  constructor(
    private readonly apiKey: string,
    private readonly routeModel: string = GROQ_ROUTE_MODEL,
    private readonly explainModel: string = GROQ_EXPLAIN_MODEL,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  private async complete<T>(
    job: string,
    model: string,
    messages: { role: "system" | "user"; content: string }[],
    schemaName: string,
    jsonSchema: object,
    parser: z.ZodType<T>,
    maxTokens: number,
  ): Promise<T> {
    let response: Response;
    try {
      response = await this.fetcher(ENDPOINT, {
        method: "POST",
        headers: { Authorization: `Bearer ${this.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0,
          max_completion_tokens: maxTokens,
          reasoning_effort: "low",
          include_reasoning: false,
          response_format: {
            type: "json_schema",
            json_schema: { name: schemaName, strict: true, schema: jsonSchema },
          },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch {
      throw new LlmUnavailableError(`${job} could not reach the provider.`);
    }

    if (response.status === 429) {
      const wait = Number(response.headers.get("retry-after"));
      throw new LlmRateLimitedError(Number.isFinite(wait) && wait > 0 ? Math.min(Math.ceil(wait), 600) : 30);
    }
    if (!response.ok) throw new LlmUnavailableError(`${job} failed with status ${response.status}.`);

    let content: string | null | undefined;
    let finish: string | undefined;
    try {
      const body = (await response.json()) as CompletionBody;
      content = body.choices?.[0]?.message?.content;
      finish = body.choices?.[0]?.finish_reason;
    } catch {
      throw new LlmUnavailableError(`${job} returned an unreadable reply.`);
    }
    if (finish !== "stop" || !content) throw new LlmUnavailableError(`${job} stopped with ${finish ?? "no reply"}.`);

    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch {
      throw new LlmUnavailableError(`${job} did not return JSON.`);
    }
    const result = parser.safeParse(parsed);
    if (!result.success) throw new LlmUnavailableError(`${job} returned JSON in the wrong shape.`);
    return result.data;
  }

  route(input: RouteInput): Promise<RouteOutput> {
    return this.complete(
      "Routing",
      this.routeModel,
      [
        { role: "system", content: `${ROUTE_SYSTEM}\n\n${routeCatalog(input)}` },
        { role: "user", content: routeUser(input) },
      ],
      "route",
      routeJsonSchema,
      RouteSchema,
      700,
    );
  }

  explain(input: ExplainInput): Promise<ExplainOutput> {
    const passages = input.passages
      .map((p) => `<passage id="${p.id}" source="${p.sourceTitle}" locator="${p.locator}">${p.text}</passage>`)
      .join("\n");
    const system = `${explainSystem(input)}

Reply with JSON: "text" is your wording, and "citedPassageIds" lists the id of each passage your wording relies on, using only ids from the passages given.`;
    return this.complete(
      "Explanation",
      this.explainModel,
      [
        { role: "system", content: system },
        { role: "user", content: `<passages>\n${passages}\n</passages>\n${explainUser(input)}` },
      ],
      "explanation",
      explainJsonSchema,
      ExplainSchema,
      input.purpose === "reword" ? 1200 : 700,
    );
  }
}
