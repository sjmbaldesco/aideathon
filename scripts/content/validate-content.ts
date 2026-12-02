/**
 * Checks the content bundle. Runs before every build, so an inconsistent
 * bundle stops the build instead of reaching a student.
 *
 *   npm run content:check                    check the bundle
 *   npm run content:check -- --hash "text"   print the sha256 for a passage
 */
import { rawRelease } from "../../content/release";
import { buildContent } from "../../src/lib/content/release";
import { Release, releaseModes } from "../../src/lib/content/schema";
import { sha256, validateRelease } from "../../src/lib/content/validate";

const hashFlag = process.argv.indexOf("--hash");
if (hashFlag !== -1) {
  const text = process.argv[hashFlag + 1];
  if (!text) {
    console.error('Pass the exact passage text: --hash "text"');
    process.exit(1);
  }
  console.log(sha256(text));
  process.exit(0);
}

const parsed = Release.safeParse(rawRelease);
if (!parsed.success) {
  console.error("The content bundle does not match the schema:");
  for (const issue of parsed.error.issues) console.error(`- ${issue.path.join(".")}: ${issue.message}`);
  process.exit(1);
}

const issues = validateRelease(parsed.data);
if (issues.length > 0) {
  console.error("The content bundle is inconsistent:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log(`Content ${parsed.data.releaseVersion} is consistent.`);
for (const mode of releaseModes) {
  const content = buildContent(rawRelease, mode);
  const available = content.topics.filter((t) => t.availability === "available").length;
  console.log(
    `  ${mode}: ${content.rules.size} rules, ${content.lessons.size} lessons, ${content.questions.size} questions, ${available}/${content.topics.length} topics available`,
  );
}
