# Current status

Updated November 10, 2026. **Stage: MVP under construction; qualification not confirmed.**

## What changed

On November 10, 2026 the team renamed the app from Hakbang to LoLaw and then to **LawLo**, and instructed that the MVP be built now, before the finalist announcement. That instruction is the explicit scope change the earlier no-build rule was waiting for. No organizer was contacted and no organizer ruling is recorded.

## What exists in this repo

- The [six-point brief](PROJECT_BRIEF.md), including a fictional student-fare illustration. It is proposal material, not app content.
- A Next.js app with the **engine but not the screens**: content schema and build-time checks, scoring from prepared keys, the Ask pipeline, Claude and Gemini adapters, and the API endpoints. See [Architecture](ARCHITECTURE.md).
- Unit tests for the engine, run against a made-up fixture that is clearly not legal content.
- A placeholder home page that says the screens are not built.

## What does not exist yet

- **No lesson content.** The bundle has four topics marked "coming soon" and a draft safety referral. The first two modules planned are student fare discounts (RA 11314) and police questioning (1987 Constitution Art. III Sec. 12, RA 7438), written from the official texts and labeled as AI-drafted until the team checks them.
- **No student-facing screens.** They will be built from the mockups once the team approves them.
- **No live AI or speech run.** The adapters have not been exercised against the real APIs because no keys are configured.
- No deployment, team source check, legal review, measured impact, partnership, submission confirmation or qualification evidence is recorded. Public pilot still requires qualified Philippine legal review.

## Milestones

1. **Engine** (this change): content checks, scoring, Ask pipeline, endpoints, tests.
2. **Content:** two sourced modules; team source check of every passage.
3. **Screens:** build from approved mockups; connect keys; test voice on real phones.
4. **Evaluate:** fixed question set for the model choice; the team's own Taglish clips for speech-to-text.
5. **Finals deliverables** due December 1, 2026: prototype, repo, and the human-made deck.

## Competition verification — November 9, 2026

- **Category resolved for wording:** use “education-focused civic literacy,” not an official “Education Track.” Neither the supplied rules nor the public [event site](https://techconnect-zeta.vercel.app/) names that track. The site’s [Google registration form](https://docs.google.com/forms/d/e/1FAIpQLSchXcQegCdlKeHwpqV2fSOk0GxTf8YaPiAh1Xe-gdmhr2t0Cg/viewform) requires sign-in and returned HTTP 401 in the unauthenticated check; its private fields were not inspected. No unsupported category claim remains.
- **Official rules checked:** read the current [CTI guidelines linked by the event site](https://docs.google.com/document/d/1dz1IY2cske1AtaSez4w_cQNPlxnOxh7QZfce9-ltVgc/edit) through Google Drive. Section 4 still requires preliminary-video functionality evidence. The FAQ allows a demonstrable application, prototype, proof of concept or functional representation rather than a production-ready system. It does not expressly approve a paper walkthrough or waive the evidence requirement before qualification.
- **Dates:** supplied and live guidance give November 10, 2026 at 11:59 PM Asia/Manila for submission, November 11–12 for preliminary judging, and November 13 for finalists. The leader submits; required deck/video are human-created and school records remain outside Git.

## Preliminary evidence

The no-build gate was settled by the team's scope change above, not by an organizer ruling. Do not describe proposal-only material, or the engine without screens, as a working app. The user explicitly declined permission to contact organizers; preserve that instruction.

Prepared clarification for CAIST, `caist@g.batstate-u.edu.ph`, an administrator address in the official rules:

**Subject:** AIdeathon preliminary screening — acceptable proposal-stage evidence

> Good day. Our team is preparing a proposal for the November 10 AIdeathon screening and plans to build the application after qualifying. Section 4 asks for functionality evidence, while the FAQ allows a prototype, proof of concept or functional representation. Would a human-presented, clearly labeled non-running walkthrough of a sourced scenario, prepared check and intended voice-assisted interaction satisfy preliminary screening, or must the video show an executing technical proof of concept? If a non-running walkthrough is acceptable, please confirm the expected evidence. Thank you.

This is a team-only draft, not a sent message or a submission script. The user declined organizer contact; do not send it. Do not invent organizer approval.

## Repository boundary

Earlier technical planning is preserved in Git history at `6e94d49`. It was a design reference for this build, not current instructions; [Architecture](ARCHITECTURE.md) describes what the code does.
