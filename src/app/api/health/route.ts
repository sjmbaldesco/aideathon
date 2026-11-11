import { connection } from "next/server";
import { getContent } from "@/lib/server/content";
import { errorResponse, json } from "@/lib/server/http";
import { getLlm, getStt } from "@/lib/server/providers";

/** What this deployment can do right now. Reports capabilities only, never keys. */
export async function GET() {
  await connection();
  try {
    const content = getContent();
    return json({
      releaseVersion: content.releaseVersion,
      releaseMode: content.mode,
      content: {
        rules: content.rules.size,
        lessons: content.lessons.size,
        questions: content.questions.size,
      },
      ai: getLlm() !== null,
      speechToText: getStt()?.name ?? null,
      // Read aloud uses the voice built into the student's own device.
      readAloud: "device",
    });
  } catch (error) {
    return errorResponse("health", error);
  }
}
