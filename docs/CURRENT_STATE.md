# Current status

Updated December 1, 2026. **Stage: MVP under construction; LawLo is in the Top 10 finalists (announced Nov 15).**

## December 1, 2026

- **Finals kit for issues #7–#17** is in [`docs/finals/`](finals/README.md): go-live and phone test checklist, source-check report, routing and voice test, usability and staff interview kits, business numbers, demo script and Q&A, rehearsal and backup checklist, submission checklist. Each file says what people still have to do.
- **Harassment in Ask (#9), decided by Jai:** words-only harassment (jokes, remarks, messages, posts) by schoolmates or school staff with a school-process question goes to the Safe Spaces rule. Touching, assault, stalking, threats, photo blackmail, fear, self-harm and any adult harming a child stay on the safety referral, and the router is told to choose safety when unsure (`src/lib/providers/prompts.ts`). The routing set now scores the two harassment scenarios and adds two must-stay-safe school cases (31 items). Not yet run against the live model.
- **Source check aid (#10):** `scripts/source-check.py` confirmed all 52 passages match lawphil.net word for word with correct hashes. Public sources list 911, 1383, 163 and 1553 as working; nobody has called them, and Bantay Bata 163 was scaled down in 2020. No item is `source_checked` yet: a teammate reads and signs with `scripts/mark-source-checked.py`.
- **Voice test (#11):** `npm run eval:voice` scores the team's own recordings of 10 fixed lines (`scripts/eval/voice-clips.json`). Not run: no key here, no recordings yet.
- **Cost:** Groq's own prices (checked Dec 1) put AI at about ₱6.50 per student a year, not ₱5.

## What changed

On November 30, 2026 the team proposed a direction for the finals: LawLo stays free for civic literacy, and schools pay for a **campus kit** that teaches students the rules that cover them, starting with the Safe Spaces Act (RA 11313). The plan, its risks and the business model are in `docs/FINALS_PLAN.md` (branch `jeushdev/pitch-deck`, PR #18) and the work is split into issues #7–#17. The team has not yet confirmed it. The campus kit is shown in the pitch, not as a new screen: its first module lives in the existing Rights at school topic. Accounts, completion records and a school admin view do not exist and are roadmap only. Jai (`sjmbaldesco`) owns the Vercel project and handles hosting.

On November 10, 2026 the team renamed the app from Hakbang to LoLaw and then to **LawLo**, and instructed that the MVP be built now, before the finalist announcement. That instruction is the explicit scope change the earlier no-build rule was waiting for. No organizer was contacted and no organizer ruling is recorded.

Minimal onboarding is required before personalized Learn/Ask: education level, self-reported civic familiarity and language preference. Answers are revisable and guide explanations, not grades or legal eligibility. Signup is not required; age, income and identifying details are outside the form.

The same day the team approved the "Banig Pop" mockups and chose free services: Groq for the AI and for speech-to-text, and the phone's own voice for read aloud. Gemini was dropped because its API terms bar apps likely to be used by people under 18.

## What exists in this repo

- The [six-point brief](PROJECT_BRIEF.md), including a fictional student-fare illustration. It is proposal material, not app content.
- The **engine**: content schema and build-time checks, scoring from prepared keys, the Ask pipeline, Groq adapters, and the API endpoints. See [Architecture](ARCHITECTURE.md).
- The **screens**, built from the approved mockups: first run (with education level, civic familiarity and language), Ask (voice or typed, clarifying questions, answer board, safety, out-of-scope, AI-down and wait states), Learn (topics, reading, practice, feedback, retry, summary), Library, Settings and About, in English, Filipino and Taglish with three text sizes.
- Unit tests for the engine, run against a made-up sample bundle that is clearly not legal content, and structural tests for the two real modules (`tests/modules.test.ts`).
- **Three sourced lesson modules, all AI-drafted and unchecked:** student fare discount (RA 11314; topic Getting around), police questioning (1987 Constitution Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630; topic Talking with authorities), and harassment complaints at school (RA 11313 Secs. 21, 22 and 32; topic Rights at school, added November 30, 2026 as the first campus kit module). Each has Ask rules, lessons with a reading, and practice questions with prepared retries. Passages are copied from lawphil.net, see `content/release/modules/`.
- A **routing test**: 29 made-up questions in English, Filipino and Taglish (`scripts/eval/routing-set.json`) and `npm run eval:routing`, which sends them through the live router and reports how often it picked the expected rule, out of scope or safety referral. **It has not been run**, because no key is set here. Two Safe Spaces scenario questions are observed, not scored, to see whether the router sends them to the safety referral (issue #9).

## What has and has not been checked

- Checked: typecheck, lint, tests and the production build pass. Every screen was opened in a phone-sized desktop browser (390 by 844) with the sample bundle and with the AI replies mocked, and compared with the mockups.
- **Not checked: anything live.** No Groq key is configured, so Ask, transcription and rewording have not run against the real service. The microphone and read aloud have not been tried on a real phone.
- The Filipino interface wording was drafted by AI. A native speaker on the team should review it (`src/lib/ui/strings.ts`).
- The referral numbers on the safety screen (911, Makabata 1383, Bantay Bata 163, NCMH 1553) are shown as "pending verification" until the team confirms them. Public sources for each are in `docs/finals/SOURCE_CHECK.md`.

## What does not exist yet

- **Harassment routing is untested live.** Since Dec 1 (#9), words-only school harassment should reach the Safe Spaces rule and anything with touching, threats or fear the safety referral; the routing test has to confirm it.
- **No source check yet.** The three modules above are `draft`: a teammate must compare every passage with the official page and set `source_checked`, and a Philippine lawyer must review the meaning. Until then `RELEASE_MODE=controlled_demo` (the production default) serves nothing; `RELEASE_MODE=development` serves them with the "AI-drafted. Team source check pending. Legal review pending." label. The quotes come from lawphil.net because the official gazette and Supreme Court e-library sites refused our fetch (403); the team should confirm against those sites. Other topics (online and privacy, home and community) have no content. `LAWLO_SAMPLE_CONTENT=1` still adds the made-up sample lesson.
- **Filipino text in the modules is AI-written** and needs a native speaker's check. Question rationales and the college-level explanations are English only and fall back visibly.
- **Familiarity question is not in the approved mockups.** It was added on November 11, 2026 to meet the onboarding requirement, styled like the mockup's Reading level control (first run step 2 and Settings). The team should approve it or supply a frame.
- **Mockup frames not built:** offline lessons, the "lesson was updated" notice, scene illustrations, live words while recording, typed answers to a clarifying question, and follow-up questions inside one answer.
- No deployment, team source check, legal review, measured impact, partnership, submission confirmation or qualification evidence is recorded. Public pilot still requires qualified Philippine legal review.

## Milestones

1. **Engine:** done.
2. **Screens:** done from the approved mockups; live voice and AI still to be tried on real phones.
3. **Content:** three sourced modules written (drafts); team source check of every passage and lawyer review still to do (issue #10).
4. **Go live:** add `GROQ_API_KEY`, turn on Zero Data Retention, deploy to Vercel (issue #7, Jai).
5. **Evaluate:** routing question set and script written, not yet run; the team's own Taglish clips for speech-to-text still to record (issue #11).
6. **Finals deliverables** due December 1, 2026: prototype, repo, and the human-made deck.

## Competition verification — November 9, 2026

- **Category resolved for wording:** use “education-focused civic literacy,” not an official “Education Track.” Neither the supplied rules nor the public [event site](https://techconnect-zeta.vercel.app/) names that track. The site’s [Google registration form](https://docs.google.com/forms/d/e/1FAIpQLSchXcQegCdlKeHwpqV2fSOk0GxTf8YaPiAh1Xe-gdmhr2t0Cg/viewform) requires sign-in and returned HTTP 401 in the unauthenticated check; its private fields were not inspected. No unsupported category claim remains.
- **Official rules checked:** read the current [CTI guidelines linked by the event site](https://docs.google.com/document/d/1dz1IY2cske1AtaSez4w_cQNPlxnOxh7QZfce9-ltVgc/edit) through Google Drive. Section 4 still requires preliminary-video functionality evidence. The FAQ allows a demonstrable application, prototype, proof of concept or functional representation rather than a production-ready system. It does not expressly approve a paper walkthrough or waive the evidence requirement before qualification.
- **Dates:** supplied and live guidance give November 10, 2026 at 11:59 PM Asia/Manila for submission, November 11–12 for preliminary judging, and November 13 for finalists. The leader submits; required deck/video are human-created and school records remain outside Git.

## Preliminary evidence

The no-build gate was settled by the team's scope change above, not by an organizer ruling. Do not describe proposal-only material, or screens running on sample content with mocked AI replies, as a working app with real legal content. The user explicitly declined permission to contact organizers; preserve that instruction.

Prepared clarification for CAIST, `caist@g.batstate-u.edu.ph`, an administrator address in the official rules:

**Subject:** AIdeathon preliminary screening — acceptable proposal-stage evidence

> Good day. Our team is preparing a proposal for the November 10 AIdeathon screening and plans to build the application after qualifying. Section 4 asks for functionality evidence, while the FAQ allows a prototype, proof of concept or functional representation. Would a human-presented, clearly labeled non-running walkthrough of a sourced scenario, prepared check and intended voice-assisted interaction satisfy preliminary screening, or must the video show an executing technical proof of concept? If a non-running walkthrough is acceptable, please confirm the expected evidence. Thank you.

This is a team-only draft, not a sent message or a submission script. The user declined organizer contact; do not send it. Do not invent organizer approval.

## Repository boundary

Earlier technical planning is preserved in Git history at `6e94d49`. It was a design reference for this build, not current instructions; [Architecture](ARCHITECTURE.md) describes what the code does.
