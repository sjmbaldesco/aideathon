import type { Language, Localized } from "../content/schema";

/**
 * Picks authored text for a language. Filipino falls back to English when no
 * reviewed Filipino text exists. Taglish has no authored form: it starts from
 * the Filipino text and is only produced live by the model.
 */
export function pick(text: Localized, language: Language): string {
  return language === "en" ? text.en : (text.fil ?? text.en);
}

/** Lowercases and collapses whitespace so quotes can be compared literally. */
export function normalize(text: string): string {
  return text.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
}

/** True when `quote` appears word for word in `source`, ignoring case and spacing. */
export function quotedFrom(quote: string, source: string): boolean {
  const needle = normalize(quote);
  return needle.length >= 2 && normalize(source).includes(needle);
}
