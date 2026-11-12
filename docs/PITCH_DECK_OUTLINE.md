# LawLo pitch deck — outline v2

Draft for the team, Nov 12, 2026. Facts come from this repo (`CURRENT_STATE.md`, `PROJECT_BRIEF.md`, `ARCHITECTURE.md`, `design/README.md`). Nothing is claimed beyond what those files record.

**Target:** finals deck, due Dec 1, 2026 (11:59 PM). Live pitch Dec 3 = 5 min pitch + 5 min judges' Q&A.
**Rule:** the guidelines prohibit AI-generated pitch decks and video presentations (disqualification). The team builds the final deck and records the video by hand. This file is source copy and planning only.
`[TEAM TO FILL]` = no evidence in the repo yet. Do not invent it.

---

## 1. Strategy

**One-sentence pitch:** LawLo teaches Filipino students to *use* their rights, not just recite them: practice on real situations, and sourced answers by voice, where AI explains but never decides.

**Three things judges should remember**
1. The gap is *applying* a right, not knowing it exists (85% knew a right, 35% reported being involved).
2. AI is fenced in: it routes questions and rewords reviewed text. Prepared keys score, exact statute text is the source.
3. It's built and demonstrable now, and honest about what is still unchecked.

**Story thread:** one question runs through the whole deck: **"Does a student fare apply on Saturday?"** It opens the pitch, is the live demo, and shows the guardrails. It is a real, relatable commuting situation, and RA 11314 is already a sourced module in the app.

**Differentiator in one line:** a generic chatbot guesses; LawLo answers only from reviewed sources and says "not enough to say" when it can't.

**Criteria map (final judging)**

| Criterion | Pts | Slides | Time |
|---|---|---|---|
| Problem and Impact | 20 | 2, 7 | 0:55 |
| AI Innovation and MVP | 25 | 3, 4, 5, 6 | 3:05 |
| Market Validation | 20 | 8 | 0:25 |
| Business Model | 20 | 9 | 0:25 |
| Pitch Delivery | 15 | whole | hook, story thread, rehearsed demo with backup |

Market and Business carry 40 points but get 50 seconds, so the content has to be dense and real. These are the two gaps to close (see Section 5).

## 2. Timing plan (300 s, 10 main slides, 10 s spare)

| # | Slide | Time | Running |
|---|---|---|---|
| 1 | Title + hook | 0:20 | 0:20 |
| 2 | Problem and who it's for | 0:35 | 0:55 |
| 3 | Solution | 0:20 | 1:15 |
| 4 | **Live demo** | 1:30 | 2:45 |
| 5 | AI integration and guardrails | 0:35 | 3:20 |
| 6 | Trust and MVP status | 0:20 | 3:40 |
| 7 | Impact | 0:20 | 4:00 |
| 8 | Market validation | 0:25 | 4:25 |
| 9 | Business model | 0:25 | 4:50 |
| 10 | Roadmap, ask, close | 0:20 | 5:10 → trim 10 s from any slide |

---

## 3. Main deck

Format per slide: **headline** (a full-sentence claim), on-slide content (keep minimal), visual, spoken line.

### 1. Title + hook
- **On slide:** LawLo (said "Lolo") · *Know your rights. Learn by doing.* · Team · AIdeathon, Dec 3, 2026.
- **Visual:** Lolo mascot large; the question "Does a student fare apply on Saturday?" set in big type.
- **Say:** "Quick show of hands: who rides a jeep or bus with a student ID? Does your discount work on a Saturday? Most of us aren't sure. That doubt is the problem we built LawLo for."

### 2. Problem and who it's for
- **Headline:** Students know a right exists. They can't use it when it matters.
- **On slide:** big numbers **85%** knew their right to express views · **35%** reported being invited and actively involved. Source line: UNICEF Philippines U-Report, 2025, 4,000+ respondents aged 13–30.
- **Users strip:** high school and college students (primary) · teachers, families, youth facilitators (supporting).
- **Footnote (keep):** voluntary poll, youth-participation context, not a national legal-literacy rate. The application gap is our hypothesis to validate with students.
- **Say:** "Knowing a right exists is not the same as spotting the facts that matter, applying the rule, and knowing where to get reliable help. That's the gap, and it's widest in everyday moments: a fare, a checkpoint, a question from a police officer."

### 3. Solution
- **Headline:** LawLo gives students two ways in: practise it, or ask it.
- **On slide:** two cards. **Learn:** readings, real situations, instant feedback. **Ask:** speak or type, get a sourced answer.
- **Chips:** free · no accounts · English / Filipino / Taglish · 3 text sizes.
- **Disclaimer chip:** legal information, not legal advice. Lolo is an AI guide, not a lawyer.
- **Say:** "LawLo is a free app, no sign-up. Learn builds the skill. Ask helps in the moment. Both run on the same reviewed sources."

