# Finals kit (issues #7–#17)

Written December 1, 2026. One file per issue. Each file says what the repo now carries and, in a **People still have to** box, what only the team can do. Nothing here reports a result that was not produced; every `[TEAM TO FILL]` stays blank until someone has the real number.

| Issue | What it is | File | Repo side | Still needs people |
|---|---|---|---|---|
| #7 | Go live: Groq key, deploy, real phone test | [GO_LIVE_CHECKLIST.md](GO_LIVE_CHECKLIST.md) | Env var list, phone test script, QR step | Deploy fix is in the "Fix failed deployments" branch; the phone test needs a real phone |
| #8 | Safe Spaces module in Rights at school | merged in PR #19 | Done (RA 11313 Secs. 21, 22, 32; 1 lesson, 8 questions) | Native Filipino check; lawyer review |
| #9 | How Ask handles harassment questions | `src/lib/providers/prompts.ts` | **Decided Dec 1 (Jai): narrow the safety screen.** Words-only harassment by schoolmates or staff with a school-process question goes to the Safe Spaces rule; touching, threats, stalking, photo blackmail, fear, self-harm or abuse still go to the safety referral. When unsure, safety. | Confirm with the routing test (#11) |
| #10 | Source-check demo passages and hotlines | [SOURCE_CHECK.md](SOURCE_CHECK.md) | Machine check: **52 of 52 passages match lawphil.net exactly**; all 4 hotlines found in public sources | A teammate reads and signs (`scripts/content/mark-source-checked.py`) |
| #11 | Routing and Taglish voice test | [ROUTING_AND_VOICE_TEST.md](ROUTING_AND_VOICE_TEST.md) | 31 questions, scored for #9 too; voice clip protocol and sheet | Run with the Groq key; record 10 clips |
| #12 | Student usability sessions | [USABILITY_KIT.md](USABILITY_KIT.md) | Script, tasks, before/after items, tally sheet | Run 10–15 sessions |
| #13 | Staff interviews and expression of interest | [STAFF_INTERVIEW_KIT.md](STAFF_INTERVIEW_KIT.md) | Interview guide, notes sheet, EOI letter template | Run 2–3 interviews, ask for a signed EOI |
| #14 | Business model and market slide content | [BUSINESS_AND_MARKET.md](BUSINESS_AND_MARKET.md) | Costs recomputed with Groq's own prices, market reach sourced | Confirm the price with staff |
| #15 | Deck outline, demo script, Q&A | [DEMO_SCRIPT_AND_QA.md](DEMO_SCRIPT_AND_QA.md) + `docs/pitch/PITCH_DECK_OUTLINE.md` | Word-for-word 5 min script, updated Q&A | Fill numbers, assign Q&A owners |
| #16 | Build deck by hand, backup demo, rehearse | [REHEARSAL_AND_BACKUP.md](REHEARSAL_AND_BACKUP.md) | Shot list, rehearsal log, demo-day checklist | Build the deck by hand, record, rehearse 3 times |
| #17 | Repo docs and submission | [SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md) | Docs updated; checklist | Team lead submits |

Hard rules that apply to all of it: the deck and any video are made by the team by hand (guideline 4.5); no invented numbers, partners or letters (guideline 7.4); never say "legally reviewed".
