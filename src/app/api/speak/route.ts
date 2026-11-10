import { z } from "zod";
import { Language } from "@/lib/content/schema";
import { guarded, HttpError, readJson } from "@/lib/server/http";
import { getTts } from "@/lib/server/providers";

export const maxDuration = 60;

const Body = z.strictObject({
  text: z.string().min(1).max(1200),
  language: Language,
});

/** Reads one piece of on-screen text aloud. Nothing is stored. */
export async function POST(request: Request) {
  return guarded(request, "speak", async () => {
    const body = await readJson(request, Body);
    const tts = getTts();
    if (!tts) throw new HttpError(503, "speech_unavailable", "Read aloud is not available right now.");
    const clip = await tts.speak(body.text, body.language);
    return new Response(clip.data as BodyInit, {
      headers: { "Content-Type": clip.mimeType, "Cache-Control": "no-store" },
    });
  });
}
