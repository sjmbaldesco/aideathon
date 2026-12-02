# Project guidance

- Start with `README.md`, `docs/PROJECT_BRIEF.md`, `docs/CURRENT_STATE.md` and `docs/ARCHITECTURE.md`. The app is **LawLo**. Use that name everywhere (code, copy, docs, file names).
- Current stage is building the MVP. The team lifted the earlier no-build rule on November 10, 2026, before the finalist announcement. Qualification is still not confirmed; never write that it is.
- Primary learners are Filipino high school and college students. Voice questions and spoken answers accompany text.
- Personalized Learn/Ask requires minimal onboarding: education level, self-reported civic familiarity and language. Account signup is separate and not required; age, income and identifying details are not requested by this form. Preferences never determine legal eligibility or grading.
- Present what exists accurately. Do not claim legal review, a team source check, measured impact, partnerships, submission or qualification without evidence in the repo. Label anything scripted or mocked as such.
- Preserve the AI safeguards, which the code enforces: people write and review all legal content; scores come from prepared answer keys; the model only routes a question to a prepared rule and rewords reviewed text; every answer shows its source passage and its review label; no accounts, and no stored or logged questions, transcripts or audio. Public pilot requires qualified Philippine legal review.
- Legal content: copy passage text exactly from the official source, never from memory or a model. New content starts as `draft` and is shown as "AI-drafted. Team source check pending. Legal review pending." Only a person's check changes a review status. See `content/release/modules/README.md`.
- Preserve supplied source files. Never commit secrets, student IDs/COR, conversations or identifiable research. API keys live in environment variables only; `.env.example` lists names, never values.
- The human team creates the competition deck and video under the supplied rules; do not generate submission presentation media. Flag conflicts with supplied requirements without inventing a waiver.
- Before pushing, run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Make focused Conventional Commits and ship through pull requests, not direct pushes to `main`.
- Build screens only from mockups the team has approved (`design/`).
- AI and speech-to-text run on Groq's free tier (`GROQ_API_KEY`); read aloud uses the device's own voice. Do not add Gemini: its API terms bar apps likely to be used by people under 18.
- To see the screens before real content exists, run `LAWLO_SAMPLE_CONTENT=1 npm run dev`. The sample bundle (`content/sample/`) is made up and must never be presented as law.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
