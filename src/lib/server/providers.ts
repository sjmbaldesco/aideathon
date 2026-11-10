import { GeminiStt, GeminiTts } from "../providers/gemini";
import { GroqStt } from "../providers/groq";
import type { Stt, Tts } from "../providers/speech";

export { getLlm } from "../providers/anthropic";

/**
 * Speech-to-text, or null when no key is set. The app then hides the
 * microphone and typing still works. STT_PROVIDER picks the provider; it does
 * not fall back to the other one, so a comparison never mixes results.
 */
export function getStt(): Stt | null {
  if ((process.env.STT_PROVIDER ?? "gemini") === "groq") {
    const key = process.env.GROQ_API_KEY;
    return key ? new GroqStt(key, process.env.GROQ_STT_MODEL || "whisper-large-v3") : null;
  }
  const key = process.env.GEMINI_API_KEY;
  return key ? new GeminiStt(key, process.env.GEMINI_STT_MODEL || "gemini-3.5-transcribe") : null;
}

/** Text-to-speech, or null when no key is set. The browser's own voice is the fallback. */
export function getTts(): Tts | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  return new GeminiTts(key, process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts", process.env.TTS_VOICE || "Kore");
}
