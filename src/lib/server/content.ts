import { rawRelease } from "../../../content/release";
import { buildContent, type Content } from "../content/release";
import { ReleaseMode } from "../content/schema";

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

let cached: Content | undefined;

export function getContent(): Content {
  cached ??= buildContent(rawRelease, releaseMode());
  return cached;
}

/** Source names and rule titles, passed to speech-to-text so it spells them right. */
export function speechVocabulary(content: Content): string[] {
  const terms = new Set<string>(["LawLo"]);
  for (const source of content.sources.values()) terms.add(source.shortTitle);
  for (const rule of content.rules.values()) terms.add(rule.title.en);
  return [...terms].slice(0, 50);
}
