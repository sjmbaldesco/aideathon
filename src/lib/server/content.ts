import { rawRelease } from "../../../content/release";
import { sampleRelease } from "../../../content/sample/release";
import { buildContent, type Content } from "../content/release";
import { ReleaseMode, type Release } from "../content/schema";

/**
 * Which review level may be served. Set RELEASE_MODE to choose. Left unset, a
 * production build serves only source-checked content, so an unchecked draft
 * can never reach a deployed site by accident; local development serves
 * drafts with their label.
 */
export function releaseMode(): ReleaseMode {
  const configured = process.env.RELEASE_MODE;
  if (configured) return ReleaseMode.parse(configured);
  return process.env.NODE_ENV === "production" ? "controlled_demo" : "development";
}

/**
 * The made-up sample bundle is added only when asked for by name and only
 * while drafts are being served. It lets the team see every screen before
 * real modules exist. The app labels it on every screen that shows it.
 */
export function usingSampleContent(): boolean {
  return process.env.LAWLO_SAMPLE_CONTENT === "1" && releaseMode() === "development";
}

function withSample(raw: unknown): unknown {
  const base = raw as Release;
  const sample = sampleRelease();
  return {
    ...base,
    sources: [...base.sources, ...sample.sources],
    passages: [...base.passages, ...sample.passages],
    actions: [...base.actions, ...sample.actions],
    rules: [...base.rules, ...sample.rules],
    lessons: [...base.lessons, ...sample.lessons],
    questions: [...base.questions, ...sample.questions],
    // Real modules first, so Learn opens on sourced drafts rather than the made-up sample.
    topics: [...base.topics, ...sample.topics.filter((t) => t.lessonIds.length > 0)],
  };
}

let cached: Content | undefined;

export function getContent(): Content {
  cached ??= buildContent(usingSampleContent() ? withSample(rawRelease) : rawRelease, releaseMode());
  return cached;
}

/** Source names and rule titles, passed to speech-to-text so it spells them right. */
export function speechVocabulary(content: Content): string[] {
  const terms = new Set<string>(["LawLo"]);
  for (const source of content.sources.values()) terms.add(source.shortTitle);
  for (const rule of content.rules.values()) terms.add(rule.title.en);
  return [...terms].slice(0, 50);
}
