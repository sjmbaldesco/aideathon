import { ApiError, GoogleGenAI } from "@google/genai";
import type { Language } from "../content/schema";
import {
  pcmToWav,
  SpeechUnavailableError,
  type AudioClip,
  type Stt,
  type SttOptions,
  type Tts,
} from "./speech";

const TIMEOUT_MS = 30_000;

/**
 * Students switch between Filipino and English inside one sentence, whatever
 * language the screen is in, so both are always hinted. The chosen language
 * goes first.
 */
function languageHints(language: Language): string[] {
  return language === "en" ? ["en-US", "fil-PH"] : ["fil-PH", "en-US"];
}

function unavailable(what: string, error: unknown): SpeechUnavailableError {
  if (error instanceof SpeechUnavailableError) return error;
  const status = error instanceof ApiError ? ` with status ${error.status}` : "";
  return new SpeechUnavailableError(`${what} failed${status}.`);
}

export class GeminiStt implements Stt {
  readonly name = "gemini";
  private readonly ai: GoogleGenAI;

  constructor(
    apiKey: string,
    private readonly model: string,
  ) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async transcribe(clip: AudioClip, options: SttOptions): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: [
          {
            role: "user",
            parts: [
              { inlineData: { mimeType: clip.mimeType, data: Buffer.from(clip.data).toString("base64") } },
            ],
          },
        ],
        config: {
          audioTranscriptionConfig: {
            languageCodes: languageHints(options.language),
            customVocabulary: options.vocabulary,
          },
          httpOptions: { timeout: TIMEOUT_MS },
        },
      });
      return (response.text ?? "").trim();
    } catch (error) {
      throw unavailable("Transcription", error);
    }
  }
}

/** "audio/L16;codec=pcm;rate=24000" gives 24000. */
function sampleRateOf(mimeType: string): number {
  const match = /rate=(\d+)/.exec(mimeType);
  return match ? Number(match[1]) : 24_000;
}

export class GeminiTts implements Tts {
  readonly name = "gemini";
  private readonly ai: GoogleGenAI;

  constructor(
    apiKey: string,
    private readonly model: string,
    private readonly voice: string,
  ) {
    this.ai = new GoogleGenAI({ apiKey });
  }

  async speak(text: string, language: Language): Promise<AudioClip> {
    try {
      const response = await this.ai.models.generateContent({
        model: this.model,
        contents: [{ role: "user", parts: [{ text }] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: this.voice } },
            languageCode: language === "en" ? "en-US" : "fil-PH",
          },
          httpOptions: { timeout: TIMEOUT_MS },
        },
      });
      const parts = response.candidates?.[0]?.content?.parts ?? [];
      const audio = parts.find((part) => part.inlineData?.data)?.inlineData;
      if (!audio?.data) throw new SpeechUnavailableError("Speech came back empty.");

      const bytes = new Uint8Array(Buffer.from(audio.data, "base64"));
      const mimeType = (audio.mimeType ?? "audio/L16;rate=24000").toLowerCase();
      // Headerless PCM is the documented output. Anything else is already a playable file.
      if (mimeType.startsWith("audio/l16") || mimeType.startsWith("audio/pcm")) {
        return { data: pcmToWav(bytes, sampleRateOf(mimeType)), mimeType: "audio/wav" };
      }
      return { data: bytes, mimeType: mimeType.split(";")[0] };
    } catch (error) {
      throw unavailable("Speech", error);
    }
  }
}
