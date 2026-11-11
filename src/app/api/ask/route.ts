import { z } from "zod";
import { ask } from "@/lib/assistant/pipeline";
import { MAX_CLARIFICATIONS, MAX_QUESTION_CHARS } from "@/lib/assistant/types";
import { Familiarity, Language, ReadingLevel } from "@/lib/content/schema";
import { getContent } from "@/lib/server/content";
import { guarded, HttpError, json, readJson } from "@/lib/server/http";
import { getLlm } from "@/lib/server/providers";

export const maxDuration = 60;

const Body = z.strictObject({
  question: z.string().min(1).max(MAX_QUESTION_CHARS),
  language: Language,
  readingLevel: ReadingLevel,
  ruleId: z.string().max(80).optional(),
  clarifications: z
    .array(z.strictObject({ slotId: z.string().max(80), value: z.string().max(80) }))
    .max(MAX_CLARIFICATIONS)
    .default([]),
  simpler: z.boolean().optional(),
  familiarity: Familiarity.optional(),
});

/** One Ask turn. The question is used for this reply and is not stored or logged. */
export async function POST(request: Request) {
  return guarded(request, "ask", async () => {
    const body = await readJson(request, Body);
    const llm = getLlm();
    if (!llm) {
      throw new HttpError(503, "ai_unavailable", "The assistant is not available right now. Lessons still work.");
    }
    return json(await ask(getContent(), llm, body));
  });
}