### 4. Live demo (90 s)
- **Headline:** Watch one question go from voice to sourced answer.
- **Script (phone mirrored):**
  1. Tap mic. Say: "Pwede ba ang student discount kapag Saturday?" Show the **editable transcript** before sending (0:20).
  2. One clarifying question: public bus or contracted shuttle? Tap an answer (0:15).
  3. Answer board: verdict stamp **OO**, then tap **Legal basis** to show the exact statute text, check date and review label (0:25).
  4. Switch to **Learn**: answer a practice question wrong, show instant score from the key, then the AI explanation labelled "Explained by AI from our reviewed answer key" (0:30).
- **Fallback (must have):** a pre-recorded screen capture of the same flow, ready to play. Groq's free tier returns a 429 wait screen when rate-limited, and Wi-Fi at venues fails. A screen recording of your own app is allowed.
- **Say:** narrate what the guardrails do, not what the screen shows: "Notice it asks me before assuming. Notice the law text is quoted, not paraphrased."

### 5. AI integration and guardrails
- **Headline:** The AI has two narrow jobs. Code and people do the rest.
- **Visual:** left-to-right flow: Student question → **AI routes** (picks the prepared rule, lists stated facts) → **code matches** the reviewed branch → **AI rewords** the team's explanation → five-part answer with exact citations. Mark which boxes are AI (ube) and which are not (ink).
- **On slide:** "AI never decides the outcome, never scores, never writes the source quote."
- **Guardrail chips:** a fact counts only if it quotes the student's words · if the AI fails, the team's text shows ("Not AI") · no match → "not enough to say" · abuse or self-harm signals → a fixed referral, no legal answer.
- **Stack (small):** Next.js + TypeScript on Vercel · Groq open models (route / reword) · Groq Whisper speech-to-text · phone's own voice for read aloud.
- **Say:** "Most legal AI fails by sounding sure when it's wrong. We designed against that: the model can only pick a prepared rule and reword a reviewed explanation. The answer key and the law text come from our content, not from the model."

### 6. Trust and MVP status
- **Headline:** Built, tested, and upfront about what's still being checked.
- **Left (built):** engine, core screens (first run, Ask, Learn, Library, Settings, About) · 79 passing tests · production build passing · 2 sourced modules: student fare (RA 11314), police questioning (1987 Constitution Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630).
- **Right (honest status):** content is AI-drafted, labelled in the app · team source check and Philippine lawyer review pending · privacy: no accounts, no stored chats, voice or transcripts.
- **Update before Dec 1:** `[TEAM TO FILL]` live Groq and phone test results, deployed URL or QR code.
- **Say:** "We label every passage in the app: AI-drafted, source check pending, legal review pending. No fake 'verified' badge. Trust is the product."

### 7. Impact
- **Headline:** We'll measure whether students can apply a right, not just recall it.
- **On slide:** intended outcomes (recognize relevant facts · apply a principle to a new situation · know next steps · know when to seek help) → how we'll measure (pre/post transfer test · completion · action-step comprehension).
- **Badges:** SDG 4 Quality Education · SDG 16 Peace, Justice and Strong Institutions.
- **Label:** "Intended outcomes, not measured results."
- **Say:** "We're not claiming results yet. We're claiming the right thing to measure."

