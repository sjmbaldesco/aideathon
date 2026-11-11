import { z } from "zod";
import { giveFeedback } from "@/lib/assistant/feedback";
import { Language, ReadingLevel } from "@/lib/content/schema";
import { getContent } from "@/lib/server/content";
import { guarded, json, readJson } from "@/lib/server/http";
import { getLlm } from "@/lib/server/providers";

export const maxDuration = 60;

const Body = z.strictObject({
  questionId: z.string().max(80),
  selectedIds: z.array(z.string().max(80)).min(1).max(12),
  language: Language,
  readingLevel: ReadingLevel,
  simpler: z.boolean().optional(),
  personalize: z.boolean().optional(),
  attemptedIds: z.array(z.string().max(80)).max(60).optional(),
});

/** Scores a practice answer from the prepared key. Works with the model switched off. */
export async function POST(request: Request) {
  return guarded(request, "feedback", async () => {
    const body = await readJson(request, Body);
    return json(await giveFeedback(getContent(), getLlm(), body));
  });
}
