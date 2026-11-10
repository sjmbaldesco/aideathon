import { z } from "zod";
import { BadRequestError } from "../assistant/pipeline";
import { LlmRateLimitedError, LlmUnavailableError } from "../providers/llm";
import { SpeechUnavailableError } from "../providers/speech";
import { InvalidAnswerError } from "../quiz/score";
import { createRateLimiter, type RateLimiter } from "./rate-limit";

/** An error that maps to one HTTP status and a stable code the UI can switch on. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly headers: Record<string, string> = {},
  ) {
    super(message);
  }
}

/** Every reply is uncacheable: answers depend on the request and nothing is stored. */
export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

/**
 * Refuses requests another website makes from a visitor's browser. Browsers
 * attach Origin to every cross-site POST, so a present Origin must match the
 * host being called. Tools that send no Origin are still held by the rate limit.
 */
export function assertSameOrigin(request: Request): void {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") {
    throw new HttpError(403, "cross_origin", "This endpoint only serves the LawLo app.");
  }
  const origin = request.headers.get("origin");
  if (!origin) return;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = new URL(origin).host;
  } catch {
    originHost = null;
  }
  if (!host || originHost !== host) {
    throw new HttpError(403, "cross_origin", "This endpoint only serves the LawLo app.");
  }
}

/** Reads a request body, stopping as soon as it passes `maxBytes`. */
export async function readBody(request: Request, maxBytes: number): Promise<Uint8Array> {
  const tooLarge = () => new HttpError(413, "too_large", "That is larger than this endpoint accepts.");
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > maxBytes) throw tooLarge();
  if (!request.body) return new Uint8Array();

  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw tooLarge();
    }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

export async function readJson<T>(request: Request, schema: z.ZodType<T>, maxBytes = 16_384): Promise<T> {
  const bytes = await readBody(request, maxBytes);
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new HttpError(400, "bad_request", "The request body is not valid JSON.");
  }
  const result = schema.safeParse(parsed);
  if (!result.success) throw new HttpError(400, "bad_request", "The request is missing a field or has a wrong value.");
  return result.data;
}

/** The first address in X-Forwarded-For, which the host sets. Used only to key the rate limit. */
export function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

const TEN_MINUTES = 10 * 60 * 1000;

/** Requests per network per ten minutes. Model and speech calls draw on a shared free quota; scoring does not. */
const limiters = {
  ask: createRateLimiter({ limit: 30, windowMs: TEN_MINUTES }),
  feedback: createRateLimiter({ limit: 120, windowMs: TEN_MINUTES }),
  transcribe: createRateLimiter({ limit: 20, windowMs: TEN_MINUTES }),
  reword: createRateLimiter({ limit: 30, windowMs: TEN_MINUTES }),
} satisfies Record<string, RateLimiter>;

export type Endpoint = keyof typeof limiters;

export function errorResponse(endpoint: string, error: unknown): Response {
  if (error instanceof HttpError) {
    return json({ error: error.code, message: error.message }, error.status, error.headers);
  }
  if (error instanceof BadRequestError || error instanceof InvalidAnswerError) {
    return json({ error: "bad_request", message: error.message }, 400);
  }
  if (error instanceof LlmRateLimitedError) {
    return json(
      { error: "rate_limited", message: "Many students are asking right now. Please try again in a moment." },
      429,
      { "Retry-After": String(error.retryAfterSeconds) },
    );
  }
  if (error instanceof LlmUnavailableError) {
    return json({ error: "ai_unavailable", message: "The assistant is not available right now. Lessons still work." }, 503);
  }
  if (error instanceof SpeechUnavailableError) {
    return json({ error: "speech_unavailable", message: "Voice is not available right now. You can type instead." }, 503);
  }
  // Only the error's type is logged. Messages can echo what a student wrote.
  console.error(`[${endpoint}] unexpected ${error instanceof Error ? error.name : "error"}`);
  return json({ error: "server_error", message: "Something went wrong on our side." }, 500);
}

/** Shared front door for the POST endpoints: origin check, rate limit, error mapping. */
export async function guarded(
  request: Request,
  endpoint: Endpoint,
  handler: () => Promise<Response>,
): Promise<Response> {
  try {
    assertSameOrigin(request);
    const limit = limiters[endpoint].check(clientKey(request));
    if (!limit.ok) {
      throw new HttpError(429, "rate_limited", "Too many requests. Please wait a little and try again.", {
        "Retry-After": String(limit.retryAfterSeconds),
      });
    }
    return await handler();
  } catch (error) {
    return errorResponse(endpoint, error);
  }
}
