# LawLo: polish handoff for Jeush

Written 2026-11-11 for Jeush (repo owner, `jeushdev`), who takes over polishing LawLo from Jai (`sjmbaldesco`). Facts below come from the repo at `main` (c7f9e2a, after PR #3), the project notes and the competition files. Anything marked **Unconfirmed** was not verified by whoever wrote this; ask Jai.

## 1. The 60-second picture

LawLo is a free web app for Filipino high school and college students: short rights lessons with practice, plus an Ask screen where they speak or type a situation and get a five-part, source-cited answer (short answer, why, legal basis, what you can do, learn more). Mascot is "Lolo", an elder AI guide always labelled "AI guide". Tagline: *Know your rights. Learn by doing.* It gives legal information, not legal advice.

It is entered in the BatStateU **Tech Connect: SYNC AIdeathon**. The design rule that keeps it from being "just a chatbot" (guideline 1.5): the AI only routes a question to a prepared rule and rewords reviewed text. Code, not the model, picks the answer, scores practice and supplies every legal quote. Read `docs/ARCHITECTURE.md` before changing anything in `src/lib/assistant/` or `src/lib/providers/`.

Stack: Next.js (App Router), TypeScript, Tailwind, JSON content in the repo, no database, no accounts. Node 22+.

## 2. Where things stand

| Area | State |
| --- | --- |
| Engine (content schema + build checks, scoring, Ask pipeline, Groq adapters, API routes) | Done. PR #2. 72 tests, typecheck, lint and build passed when merged. |
| Screens (first run, Ask, Learn, Library, Settings, About; EN / Filipino / Taglish; 3 text sizes) | Built from the approved "Banig Pop" mockups (PR #1 designs, PR #2 build). Checked only in a 390x844 desktop browser with **mocked** AI replies. |
| Lesson content | PR #3: student fare (RA 11314, the Act only) and police questioning (1987 Const. Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630). **All AI-drafted, status `draft`.** |
| Live AI, voice, phone | **Never run.** No `GROQ_API_KEY` is set anywhere. Mic and read aloud never tried on a real phone. |
| Deployment | **None.** |

Current content size: 2 modules, 4 lessons, 24 practice questions, 5 rules; 36 passages across 5 sources. Three of the five topics (Rights at school, Online and privacy, Home and community) are `coming_soon` with no content.

## 3. Prioritized task list

Suggested internal targets are mine, not from the rules. Adjust them with the team.

### P0: make it real (before the Nov 13 finalist announcement)

1. **Deploy to Vercel.** You must do the import: the repo is under `jeushdev` and Jai's login cannot import it. Framework preset Next.js, default build (`npm run build` runs `content:check` first). Set `GROQ_API_KEY` in Vercel env vars, never in the repo or in chat. Heads-up: with the production default `RELEASE_MODE=controlled_demo`, **the deployed app will show no lessons and answer nothing**, because every item is still `draft`. For testing, set `RELEASE_MODE=development` on the Preview environment only (it serves drafts with an "AI-drafted, team source check pending, legal review pending" label). Do not show that preview to judges as finished legal content.
2. **Groq key and privacy setting.** Create a free key at console.groq.com/keys (no card), then in the Groq console turn on **Zero Data Retention** under Data Controls. The app promises it stores no chats or recordings, so this must be on. Jai's setup status is **Unconfirmed**; check whether a key already exists before making another.
3. **Live smoke test on real phones.** Android Chrome and iPhone Safari at minimum. Walk this list and fix or log each failure:
   - Ask by typing: clarifying question appears, five-part answer, source sheet opens with exact text.
   - Ask by voice: mic permission, recording, transcript is editable, Taglish and Filipino transcription quality, behavior when permission is denied.
   - Read aloud: does the phone have a Filipino voice? The app is meant to say so when it does not.
   - Learn: reading, wrong answer then AI-reworded rationale, retry, summary.
   - Failure states: AI off (`AI_ENABLED=false`), Groq 429 countdown with "Practise while you wait", slow network.
4. **Source-check every passage** (a teammate, not the AI). See section 5. Nothing can be shown to judges in `controlled_demo` until this is done and recorded.

### P1: make it demo-safe (before Dec 1)

5. **Demo-day rate-limit plan.** Free Groq limits are shared by every user of the key and are tight (about 8,000 tokens/min per model and about 1,000 requests/day were the figures noted; confirm in the console). An Ask can use one to two model calls plus rewording, so expect **roughly 2 to 3 questions a minute** before 429s. Do not let judges or teammates burn the quota right before the live pitch. Options, in order of what I would do: (a) keep the pitch flow to one scripted question and rehearse it on the real key at the real venue; (b) record a backup screen capture of the full flow on a working run, as a fallback only, labelled as a recording; (c) a paid key via `AI_PROVIDER=anthropic` is already supported in code for the model, but Jai declined a paid top-up, so **ask before spending money**. Splitting across several free accounts to dodge limits is not something I would recommend, since it risks account bans and is hard to defend in Q&A.
6. **Native Filipino read** of `src/lib/ui/strings.ts` and all Filipino in the two module files. All of it is AI-written. Rationales and college-level explanations are English only and fall back visibly; decide whether that is acceptable or fill them in.
7. **Verify the safety-screen hotlines** against official sources: 911, Makabata Helpline 1383, Bantay Bata 163, NCMH Crisis Hotline 1553. They display as "pending verification" until then (`content/release/base.json`, `safetyReferral`).
8. **Lawyer review.** Section 5 explains the status ladder. Until a Philippine lawyer signs off, never say "legally reviewed" anywhere (app, deck, video, Q&A). Say "planned". Misrepresentation (guideline 7.4) can disqualify the team.
9. **Lolo poses.** Only `public/lolo/lolo-thinking.webp` and `lolo-worried.webp` exist. Waving and happy poses are missing. Also confirm who made the Lolo art and with what; the FAQ says AI tools used must be disclosed with their role, so be ready to say. **Unconfirmed.**
10. **Evaluate the AI honestly.** Judges may ask about accuracy and model choice (guideline 5.2). Build a small fixed question set (say 20 to 30, in English, Filipino and Taglish, including out-of-scope and unsafe ones) and record how often routing lands on the right rule. Record a handful of the team's own Taglish voice clips and note transcription errors. Put the numbers in the deck only if you ran them.

### P2: polish, only after P0 and P1

11. Unbuilt mockup frames (in `design/mockups`): typed answers to a clarifying question; follow-up questions inside one answer (today "Ask another question" starts a new one); live words while recording (a timer shows instead); "lesson was updated" notice; offline lessons; scene illustrations. My ranking: typed clarify answers and follow-ups first, since they strengthen the "asks before answering" story; skip offline and the updated notice unless time is spare.
12. Accessibility and performance pass on a cheap Android phone: tap targets, contrast, text sizes, load time, no horizontal scroll. Every frame was designed to fit 390x844 without scrolling; check that still holds with Filipino text and the large text size.
13. **Do not add topics yet.** The coach's advice was that one complete topic beats three half-done ones. Finish checking and reviewing the existing two modules before writing a third. If you do add content, follow `content/release/modules/README.md` exactly (exact quotes, SHA-256, invented names only, at most two slots per rule).

## 4. Competition rules and traps

Source: `AIdeathon Guidelines.pdf` and the coach's `AIdeathon_Feedback.pdf` (copies in the repo root: `aideathon_guidelines.md` and `AIdeathon_Feedback.pdf`).

**Dates (2026):** registration and preliminary submission closed Nov 10, 11:59 PM; preliminary judging Nov 11 to 12; **top 10 announced Nov 13**; masterclasses (mandatory for finalists) Nov 16 Customer Discovery 1 to 5 PM, Nov 19 AI Tools for Prototyping 8 AM to 12 NN, Nov 23 Business Model 8 AM to 12 NN, all online; presentation order announced Nov 23; **final prototype, pitch deck and repo due Dec 1, 11:59 PM**; **demo day Dec 3** at STEER Hub, BatStateU Alangilan: 5 minutes live pitch and demo plus 5 minutes judges' Q&A, with a visible timer. Finalists also sign a Terms of Reference with CTI. Skipping demo day without an accepted reason can forfeit the slot (9.11).

**Finals scoring (100):** Problem and Impact 20; AI Innovation and MVP 25; Market Validation 20; Business Model 20; Pitch Delivery 15. Preliminary was Problem 30, Innovation and AI Integration 30, Market Potential 20, Impact 20.

**Ways to get disqualified or penalized:**
- AI-generated video, deck, avatar or voiceover for the pitch (4.5). Team voices, team-made deck, human-recorded demo. This applies to the pitch materials, not the app's own read-aloud feature, but do not use that voice in the video.
- Misrepresentation of results, AI usage, or development (7.4). Never claim: legal review done, measured impact, partnerships, users tested, or a working feature that only runs on mocks or the sample bundle. `LAWLO_SAMPLE_CONTENT=1` is labelled "not a real law" for a reason.
- "Simply an AI chatbot" (1.5). Keep the grounded, cited, asks-first design intact.
- Late or over-time submission (7.1, 7.2). Video limit was 2:00; the demo day timer is strict.
- Responsible AI (9.7): privacy, accuracy, transparency, bias. Expect Q&A on data sources, model choice, accuracy, privacy, limitations (5.2).
- Third-party resources must be licensed and attributed (9.2, 9.3). Geom font is OFL (`src/app/fonts/OFL.txt`). Law texts come from lawphil.net; cite it and the official source.
- No confidential or private information in materials (9.15). School IDs and COR stay out of Git.

**Standing team rules:** disclose AI tools and their role (FAQ). Jai declined contacting organizers; do not email them on the team's behalf, including the clarification draft in `docs/CURRENT_STATE.md`.

## 5. Content review: how to unlock the app

Every source, rule, lesson and question carries a `review` block (passages do not; they inherit through their source). Status ladder: `draft` → `source_checked` → `legal_reviewed`; `suspended` is never served.

| Mode | Serves | Default |
| --- | --- | --- |
| `development` | drafts too, labelled unchecked | local `npm run dev` |
| `controlled_demo` | `source_checked` and above | production builds |
| `public_pilot` | `legal_reviewed` only | none |

Withholding cascades: a rule or question is hidden if any passage it rests on is hidden. So a single unchecked source can silently empty a lesson.

**Source-check procedure** (done by a human, per passage):
1. Open the official page, not lawphil. Official Gazette and the Supreme Court e-library returned 403 to the AI's fetches, but should load in a normal browser. Lawphil is a fallback only and carries a watermark (`lawphi1`, `1âшphi1`) inside the text that must stay out of quotes.
2. Compare each passage in `content/release/modules/*.json` word for word, including punctuation. If RA 10630 amends RA 9344, the quote must be the amending Act's text for that section and `locator` must say so.
3. If it differs, fix `text`, regenerate `sha256` with `npm run content:check -- --hash "<exact text>"`, and re-run.
4. When every passage of a source matches, set that source's `review` (and the rules, lessons, questions resting on it) to `status: "source_checked"`, `sourceCheckedBy: "<name>"`, `sourceCheckedAt: "YYYY-MM-DD"`. `draftedBy` stays `"ai"`.
5. `npm run content:check`, `npm test`, then open the PR.

The SHA-256 only catches accidental edits after the fact. It does **not** prove a quote matches the law.

Only a qualified Philippine lawyer sets `legal_reviewed` (`legalReviewedBy`, `legalReviewedAt`). The scope defaults below mean a lawyer has real questions to answer, so give them the module files and the five Ask rules.

**Scope defaults, unconfirmed by Jai:** RA 11314 only (not its IRR, not LTFRB or DOTr rules); police questioning covers adults in lesson 1 and under-18s in lesson 2. If Jai changes either, content and rules change.

## 6. Working agreements

- Work on a branch and open a PR; never push straight to `main`. If a PR was merged, start follow-up work from the latest `main` as a new branch and a new PR.
- Secrets: keys only in `.env.local` and Vercel env vars. `.env.example` is the only file with key names.
- Gemini is barred for this app: its API terms exclude apps likely used by under-18s, and LawLo serves high schoolers. Do not switch to it. The model is `openai/gpt-oss-120b` (routing) and `openai/gpt-oss-20b` (rewording) on Groq, speech-to-text is `whisper-large-v3`.
- Privacy promises you must not break: no accounts, no stored chats, recordings or transcripts, error logs record only error type, preferences stay in the browser.
- The model never decides a legal outcome, never scores an answer, never supplies a quote. Keep it that way.
- Mockups and tokens in `design/` (Geom font, palette ube / dalandan / mangga / gumamela / pandan / dagat / gabi / sampaguita, nav pill LIBRARY | ASK/LEARN | SETTINGS, verdict stamps OO / HINDI / DEPENDE) are the approved direction. Do not restyle without Jai's say-so.
- Name is **LawLo**. Older names Hakbang and LoLaw may still appear in old files; `hakbang/` and `lolaw/` notes in the project folder are history. No trademark or IPOPHL check was done for LawLo.

## 7. Commands and map

```bash
npm install
cp .env.example .env.local        # add GROQ_API_KEY
npm run dev                       # http://localhost:3000, serves drafts
LAWLO_SAMPLE_CONTENT=1 npm run dev  # adds a made-up lesson, red "not a real law" banner
npm test && npm run typecheck && npm run lint
npm run content:check             # also runs before every build
```

| Path | What |
| --- | --- |
| `content/release/` | Content bundle (`base.json`, `modules/*.json`) |
| `src/lib/content/` | Schema, release gating, validation |
| `src/lib/assistant/` | Ask pipeline, rule matching, feedback |
| `src/lib/providers/` | Groq and optional Anthropic adapters, prompts |
| `src/app/api/` | `ask`, `transcribe`, `feedback`, `reword`, `health` |
| `src/screens/`, `src/components/` | UI |
| `src/lib/ui/strings.ts` | Interface text in EN / Filipino / Taglish |
| `design/` | Mockups, `tokens.json`, README with frame IDs |
| `docs/` | Brief, current state, architecture |

Update `docs/CURRENT_STATE.md` as items above complete, so the repo stays honest.

## 8. Open questions for Jai

1. Was the Nov 10 registration submitted, and what did the video and deck claim? Jeush must not contradict them, and the Dec 1 material has to stay consistent.
2. Confirm the scope defaults in section 5.
3. Is `GROQ_API_KEY` already created, and under whose Groq account?
4. Who are the four team members and the adviser, and who is the source checker and the lawyer contact? Nobody is assigned in the repo.
5. Is a paid backup model (Anthropic key) acceptable for demo day, or stay free-only?
6. Who made the Lolo art and with what tools?
7. Must the repo be public for the Dec 1 submission? Not stated in the guidelines.
