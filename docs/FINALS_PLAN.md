# LawLo finals plan: campus kit

Written November 30, 2026. A proposal for the team to confirm, not a record of finished work. Facts come from this repo, the competition rules (`docs/competition/aideathon_guidelines.md`) and the sources linked below. Untested guesses are marked **(assumption)**.

**Deadline:** final prototype, pitch deck and repo due **Dec 1, 2026, 11:59 PM**. Live pitch Dec 3: 5 min pitch and demo, 5 min Q&A.

## 1. The direction in one line

LawLo stays free for civic literacy. Schools pay for a **campus kit** that teaches students the rules that cover them and checks that they can apply them, starting with the Safe Spaces Act (RA 11313).

| | |
|---|---|
| Free tier | Current civic literacy modules: student fare (RA 11314), police questioning |
| Paid tier | Campus kit: Safe Spaces at school first; the school's own handbook rules later |
| Buyer | School offices: Student Affairs, Guidance, the Committee on Decorum and Investigation (CODI) |
| Users | Students |
| First market | Private colleges; public universities and employers later |
| Price | ₱30 per student per year **(assumption, test in interviews)** |

Why schools: RA 11313 Sec. 22 requires school heads to disseminate the Act and a code of conduct, set prevention measures and create a CODI; Sec. 23 sets fines for not doing so ([RA 11313](https://lawphil.net/statutes/repacts/ra2019/ra_11313_2019.html)). Posting a copy does not show students understood it. LawLo helps a school do that duty well; it does **not** make a school compliant, and we must not say it does.

Why not the alternatives: a generic handbook chatbot already exists in several forms (an [Ateneo prototype](https://archium.ateneo.edu/asmph-pubs/229), UPOU's [LOURA](https://www.upou.edu.ph/news/upou-office-of-the-university-registrar-introduces-loura-ai-powered-registrar-assistant-chatbot/), [Sprout Concierge](https://sprout.ph/product/concierge/)); report intake needs a database and handles sensitive cases; law students are a crowded market with essay answers our scoring can't grade; grants alone leave the business slide empty.

## 2. Review against the final criteria

| Criterion | Pts | Where we are | What moves the score |
|---|---|---|---|
| Problem and Impact | 20 | One youth-participation stat (UNICEF), no user evidence | Two-sided problem (students can't apply rules; schools can't show they were understood), the RA 11313 duty, real interview quotes, a small usability test |
| AI Innovation and MVP | 25 | Engine and screens built; **no live AI call, deploy or phone test recorded**; all content `draft` | A deployed app that runs live, a routing test with real numbers, a Taglish voice test, a demo that shows both tiers |
| Market Validation | 20 | Nothing gathered | 10–15 student sessions, 2–3 staff interviews, ideally one written expression of interest, a competitor table, sourced market size |
| Business Model | 20 | Not chosen | One model, one price, rough unit costs, pilot-to-license path, what stays free |
| Pitch Delivery | 15 | Outline and brand sheet done; deck not built | Hand-built deck, timed rehearsals, backup recording, Q&A owners |

Market and Business are 40 points and need human work today (interviews). The AI score depends on the app actually running live, which nobody has seen yet. Those two are the critical path.

### Risks found in review

1. **Deployed app serves nothing until the source check.** Production defaults to `RELEASE_MODE=controlled_demo`, which serves only `source_checked` or `legal_reviewed` items (`src/lib/content/validate.ts`). Every item is `draft`, and withholding cascades. Either a teammate source-checks every demo passage, rule, lesson, question and the safety referral, or the deploy runs `RELEASE_MODE=development` with the visible "AI-drafted" label.
2. **Ask may route harassment questions to the safety screen.** The router prompt picks `serious_risk` for abuse or threats "even when a rule also fits" (`src/lib/providers/prompts.ts`). That safeguard stays. The Safe Spaces Ask rule should cover procedure ("who handles complaints at school?"); scenarios go in Learn, which doesn't use the router.
3. **Overclaim in the outline.** The model writes the "Why" text; code checks its length and cited passage ids, not its truth. Say the short answer, law text and next steps come from reviewed content, and the AI only rewords the explanation. Don't say it "cannot hallucinate".
4. **No new screens without approved mockups** (`AGENTS.md`). The Safe Spaces module goes in the existing `rights-at-school` topic, which is already `coming_soon`. Free versus campus kit is shown in the deck, not as a new app screen.
5. **Free Groq limits** are shared by everyone on the key (see `docs/history/HANDOFF-jeush.md`). Keep phones off the demo key on demo day and have the backup recording ready.
6. **Branch state.** `jeushdev/pitch-deck` (this plan, deck outline, brand sheet, Lolo cut-outs) is not pushed and is behind `origin/main` by PR #6. Merge `origin/main` into it before opening a PR.

## 3. What we build, and what we don't

**Build by Dec 1:**
- Safe Spaces module in `rights-at-school`: one Ask rule on school complaint procedure, one or two lessons, three or four practice questions with retries.
- A routing test script and a fixed question set, so the deck can quote real accuracy numbers.
- Live deploy with a QR code.

**Roadmap only (say so on the slide):** accounts, completion records and export, school admin view, handbook import, employer edition, anonymous counts of which rules students ask about (rule ids only, never question text).

**Dropped:** report intake, law-student product, mocked admin dashboard, fake login.

## 4. Demo (90 s)

1. **Ask, free tier:** voice question on the student fare, editable transcript, one clarifying question, verdict, tap Legal basis (40 s).
2. **Learn, campus kit:** open Rights at school, a Safe Spaces situation, answer wrong, score from the key, AI explanation labelled as reworded, retry (40 s).
3. **Practice done** summary: "this is what a school buys, at ₱30 per student a year" (10 s).

Fallback: the screen recording of the same flow, played offline.

## 5. Business model

- **Revenue:** yearly campus license, ₱30 per student **(assumption)**. Example: a 3,000-student college pays ₱90,000 a year.
- **Path:** free app shows quality → one-semester pilot at one school → yearly license → more private colleges → employer edition (RA 11313 Sec. 17 has matching employer duties).
- **Later revenue:** handbook setup fee, completion reports.
- **Rough yearly cost for that college:**

| Cost | Estimate |
|---|---|
| AI, about 30 questions per student, voice included | about ₱19,400 (about ₱6.50 per student), updated Dec 1 from Groq's own prices |
| Commercial hosting | about ₱14,000 |
| Content writing and legal review | not priced |
| Support, updates, sales | not priced |

AI cost first used third-party listings of Groq prices; Groq's own pages are higher (see `docs/finals/BUSINESS_AND_MARKET.md`) (gpt-oss-120b about $0.15 in / $0.60 out per million tokens, Whisper about $0.11 per audio hour; [plugsky](https://plugsky.com/articles/groq-pricing), [costbench](https://costbench.com/software/llm-api-providers/groq/)), about 1,500 input and 500 output tokens per routing call, up to three calls per question, and ₱58 per dollar. Check Groq's own pricing page. Hosting assumes Vercel Pro at about $20 a month, from memory.

- **Market size:** CHED reported 4.79M higher-education students as of Dec 31, 2023 ([Malaya](https://malaya.com.ph/news/women-enrolled-in-masters-programs-outnumber-men-7-to-3-ched)); verify against CHED's own data before using. Present it as reach, with a small first target (for example, three private colleges in Batangas), not as revenue we expect.
- **Biggest risks:** schools may be content with seminars and posting; public universities buy slowly; each school's content needs human checking.

## 6. Work plan

Owner column says who **can** do it. Nobody is assigned yet.

| Issue | Work | Who can do it | When |
|---|---|---|---|
| #7 | Go live: Groq key, Zero Data Retention, Vercel deploy, phone test, QR | Team (needs accounts) | Nov 30 |
| #8 | Safe Spaces module in Rights at school | Dev (Claude can draft) | Nov 30 → Dec 1 AM |
| #9 | Decide how Ask handles harassment questions | Team decision, dev tests | Dec 1 AM |
| #10 | Source-check demo passages, verify hotlines, set review records | Team only | Dec 1 AM |
| #11 | Routing and Taglish voice test with real numbers | Dev writes script, team records clips | Dec 1 AM |
| #12 | Student usability sessions (10–15) | Team only | Nov 30 → Dec 1 AM |
| #13 | Staff interviews (2–3) and expression of interest | Team only | Nov 30 → Dec 1 AM |
| #14 | Business model and market slide content | Dev drafts, team confirms price | Dec 1 |
| #15 | Update deck outline, Q&A and claims for the campus kit | Dev (Claude can draft) | Dec 1 |
| #16 | Build the deck by hand, record backup demo, rehearse | Team only | Dec 1 → Dec 2 |
| #17 | Update repo docs and submit | Dev + team lead | Dec 1, by 9 PM |

Issues are in [sjmbaldesco/aideathon](https://github.com/sjmbaldesco/aideathon/issues) and unassigned.

**Checkpoints**
- **Dec 1, 12:00 noon:** go or no-go on the Safe Spaces module. If it isn't working and source-checked, demo the two current modules and present the campus kit as the next step.
- **Dec 1, 9:00 PM:** submission sent, leaving buffer before 11:59 PM.
- **Dec 2:** at least three timed full rehearsals, Q&A drill.

## 7. Rules that don't bend

- The deck and video are made by the team, by hand. AI-generated decks or videos mean disqualification (guideline 4.5).
- Report real numbers only, even if small. No invented interview results, partners or pilots (guideline 7.4).
- Never say "legally reviewed". A law student's or teammate's check is a source check, not legal review.
- Interviews use made-up situations. Never ask anyone about their own harassment experience. No names or identifying details in the repo; only an anonymised summary.
- Passage text is copied exactly from the official source and starts as `draft` (`content/release/modules/README.md`).
