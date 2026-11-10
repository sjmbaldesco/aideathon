import { SpeechUnavailableError, type AudioClip, type Stt, type SttOptions } from "./speech";

const ENDPOINT = "https://api.groq.com/openai/v1/audio/transcriptions";
const TIMEOUT_MS = 30_000;

const extensions: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/aac": "aac",
  "audio/flac": "flac",
};

/**
 * Alternate speech-to-text, switched on with STT_PROVIDER=groq. Kept behind
 * the same interface so the team can compare it with Gemini on its own
 * Taglish recordings and change provider with one setting.
 */
export class GroqStt implements Stt {
  readonly name = "groq";

  constructor(
    private readonly apiKey: string,
    private readonly model: string,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  async transcribe(clip: AudioClip, options: SttOptions): Promise<string> {
    const form = new FormData();
    const extension = extensions[clip.mimeType] ?? "webm";
    form.append("file", new Blob([clip.data as BlobPart], { type: clip.mimeType }), `clip.${extension}`);
    form.append("model", this.model);
    form.append("response_format", "json");
    form.append("temperature", "0");
    // Whisper has one language slot. Tagalog covers Filipino and Taglish; English words survive it.
    form.append("language", options.language === "en" ? "en" : "tl");
    if (options.vocabulary?.length) form.append("prompt", options.vocabulary.join(", "));

    let response: Response;
    try {
      response = await this.fetcher(ENDPOINT, {
        method: "POST",
        headers: { Authorization: `Bearer ${this.apiKey}` },
        body: form,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch {
      throw new SpeechUnavailableError("Transcription could not reach the provider.");
    }
    if (!response.ok) {
      throw new SpeechUnavailableError(`Transcription failed with status ${response.status}.`);
    }
    const body = (await response.json()) as { text?: unknown };
    return typeof body.text === "string" ? body.text.trim() : "";
  }
}