### 8. Market validation
- **Headline:** `[TEAM TO FILL]` — one sentence of evidence (e.g. "N students told us…").
- **Reach:** public figures to verify before use, with sources on slide:
  - DepEd senior high: about 3.6M reported for SY 2025–26 (4.17M was the pre-enrollment projection). [Philstar](https://www.philstar.com/headlines/2025/09/05/2470606/deped-bares-12-million-enrollment-drop-sy-2025-2026), [GMA](https://www.gmanetwork.com/news/topstories/nation/948689/deped-sees-27m-enrollees-for-school-year-2025-2026/story)
  - CHED higher education: 4.79M enrolled as of Dec 31, 2023. [Malaya](https://malaya.com.ph/news/women-enrolled-in-masters-programs-outnumber-men-7-to-3-ched)
  - Check these against DepEd and CHED's own data pages, and don't present them as a revenue market.
- **Needed from the team:** student/teacher interviews or a short survey (n and result) · a school or LGU youth office expression of interest · results from the team's own Taglish speech-to-text clips.
- **Fallback wording if nothing is gathered:** "School and LGU distribution is proposed and subject to partner validation."

### 9. Business model
- **Headline:** `[TEAM TO FILL]` — who funds it, and why it stays free for students.
- **Fixed by the repo:** free to students, no accounts; runs on free services today (Groq free tier, phone voice, Vercel).
- **Decide as a team:** funders (schools, LGUs, NGOs, grants?) · cost per student at scale · what replaces the free-tier limits · what stays free forever.
- **Say:** `[TEAM TO FILL]`. Judges will push on this slide; pick one clear model and one cost number.

### 10. Roadmap, ask and close
- **Headline:** Next: verify every source, then go live with real students.
- **Timeline:** source check of every passage → lawyer review → live Groq with Zero Data Retention → deploy → pilot evaluation → topics: rights at school, online and privacy, home and community.
- **The ask:** `[TEAM TO FILL]` (e.g. a legal reviewer, a school pilot partner, mentorship).
- **Close:** *Know your rights. Learn by doing.* · LawLo · team · contact / QR.
- **Say:** "Does a student fare apply on Saturday? With LawLo, students don't have to guess."

---

## 4. Appendix (backup slides, not presented unless asked)

| # | Slide | Use for |
|---|---|---|
| A1 | Architecture diagram (Next.js, API routes, Groq, content bundle) | "How does it work?" |
| A2 | Five-part answer anatomy: Short answer, Why, Legal basis, What you can do, Learn more | "What do you actually show?" |
| A3 | Source and review labels (team check date vs lawyer review, separate) | "Is it legally verified?" |
| A4 | Privacy and safety flow (no accounts, voice disclosure, safety referral) | "What about minors' data?" |
| A5 | UNICEF poll caveats | "Is 85/35 a literacy rate?" |
| A6 | Accessibility: 17px text, 3 sizes, 44px targets, AA contrast, reduced motion | "Who can use it?" |

## 5. Gaps to close before Dec 1 (in priority order)

1. **Source-check the demo passages** (RA 11314 at minimum) so the live answer isn't resting on unchecked text. Then update the in-app label honestly.
2. **Run Ask and the mic live** on a real phone with a Groq key; capture the backup screen recording.
3. **Market evidence:** even 10 short student interviews or a survey beats nothing; one teacher or school quote helps.
4. **Business model:** one chosen model, one cost number.
5. **Mascot art:** done: 9 cut-outs in `design/pitch/lolo/` (PNG + WebP, soft alpha, upscaled 4x with Real-ESRGAN; open palm and cheering are waist-up busts because the sheet hides their legs). Still open: confirm the team owns or licenses the art, and that the organizers' AI-assistance permission covers the AI upscale. Thumbs-up, phone and ticket poses need the original artist. Suggested use: joy (title, close), open-palm bust (solution), startled (problem), point / point-small (guardrails), cheer bust or laugh (impact), thinking (market, Q&A).
6. **Native-speaker review** of Filipino and Taglish strings before showing them on stage.
7. **The ask:** one concrete request (legal reviewer, school pilot partner or mentorship) for slide 10.
8. **Pre-recorded backup** of the demo flow, ready offline.

Working drafts: a Canva first draft (generated from this outline, for the team to edit) and a private mockup deck (Slides artifact). Neither is the submission; the team builds and edits the final deck.

## 6. Q&A prep (5 min; know these cold)

| Likely question | Answer, from the repo |
|---|---|
| Is this legal advice? | No. It gives legal information, labelled in-app. Complex or serious disputes get a checked human-assistance referral. |
| What if the AI hallucinates? | The model can't write the law or the answer: it routes to a prepared rule and rewords reviewed text. If it fails, the team's text shows. If nothing matches, it says so. |
| Why not just use ChatGPT? | A chatbot answers anything and cites loosely. LawLo answers only from reviewed sources, shows the exact statute text, scores with prepared keys, and refuses when unsure. |
| Who checks the law? | Pending: team source check, then a Philippine lawyer. We say so in the app. `[TEAM TO FILL]` who and when. |
| How do you handle student privacy? | No accounts. No stored chats, recordings or transcripts. Speech processing is disclosed before first use. |
| Why Groq, not Gemini? | Gemini's API terms bar apps likely used by under-18s. Our learners include high schoolers. |
| What happens at the free-tier limit? | The app shows a wait countdown and "Practise while you wait". Lessons and scoring work without AI. |
| How is Filipino/Taglish quality? | Drafted by AI; a native speaker review is pending. |
| How do you earn or sustain? | Slide 9. `[TEAM TO FILL]` |
| What would you do with more time? | Slide 10: verified sources, more topics, pilot with schools. |

## 7. Claims to keep out of the deck

- A "working app with real legal content" (content is AI-drafted and unchecked).
- Measured impact, partnerships, qualification, or completed legal review.
- Any "verified" badge implying lawyer review.
- UNICEF figures as a national legal-literacy rate.
- Hotline numbers (911, 1383, 163, 1553) as confirmed; they're "pending verification".
- Enrollment figures presented as a revenue market.

## 8. Visual direction (detail comes with the brand sheet)

Banig Pop: ube, dalandan, mangga, gumamela, pandan, dagat on ink `#16112E` and paper `#FFFAF2`; Geom typeface; hard ink offset shadows; banig weave on hero slides; stamp-style verdicts; Lolo mascot (elder with salakot, 8 poses on the team's sheet, always shown with an "AI guide" tag). Tokens in `design/tokens.json`.
