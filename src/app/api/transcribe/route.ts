import { Language } from "@/lib/content/schema";
import { baseAudioType } from "@/lib/providers/speech";
import { getContent, speechVocabulary } from "@/lib/server/content";
import { guarded, HttpError, json, readBody } from "@/lib/server/http";
import { getStt } from "@/lib/server/providers";

export const maxDuration = 60;

/** About one minute of compressed speech, and under the host's request size limit. */
const MAX_AUDIO_BYTES = 4 * 1024 * 1024;

/**
 * Turns one recording into text. The body is the raw audio; the language is a
 * query parameter. The recording is held in memory for this request only.
 */
export async function POST(request: Request) {
  return guarded(request, "transcribe", async () => {
    const language = Language.safeParse(new URL(request.url).searchParams.get("language") ?? "taglish");
    const mimeType = baseAudioType(request.headers.get("content-type"));
    if (!language.success || !mimeType) {
      throw new HttpError(400, "bad_request", "Send an audio recording and a supported language.");
    }
    const stt = getStt();
    if (!stt) throw new HttpError(503, "speech_unavailable", "Voice is not available right now. You can type instead.");

    const data = await readBody(request, MAX_AUDIO_BYTES);
    if (data.byteLength === 0) throw new HttpError(400, "bad_request", "The recording is empty.");

    const transcript = await stt.transcribe(
      { data, mimeType },
      { language: language.data, vocabulary: speechVocabulary(getContent()) },
    );
    return json({ transcript });
  });
}
