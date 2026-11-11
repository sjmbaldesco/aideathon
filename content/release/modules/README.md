# Content modules

One JSON file per module. Each file holds the `sources`, `passages`, `actions`, `rules`, `lessons` and `questions` for one subject, in the shapes defined in `src/lib/content/schema.ts`.

To add a module:

1. Add the file here and import it in `content/release/index.ts`.
2. List its lessons under a topic in `content/release/base.json` and set that topic to `available`.
3. Run `npm run content:check`.

Rules that keep the content honest:

- `passages[].text` is copied exactly from the official source, never paraphrased and never written from memory. `sha256` is the hash of that exact text; `npm run content:check -- --hash "<text>"` prints it.
- New content starts as `"status": "draft"`. A teammate who compares every passage with the official page sets `source_checked` with their name and the date. Only a qualified Philippine lawyer's review sets `legal_reviewed`.
- Do not put real people, real cases from classmates, or anything identifying in a situation. Use invented names.

Notes from the first two modules:

- lawphil.net pages carry a site watermark inside the text (for example `lawphi1` or `1âшphi1` with stray symbols). It is not part of the law. Leave it out of a quote and split the passage at that point instead, so what remains is still an unbroken stretch of the official text.
- When one Act amends another (RA 10630 amends RA 9344), quote the amending Act's text for the amended section and say so in `locator`. Drop the opening and closing quotation marks the amending Act puts around the new text.
- Ids may use dashes but not underscores, including slot option values.
- An Ask rule must be answerable within the two clarifying questions the app allows, so a rule has at most two slots. `tests/modules.test.ts` checks this and that every combination of answers reaches exactly one branch.
- Filipino text is optional; where it is missing the app shows the English visibly. All Filipino in these modules is AI-written and needs a native speaker's check.
