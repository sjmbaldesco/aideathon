import { describe, expect, it } from "vitest";
import { z } from "zod";
import { GroqStt } from "@/lib/providers/groq";
import { GroqLlm } from "@/lib/providers/groq-llm";
import { LlmRateLimitedError, LlmUnavailableError, type ExplainInput, type RouteInput } from "@/lib/providers/llm";
import { baseAudioType, SpeechUnavailableError } from "@/lib/providers/speech";
import { assertSameOrigin, clientKey, errorResponse, HttpError, readBody, readJson } from "@/lib/server/http";
import { createRateLimiter } from "@/lib/server/rate-limit";

const post = (headers: Record<string, string>, body?: BodyInit) =>
  new Request("https://lawlo.test/api/ask", { method: "POST", headers, body });

describe("createRateLimiter", () => {
  it("allows the limit, then blocks until the window ends", () => {
    let time = 0;
    const limiter = createRateLimiter({ limit: 2, windowMs: 60_000, now: () => time });
    expect(limiter.check("a").ok).toBe(true);
    expect(limiter.check("a").ok).toBe(true);
    expect(limiter.check("a")).toEqual({ ok: false, retryAfterSeconds: 60 });
    expect(limiter.check("b").ok).toBe(true);
    time = 45_000;
    expect(limiter.check("a")).toEqual({ ok: false, retryAfterSeconds: 15 });
    time = 60_000;
    expect(limiter.check("a").ok).toBe(true);
  });

  it("keeps a bounded number of callers", () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 60_000, now: () => 0, maxKeys: 3 });
    for (const key of ["a", "b", "c", "d"]) expect(limiter.check(key).ok).toBe(true);
  });
});

describe("assertSameOrigin", () => {
  it("accepts the app's own requests and tools that send no Origin", () => {
    expect(() => assertSameOrigin(post({ origin: "https://lawlo.test", host: "lawlo.test" }))).not.toThrow();
    expect(() => assertSameOrigin(post({ host: "lawlo.test" }))).not.toThrow();
  });
  it("refuses another site's requests", () => {
    expect(() => assertSameOrigin(post({ origin: "https://evil.test", host: "lawlo.test" }))).toThrow(HttpError);
    expect(() => assertSameOrigin(post({ "sec-fetch-site": "cross-site", host: "lawlo.test" }))).toThrow(HttpError);
    expect(() => assertSameOrigin(post({ origin: "null", host: "lawlo.test" }))).toThrow(HttpError);
  });
});

describe("request bodies", () => {
  it("stops reading past the size limit", async () => {
    await expect(readBody(post({}, "x".repeat(50)), 10)).rejects.toMatchObject({ status: 413 });
    expect((await readBody(post({}, "hello"), 10)).byteLength).toBe(5);
  });
  it("rejects bad JSON and unexpected fields", async () => {
    const schema = z.strictObject({ a: z.string() });
    await expect(readJson(post({}, "{"), schema)).rejects.toMatchObject({ status: 400 });
    await expect(readJson(post({}, '{"a":"x","b":1}'), schema)).rejects.toMatchObject({ status: 400 });
    expect(await readJson(post({}, '{"a":"x"}'), schema)).toEqual({ a: "x" });
  });
  it("keys the rate limit on the first forwarded address", () => {
    expect(clientKey(post({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }))).toBe("203.0.113.5");
    expect(clientKey(post({}))).toBe("unknown");
  });
});

describe("errorResponse", () => {
  it("maps provider failures to 503 and hides unexpected errors", async () => {
    const speech = errorResponse("transcribe", new SpeechUnavailableError("x"));
    expect(speech.status).toBe(503);
    expect(await speech.json()).toMatchObject({ error: "speech_unavailable" });

    const busy = errorResponse("ask", new LlmRateLimitedError(42));
    expect(busy.status).toBe(429);
    expect(busy.headers.get("retry-after")).toBe("42");
    expect(await busy.json()).toMatchObject({ error: "rate_limited" });
    expect(errorResponse("ask", new LlmUnavailableError("x")).status).toBe(503);

    const unexpected = errorResponse("ask", new Error("student wrote something private"));
    expect(unexpected.status).toBe(500);
    expect(JSON.stringify(await unexpected.json())).not.toContain("private");
    expect(unexpected.headers.get("cache-control")).toBe("no-store");
  });
});

describe("speech helpers", () => {
  it("accepts browser recording types and drops codec parameters", () => {
    expect(baseAudioType("audio/webm;codecs=opus")).toBe("audio/webm");
    expect(baseAudioType("Audio/MP4")).toBe("audio/mp4");
    expect(baseAudioType("video/mp4")).toBeNull();
    expect(baseAudioType(null)).toBeNull();
  });
});

