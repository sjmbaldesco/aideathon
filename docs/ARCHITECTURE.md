# Architecture

Updated November 10, 2026. This describes the code in this repo, not a plan.

## Stack

Next.js (App Router) with TypeScript and Tailwind, meant for Vercel. Content is JSON in the repo. There is no database, no vector store and no account system. Claude handles routing and rewording; Gemini handles speech-to-text and read aloud; Groq Whisper is an alternate speech-to-text behind the same interface.

## What the model may do

The model has two narrow jobs, defined in `src/lib/providers/llm.ts`:

1. **Route.** Pick which prepared rule a question belongs to, or say it is out of scope or a serious-risk situation, and list the facts the student already stated.
2. **Explain.** Reword an explanation that people already wrote, for the student's language and reading level.

It never decides a legal outcome, never scores an answer, and never supplies a source quote. Ordinary code does those from the content bundle.

## How one question flows

1. *(voice only)* `POST /api/transcribe` turns a recording into text. The student sees and can edit the transcript before sending it.
2. `POST /api/ask` calls the router. A fact the model reports is accepted only if it names a real option and quotes the student's own words exactly.
3. If a needed fact is missing, the reply is one prepared multiple-choice question, with "I don't know" added. At most two are asked.
4. `matchBranch` picks the one reviewed branch the facts reach. If none fits, the reply says the sources do not cover it and points to the lesson.
5. The model rewords the branch's reviewed explanation. If it fails, runs long, or cites a passage it was not given, the reviewed text is shown unchanged.
6. The reply has five parts: short answer, why, legal basis (exact passage text, link and review label from the bundle), what you can do, and a lesson to learn more.

Questions about abuse, violence, self-harm or immediate danger get a fixed referral to people who can help, and no legal answer.

Practice works the same way without the model: `POST /api/feedback` rescores the answer from the prepared key on the server. The model is asked only to reword the reviewed rationale after a wrong answer.

## Content and review

`content/release/` holds the bundle; `src/lib/content/schema.ts` defines its shape. `npm run content:check` runs before every build and fails it when a reference is broken, an answer key cannot be scored, two branches could match the same facts, a review status lacks its record, or a passage's text no longer matches its stored SHA-256.

Each item carries a review status. `RELEASE_MODE` decides what is served:

| Mode | Serves | Default for |
| --- | --- | --- |
| `development` | drafts too, each labeled as unchecked | local work |
| `controlled_demo` | source-checked and legally reviewed | production builds |
| `public_pilot` | legally reviewed only | — |

Withholding cascades: a rule or question is withheld if any passage it rests on is withheld.

## Privacy and abuse limits

- No accounts. Preferences and progress are meant to stay on the device.
- Questions, transcripts and audio are used for one reply and are not stored or logged. Error logs record only the error type.
- The POST endpoints refuse cross-site browser requests, cap body sizes, and rate-limit per network using a salted hash held in memory.
- The in-memory rate limit is a courtesy brake. The real cost ceiling is the spend limit set in each provider's console.

## Known unknowns

- The Gemini and Claude adapters type-check against their SDKs but have not been run against the live APIs, because no keys are configured yet.
- Browsers record WebM/Opus or MP4/AAC. Whether Gemini transcription accepts both as sent is untested; the fallback is to record WAV in the browser.
- No published benchmark covers Taglish speech-to-text. The plan is to compare providers on 15 to 20 of the team's own clips.
- Opus versus Haiku for routing quality and cost is to be decided on a fixed question set once keys exist (`AI_MODEL`).
