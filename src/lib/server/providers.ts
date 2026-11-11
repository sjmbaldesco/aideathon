import { anthropicLlm } from "../providers/anthropic";
import { GroqStt } from "../providers/groq";
import { GROQ_EXPLAIN_MODEL, GROQ_ROUTE_MODEL, GroqLlm } from "../providers/groq-llm";
import type { Llm } from "../providers/llm";
import type { Stt } from "../providers/speech";

/**
 * The model behind Ask and the reworded explanations, or null when no key is
 * set. Lessons and scoring work without it. Groq's free tier is the default;
 * AI_PROVIDER=anthropic switches to Claude for teams that have a paid key.
 */
export function getLlm(): Llm | null {
  if (process.env.AI_ENABLED === "false") return null;
  if (process.env.AI_PROVIDER === "anthropic") return anthropicLlm();
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  return new GroqLlm(
    key,
    process.env.AI_MODEL || GROQ_ROUTE_MODEL,
    process.env.AI_EXPLAIN_MODEL || GROQ_EXPLAIN_MODEL,
  );
}

/**
 * Speech-to-text, or null when no key is set. The app then hides the
 * microphone and typing still works.
 */
export function getStt(): Stt | null {
  const key = process.env.GROQ_API_KEY;
  return key ? new GroqStt(key, process.env.GROQ_STT_MODEL || "whisper-large-v3") : null;
}
