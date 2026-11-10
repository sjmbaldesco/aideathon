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