describe("GroqStt", () => {
  const clip = { data: new Uint8Array([1, 2, 3]), mimeType: "audio/webm" };

  it("sends the recording as a file with Tagalog for Taglish speech", async () => {
    let sent: { url: string; init: RequestInit } | undefined;
    const fetcher = (async (url: RequestInfo | URL, init?: RequestInit) => {
      sent = { url: String(url), init: init! };
      return Response.json({ text: "  pwede ba  " });
    }) as typeof fetch;
    const stt = new GroqStt("test-key", "whisper-large-v3", fetcher);
    expect(await stt.transcribe(clip, { language: "taglish", vocabulary: ["RA 11314"] })).toBe("pwede ba");

    const form = sent!.init.body as FormData;
    expect(sent!.url).toBe("https://api.groq.com/openai/v1/audio/transcriptions");
    expect(new Headers(sent!.init.headers).get("authorization")).toBe("Bearer test-key");
    expect(form.get("model")).toBe("whisper-large-v3");
    expect(form.get("language")).toBe("tl");
    expect(form.get("prompt")).toBe("RA 11314");
    expect((form.get("file") as File).name).toBe("clip.webm");
  });

  it("reports provider failures without leaking the response", async () => {
    const failing = (async () => new Response("secret detail", { status: 500 })) as typeof fetch;
    await expect(new GroqStt("k", "m", failing).transcribe(clip, { language: "en" })).rejects.toThrow(
      "Transcription failed with status 500.",
    );
    const offline = (async () => {
      throw new TypeError("network");
    }) as typeof fetch;
    await expect(new GroqStt("k", "m", offline).transcribe(clip, { language: "en" })).rejects.toThrow(
      SpeechUnavailableError,
    );
  });
});

describe("GroqLlm", () => {
  const routeInput: RouteInput = {
    question: "Can I borrow a book?",
    replies: [],
    catalog: [{ id: "sample-borrowing", title: "Borrowing", summary: "s", examples: [], slots: [] }],
  };
  const explainInput: ExplainInput = {
    purpose: "answer",
    language: "taglish",
    readingLevel: "high_school",
    simpler: true,
    context: "Can I borrow a book?",
    conclusion: "Yes.",
    reviewedExplanation: "Members may borrow.",
    passages: [{ id: "charter-s1", sourceTitle: "Sample Charter", locator: "Sec. 1", text: "Members may borrow one book." }],
  };
  const replying = (content: unknown, finish = "stop") => {
    const sent: { url: string; body: Record<string, unknown>; headers: Headers }[] = [];
    const fetcher = (async (url: RequestInfo | URL, init?: RequestInit) => {
      sent.push({ url: String(url), body: JSON.parse(String(init!.body)), headers: new Headers(init!.headers) });
      return Response.json({ choices: [{ finish_reason: finish, message: { content: JSON.stringify(content) } }] });
    }) as typeof fetch;
    return { fetcher, sent };
  };

  it("routes with a strict schema on the routing model", async () => {
    const reply = { decision: "rule", ruleId: "sample-borrowing", facts: [] };
    const { fetcher, sent } = replying(reply);
    expect(await new GroqLlm("test-key", "route-model", "explain-model", fetcher).route(routeInput)).toEqual(reply);
    expect(sent[0].url).toBe("https://api.groq.com/openai/v1/chat/completions");
    expect(sent[0].headers.get("authorization")).toBe("Bearer test-key");
    expect(sent[0].body).toMatchObject({
      model: "route-model",
      temperature: 0,
      include_reasoning: false,
      response_format: { type: "json_schema", json_schema: { name: "route", strict: true } },
    });
    const messages = sent[0].body.messages as { role: string; content: string }[];
    expect(messages[0].content).toContain("<catalog>");
    expect(messages[1].content).toBe("<student_question>Can I borrow a book?</student_question>");
  });

  it("explains on the second model and passes the passages with their ids", async () => {
    const { fetcher, sent } = replying({ text: "Oo, puwede.", citedPassageIds: ["charter-s1"] });
    const output = await new GroqLlm("k", "route-model", "explain-model", fetcher).explain(explainInput);
    expect(output).toEqual({ text: "Oo, puwede.", citedPassageIds: ["charter-s1"] });
    expect(sent[0].body.model).toBe("explain-model");
    const messages = sent[0].body.messages as { role: string; content: string }[];
    expect(messages[0].content).toContain("everyday words");
    expect(messages[1].content).toContain('<passage id="charter-s1"');
  });

  it("turns a provider rate limit into a wait the app can show", async () => {
    const limited = (async () => new Response("slow down", { status: 429, headers: { "retry-after": "7.2" } })) as typeof fetch;
    await expect(new GroqLlm("k", "a", "b", limited).route(routeInput)).rejects.toMatchObject({
      retryAfterSeconds: 8,
    });
    const noHeader = (async () => new Response("", { status: 429 })) as typeof fetch;
    await expect(new GroqLlm("k", "a", "b", noHeader).route(routeInput)).rejects.toBeInstanceOf(LlmRateLimitedError);
  });

  it("refuses replies that are cut off, malformed or in the wrong shape", async () => {
    const llm = (content: unknown, finish?: string) => new GroqLlm("k", "a", "b", replying(content, finish).fetcher);
    await expect(llm({ decision: "rule", ruleId: null, facts: [] }, "length").route(routeInput)).rejects.toThrow(
      LlmUnavailableError,
    );
    await expect(llm({ decision: "maybe", ruleId: null, facts: [] }).route(routeInput)).rejects.toThrow(LlmUnavailableError);
    await expect(llm({ text: "ok", citedPassageIds: [], extra: 1 }).explain(explainInput)).rejects.toThrow(
      LlmUnavailableError,
    );
    const down = (async () => new Response("secret detail", { status: 500 })) as typeof fetch;
    await expect(new GroqLlm("k", "a", "b", down).explain(explainInput)).rejects.toThrow(
      "Explanation failed with status 500.",
    );
  });
});
