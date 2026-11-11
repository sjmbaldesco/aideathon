import { z } from "zod";
import { reword } from "@/lib/assistant/reword";
import { MAX_QUESTION_CHARS } from "@/lib/assistant/types";
import { Familiarity, Language, ReadingLevel } from "@/lib/content/schema";
import { getContent } from "@/lib/server/content";
import { guarded, json, readJson } from "@/lib/server/http";
import { getLlm } from "@/lib/server/providers";

export const maxDuration = 60;

const shared = { language: Language, readingLevel: ReadingLevel, simpler: z.boolean(), familiarity: Familiarity.optional() };

const Body = z.discriminatedUnion("target", [
  z.strictObject({ target: z.literal("lesson"), lessonId: z.string().max(80), ...shared }),
  z.strictObject({
    target: z.literal("answer"),
    ruleId: z.string().max(80),
    branchId: z.string().max(80),
    question: z.string().max(MAX_QUESTION_CHARS),
    ...shared,
  }),
]);

/** Says a lesson reading or an answer's explanation again, in simpler or standard words. */
export async function POST(request: Request) {
  return guarded(request, "reword", async () => {
    const body = await readJson(request, Body);
    return json(await reword(getContent(), getLlm(), body));
  });
}
