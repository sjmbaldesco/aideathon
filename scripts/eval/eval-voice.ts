/**
 * Taglish voice test (issue #11). Transcribes the team's own recordings in
 * scripts/eval/clips/ with the same speech-to-text the app uses, compares each
 * transcript with the line that was read (scripts/eval/voice-clips.json) and
 * reports word error rate and how many clips would need no edit.
 *
 *   npm run eval:voice                      print a summary
 *   npm run eval:voice -- --out docs/x.md   also write it as Markdown
 *
 * Needs GROQ_API_KEY. GROQ_STT_MODEL picks the model, as in the app.
 * Recordings stay local: the clips folder is git-ignored.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";
import { rawRelease } from "../../content/release";
import { buildContent } from "../../src/lib/content/release";
import type { Language } from "../../src/lib/content/schema";
import { speechVocabulary } from "../../src/lib/server/content";
import { getStt } from "../../src/lib/server/providers";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No file: the key may already be in the environment.
}

const CLIPS = "scripts/eval/clips";
const types: Record<string, string> = {
  ".m4a": "audio/mp4",
  ".mp4": "audio/mp4",
  ".webm": "audio/webm",
  ".ogg": "audio/ogg",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".aac": "audio/aac",
  ".flac": "audio/flac",
};

/** Lowercase, drop punctuation, so only real word differences count. */
export function words(text: string): string[] {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Word-level edit distance divided by the reference length. */
export function wordErrorRate(reference: string, heard: string): number {
  const r = words(reference);
  const h = words(heard);
  const d = Array.from({ length: r.length + 1 }, (_, i) => [i, ...Array<number>(h.length).fill(0)]);
  for (let j = 1; j <= h.length; j++) d[0][j] = j;
  for (let i = 1; i <= r.length; i++) {
    for (let j = 1; j <= h.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1));
    }
  }
  return r.length ? d[r.length][h.length] / r.length : 0;
}

interface Clip {
  id: string;
  lang: Language;
  text: string;
}

async function main(): Promise<void> {
  const stt = getStt();
  if (!stt) {
    console.error("No speech-to-text configured. Set GROQ_API_KEY and run again.");
    process.exit(1);
  }
  if (!existsSync(CLIPS)) {
    console.error(`No recordings. Put them in ${CLIPS}/ as <id>.m4a (see scripts/eval/voice-clips.json).`);
    process.exit(1);
  }
  const set = JSON.parse(readFileSync("scripts/eval/voice-clips.json", "utf8")) as { clips: Clip[] };
  const byId = new Map(set.clips.map((c) => [c.id, c]));
  const vocabulary = speechVocabulary(buildContent(rawRelease, "development"));

  const rows: { file: string; clip: Clip; heard: string; wer: number }[] = [];
  for (const file of readdirSync(CLIPS).sort()) {
    const type = types[extname(file).toLowerCase()];
    // Files may be named v01.m4a or v01-speakerB.m4a.
    const clip = byId.get(file.split(/[.-]/)[0]);
    if (!type || !clip) continue;
    const data = new Uint8Array(readFileSync(join(CLIPS, file)));
    let heard: string;
    try {
      heard = await stt.transcribe({ data, mimeType: type }, { language: clip.lang, vocabulary });
    } catch (error) {
      heard = `(failed: ${error instanceof Error ? error.message : String(error)})`;
    }
    rows.push({ file, clip, heard, wer: wordErrorRate(clip.text, heard) });
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  if (!rows.length) {
    console.error(`No matching recordings in ${CLIPS}/.`);
    process.exit(1);
  }

  const exact = rows.filter((r) => r.wer === 0).length;
  const mean = rows.reduce((n, r) => n + r.wer, 0) / rows.length;
  const report = [
    `# Voice test, ${new Date().toISOString().slice(0, 10)}`,
    "",
    `${rows.length} recordings by the team, transcribed with ${process.env.GROQ_STT_MODEL || "whisper-large-v3"}.`,
    "",
    `- Needed no edit: **${exact} of ${rows.length}**`,
    `- Mean word error rate: **${(mean * 100).toFixed(1)}%** (punctuation and capitals ignored)`,
    "",
    "| File | Lang | Said | Heard | WER |",
    "|---|---|---|---|---|",
    ...rows.map((r) => `| ${r.file} | ${r.clip.lang} | ${r.clip.text} | ${r.heard.replace(/\|/g, "/")} | ${(r.wer * 100).toFixed(0)}% |`),
    "",
  ].join("\n");
  console.log(report);
  const out = process.argv.indexOf("--out");
  if (out !== -1 && process.argv[out + 1]) writeFileSync(process.argv[out + 1], report);
}

if (process.argv[1]?.endsWith("eval-voice.ts")) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
