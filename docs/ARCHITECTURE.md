# Architecture

Updated November 10, 2026. This describes the code in this repo, not a plan.

## Stack

Next.js (App Router) with TypeScript and Tailwind, meant for Vercel. Content is JSON in the repo. There is no database, no vector store and no account system.

Everything runs on free services:

| Job | Service | Notes |
| --- | --- | --- |
| Routing a question, rewording explanations | Groq, open models (`openai/gpt-oss-120b` to route, `openai/gpt-oss-20b` to reword) | Strict JSON output, temperature 0 |
| Speech-to-text | Groq Whisper (`whisper-large-v3`) | The student edits the transcript before sending |
| Read aloud | The phone's own voice (`speechSynthesis`) | No network call. Filipino needs a Filipino voice on the device; without one the app says so |

One key, `GROQ_API_KEY`, covers both Groq jobs. Gemini is deliberately not used: its API terms bar apps directed at or likely to be used by people under 18, and LawLo's learners include high school students. `AI_PROVIDER=anthropic` switches the model to Claude for a team with a paid key; speech stays on Groq.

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

Practice works the same way without the model: `POST /api/feedback` rescores the answer from the prepared key on the server. The screen shows the key and the team's explanation first; the model is then asked only to reword the reviewed rationale after a wrong answer, and the team's text stays if that fails.

`POST /api/reword` backs the "explain it more simply" switch. It rewords a lesson reading or an answer's explanation that the browser names by id; the reviewed text is looked up on the server, never sent by the browser.

When Groq's free limit is reached, the endpoints answer 429 with a wait time and the screen shows a countdown with "Practise while you wait".

## Screens

Built from the approved mockups in `design/` (the "Banig Pop" direction, Geom typeface).

| Route | Screen |
| --- | --- |
| `/` | Ask: speak or type, check the transcript, up to two prepared questions back, then the answer board (Why, Legal basis, What you can do, Learn more) |
| `/learn`, `/learn/[topicId]`, `/learn/lesson/[lessonId]` | Topics, a topic's lessons, and a lesson: short reading, practice, feedback, one similar retry, summary |
| `/library`, `/library/[sourceId]` | Laws and lessons, search, exact passage text with its review record |
| `/settings`, `/about`, `/welcome` | Preferences, what LawLo is and is not, first run |

The browser receives `PublicContent` (`src/lib/content/views.ts`): topics, lessons, questions and passages without answer keys, rationales or branch explanations. Those stay on the server.

Not built from the mockups: offline lessons, the "lesson was updated" notice, scene illustrations, live words while recording (a timer shows instead), typed answers to a clarifying question, and follow-up questions inside one answer ("Ask another question" starts a new one).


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

- No accounts. Preferences stay in the browser's storage on the device. Progress is kept there only if the student turns saving on; otherwise it is gone when the tab closes. The Ask conversation lives in memory only.
- Groq receives the question text and the recording for one reply. The team should turn on Zero Data Retention in the Groq console (Data Controls).
- Questions, transcripts and audio are used for one reply and are not stored or logged. Error logs record only the error type.
- The POST endpoints refuse cross-site browser requests, cap body sizes, and rate-limit per network using a salted hash held in memory.
- The in-memory rate limit is a courtesy brake. The real cost ceiling is the spend limit set in each provider's console.

## Known unknowns

- The Groq adapters are tested against a fake server, not the live API, because no key is configured yet. The first live run should confirm the two model names and the strict JSON mode.
- Recording, transcription and read aloud have not been tried on real phones. Browsers record WebM/Opus or MP4/AAC; Groq Whisper lists both, untested here.
- No published benchmark covers Taglish speech-to-text. The plan is to try 15 to 20 of the team's own clips.
- Groq's free limits are per key and shared by every student using the app at once. A demo day crowd may hit them; the app then shows the wait screen.
- Routing quality is to be checked on a fixed question set once real content exists.
- Groq's terms on use by minors should be read by the team before a public pilot.
