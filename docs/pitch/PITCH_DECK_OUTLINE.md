# LawLo pitch deck — outline v3 (campus kit)

Draft for the team, Nov 30, 2026; updated Dec 1 for the #9 decision, the source-check result and Groq's own prices (see `docs/finals/`). Replaces v2 (Nov 12). Follows the proposed direction in `docs/FINALS_PLAN.md`: civic literacy stays free, schools pay for a campus kit. Facts come from this repo and the sources linked here. Nothing is claimed beyond them.

**Target:** finals deck, due Dec 1, 2026 (11:59 PM). Live pitch Dec 3 = 5 min pitch + 5 min judges' Q&A.
**Rule:** the guidelines prohibit AI-generated pitch decks and video presentations (disqualification). The team builds the final deck and records the video by hand. This file is source copy and planning only.
`[TEAM TO FILL]` = no evidence in the repo yet. Do not invent it. Fill it with what was actually gathered, even if small.

---

## 1. Strategy

**One-sentence pitch:** LawLo helps Filipino students *use* the rules that protect them, free for civic rights and paid by schools for campus rules, with AI that explains reviewed content but never decides.

**Three things judges should remember**
1. Two sides of one gap: students can't apply a rule they've heard of, and schools can't show that posting a rule made anyone understand it.
2. AI is fenced in: it routes questions and rewords reviewed text. Prepared keys score; exact law text is the source.
3. Someone pays: schools buy a campus kit, starting with the Safe Spaces Act, and students keep the civic app free.

**Story thread:** two questions, one per tier.
- Free: **"Does a student fare apply on Saturday?"** (RA 11314; the live Ask demo).
- Campus kit: **"Who handles a harassment complaint at my school?"** (RA 11313; the Learn demo and the business case).

**Differentiator in one line:** a generic chatbot or handbook bot answers anything; LawLo answers only from prepared rules with the exact law text, asks before it answers, and checks understanding with scored practice.

**Criteria map (final judging)**

| Criterion | Pts | Slides | Time |
|---|---|---|---|
| Problem and Impact | 20 | 2, 7 | 0:50 |
| AI Innovation and MVP | 25 | 3, 4, 5, 6 | 2:50 |
| Market Validation | 20 | 8 | 0:30 |
| Business Model | 20 | 9 | 0:30 |
| Pitch Delivery | 15 | whole | hook, two-tier story, rehearsed demo with backup |

## 2. Timing plan (300 s, 10 main slides)

| # | Slide | Time | Running |
|---|---|---|---|
| 1 | Title + hook | 0:15 | 0:15 |
| 2 | Problem: students and schools | 0:35 | 0:50 |
| 3 | Solution: free app + campus kit | 0:20 | 1:10 |
| 4 | **Live demo** | 1:30 | 2:40 |
| 5 | AI integration and guardrails | 0:30 | 3:10 |
| 6 | Trust, MVP status, test numbers | 0:15 | 3:25 |
| 7 | Impact | 0:15 | 3:40 |
| 8 | Market validation | 0:30 | 4:10 |
| 9 | Business model | 0:30 | 4:40 |
| 10 | Roadmap, ask, close | 0:15 | 4:55 |

5 s spare. If a run goes over, cut slide 7 to one line.

---

## 3. Main deck

Format per slide: **headline** (a full-sentence claim), on-slide content (keep minimal), visual, spoken line.

### 1. Title + hook
- **On slide:** LawLo (said "Lolo") · *Know your rights. Learn by doing.* · Team Cloud9 · AIdeathon, Dec 3, 2026.
- **Visual:** Lolo joy pose; two questions in big type: "Student fare on Saturday?" and "Who handles a harassment complaint at school?"
- **Say:** "Does your student discount work on a Saturday? And if someone harassed you at school, do you know who you'd go to? Most of us aren't sure of either. That's the problem."

### 2. Problem: students and schools
- **Headline:** Students know rules exist. They can't use them, and schools can't show they were understood.
- **Left, students:** **85%** knew their right to express views · **35%** reported being invited and actively involved. Source: UNICEF Philippines U-Report, 2025, 4,000+ respondents aged 13–30. Footnote: voluntary youth-participation poll, not a national legal-literacy rate.
- **Right, schools:** the Safe Spaces Act (RA 11313) Sec. 22 makes school heads post the Act, run prevention measures, create a CODI and share a code of conduct; Sec. 23 sets fines for not doing it. Posting a copy doesn't show anyone understood it.
- **Evidence strip:** `[TEAM TO FILL]` one real quote from a student and one from staff (from #12, #13).
- **Say:** "Knowing a rule exists isn't the same as knowing what to do. Students feel it at the jeep stop and in the hallway. Schools feel it too: the law says they must share these rules, but a poster on a wall doesn't tell them anyone understood."

### 3. Solution: free app + campus kit
- **Headline:** One app, two tiers: free civic literacy for every student, a campus kit for schools.
- **On slide:** two cards.
  - **Free:** Ask (speak or type, sourced answer) and Learn (situations, instant scoring) on everyday rights: student fare, talking with the police.
  - **Campus kit:** the rules that cover your students, starting with the Safe Spaces Act at school: who receives complaints, what the CODI must do, practice with scored situations. School handbook rules come next.
- **Chips:** no accounts · English / Filipino / Taglish · voice in, read aloud · 3 text sizes.
- **Disclaimer chip:** legal information, not legal advice. Lolo is an AI guide, not a lawyer.
- **Say:** "Students use LawLo free. Schools pay for a kit with their own rules in it. Both run on the same engine and the same reviewed-source rules."

### 4. Live demo (90 s)
- **Headline:** From a voice question to a sourced answer, then to practice a school can use.
- **Script (phone mirrored):**
  1. **Ask, free tier (40 s).** Tap mic. Say: "Pwede ba ang student discount kapag Saturday?" Show the editable transcript. One clarifying question (public bus or contracted shuttle?). Answer board: verdict, then tap **Legal basis** to show the exact text and its review label.
  2. **Learn, campus kit (40 s).** Open **Rights at school** → "What your school must do about harassment". Practice "Where can Ana go?": answer wrong on purpose, show the score from the key, the explanation reworded by AI from the team's text, then the retry.
  3. **Practice done (10 s).** "This is what a school buys."
- **Fallback (must have):** a screen recording of the same flow, ready offline. Groq's free tier can return the wait screen, and venue Wi-Fi fails. A recording of your own app is allowed.
- **Harassment in Ask (#9, decided Dec 1):** words-only harassment by schoolmates or staff with a school-process question now goes to the Safe Spaces rule; touching, threats, stalking, photo blackmail, fear or self-harm still go to the safety referral. If time allows, show one words-only question; the word-for-word demo is in `docs/finals/DEMO_SCRIPT_AND_QA.md`. Only demo it after the routing test (#11) shows it works.
- **Say:** narrate what the guardrails do: "It asks before it assumes. The law text is quoted, not paraphrased. The score comes from our answer key, not the AI."

### 5. AI integration and guardrails
- **Headline:** The AI has two narrow jobs. Code and people do the rest.
- **Visual:** Student question → **AI routes** (picks a prepared rule, lists stated facts) → **code matches** the reviewed branch → **AI rewords** the team's explanation → five-part answer. AI boxes in ube, code and people in ink.
- **On slide:** "The verdict, the law text, the next steps and the score come from reviewed content. The AI picks the rule and rewords the explanation."
- **Guardrail chips:** a fact counts only if it quotes the student's words · if the rewording fails or runs long, the team's text shows · no match → "not enough to say" · abuse, touching, threats, self-harm or danger → a fixed referral, no legal answer; when unsure, safety.
- **Stack (small):** Next.js + TypeScript on Vercel · Groq open models (route, reword) · Groq Whisper speech-to-text · phone's own voice for read aloud.
- **Say:** "Legal AI fails by sounding sure when it's wrong. We designed against that. The model chooses among rules our team wrote and rewords our explanation. It can't change the verdict or the quote."
- **Don't say** it "cannot hallucinate". The reworded "Why" is AI text; code checks its length and cited passages, not its truth, and the team's text is one tap away.

### 6. Trust, MVP status, test numbers
- **Headline:** Built, tested, and upfront about what's still being checked.
- **Built:** engine, screens (first run, Ask, Learn, Library, Settings, About) · 79 passing tests · production build passing · 3 sourced modules: student fare (RA 11314), police questioning (1987 Constitution Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630), harassment complaints at school (RA 11313 Secs. 21, 22, 32).
- **Test numbers:** `[TEAM TO FILL]` from `npm run eval:routing` (#11): "picked the right rule in X of N test questions; said out of scope X of N; sent danger to the safety referral X of N". Plus "Y of Z Taglish clips needed no edit". Only numbers that were run, with the date.
- **Honest status:** content AI-drafted and labelled in the app · all 52 quoted passages match lawphil.net word for word (script, Dec 1) · `[TEAM TO FILL]` team source check by whom and when (#10) · lawyer review planned · no accounts, no stored chats, voice or transcripts.
- **Live:** `[TEAM TO FILL]` deployed URL and QR (#7).
- **Say:** "Every passage carries its review label. No fake 'verified' badge. Trust is the product."

### 7. Impact
- **Headline:** We measure whether students can apply a rule, not just recall it.
- **On slide:** intended outcomes (spot the facts that matter · apply a rule to a new situation · know the next step · know when to get help) → measures (before/after practice · completion · next-step understanding).
- **Early signal:** `[TEAM TO FILL]` from the student sessions (#12): "N students: X answered correctly before, Y after." Label it a small usability test, not proof of learning.
- **Badges:** SDG 4 Quality Education · SDG 16 Peace, Justice and Strong Institutions.

### 8. Market validation
- **Headline:** `[TEAM TO FILL]` one sentence of real evidence, for example "N students and N school staff told us…".
- **On slide:**
  - Students (#12): n, the before/after result, top quote.
  - Staff (#13): n, how they share the rules now, their reaction to the price, any written expression of interest. Report objections too.
  - **Competitors:** handbook chatbots (an [Ateneo prototype](https://archium.ateneo.edu/asmph-pubs/229), UPOU's [LOURA](https://www.upou.edu.ph/news/upou-office-of-the-university-registrar-introduces-loura-ai-powered-registrar-assistant-chatbot/), [Sprout Concierge](https://sprout.ph/product/concierge/) for companies), generic chatbots, seminars and posting. LawLo: prepared rules with exact law text, clarifying questions, scored practice.
  - **Reach (verify before use):** 4.79M higher-education students as of Dec 31, 2023 ([Malaya](https://malaya.com.ph/news/women-enrolled-in-masters-programs-outnumber-men-7-to-3-ched), check CHED's own data). First target: a few private colleges in Batangas `[TEAM TO FILL]`. Reach, not expected revenue.
- **Fallback wording if nothing is gathered:** "School demand is our hypothesis; here is how we're testing it."

### 9. Business model
- **Headline:** Students use it free. Schools pay ₱30 per student a year for the campus kit.
- **On slide:**
  - **Who pays / who uses:** Student Affairs, Guidance or the CODI office pays; students use it.
  - **Price:** ₱30 per student per year, **untested** (`[TEAM TO FILL]` what staff said). Example: a 3,000-student college pays ₱90,000 a year.
  - **Cost to serve that college:** AI about ₱19,000 a year (about ₱6.50 per student, Groq list prices, worst case), hosting about ₱14,000. Content and legal review not yet priced.
  - **Path:** free app → one-semester pilot → yearly license → more private colleges → employer edition (RA 11313 Sec. 17 gives employers matching duties).
  - **Later revenue:** handbook setup fee, completion reports.
  - **Stays free forever:** civic literacy for every student.
- **Cost basis (appendix, not on the slide):** Groq's own model pages, checked Dec 1 (gpt-oss-120b $0.33 in / $0.71 out per million tokens; whisper-large-v3 $0.111 per audio hour, turbo $0.04), about 30 questions per student a year, up to three routing calls per question, ₱58 per dollar. Vercel Pro about $20 a month. Details in `docs/finals/BUSINESS_AND_MARKET.md`.
- **Say:** "Schools already have to share these rules. We sell them a way to know students understood. Students never pay."

### 10. Roadmap, ask, close
- **Headline:** Next: a checked pilot at one school.
- **Timeline:** team source check → lawyer review → one-semester pilot → accounts and completion records for schools → handbook rules → employer edition.
- **The ask:** `[TEAM TO FILL]` one concrete request: a pilot school, a Philippine lawyer to review content, or mentorship on school sales.
- **Close:** *Know your rights. Learn by doing.* · LawLo · Team Cloud9 · QR.
- **Say:** "Student fare on Saturday, a complaint at school: with LawLo, students don't have to guess, and schools don't have to hope."

---

## 4. Appendix (backup slides, not presented unless asked)

| # | Slide | Use for |
|---|---|---|
| A1 | Architecture diagram (Next.js, API routes, Groq, content bundle) | "How does it work?" |
| A2 | Five-part answer anatomy: Short answer, Why, Legal basis, What you can do, Learn more | "What do you actually show?" |
| A3 | Review labels (draft → source checked → legally reviewed) and release modes | "Is it legally verified?" |
| A4 | Privacy and safety flow (no accounts, voice disclosure, safety referral) | "What about minors' data?" |
| A5 | Routing test table (`npm run eval:routing` output) | "How accurate is it?" |
| A6 | Cost basis for the business model | "Where does ₱6.50 per student come from?" |
| A7 | RA 11313 Secs. 21–23 text | "What exactly must a school do?" |
| A8 | UNICEF poll caveats | "Is 85/35 a literacy rate?" |

## 5. Gaps to close before Dec 1 (issues)

1. Go live: key, deploy, phone test, QR (#7, Jai).
2. Source-check the demo passages: RA 11314 and RA 11313 at minimum (#10).
3. Run the routing test once and record the numbers (#11).
4. Student sessions and staff interviews (#12, #13).
5. Decide how Ask handles harassment questions (#9).
6. Build the deck by hand, record the backup demo, three timed runs (#16).
7. Mascot art: confirm the team owns or licenses the Lolo art, and that the AI upscale is disclosed if asked.

## 6. Q&A prep (5 min; know these cold)

| Likely question | Answer |
|---|---|
| Why would a school pay? | The Safe Spaces Act already makes school heads share the Act and a code of conduct, with fines for not doing it. LawLo helps them do that duty well and see that students understood. `[TEAM TO FILL]` what staff told us. We don't claim it makes a school compliant. |
| Handbook chatbots exist. Why you? | They search a document and answer anything. LawLo answers only from rules people prepared, shows the exact law text, asks before answering, and checks understanding with scored practice. |
| You have no accounts. How do you prove completion? | Not built yet, on purpose: the free app stores nothing. For paid pilots, completion records are next on the roadmap; questions and voice stay unlogged. |
| Is this legal advice? | No. Legal information, labelled in-app. Serious situations go to people: a fixed referral, no legal answer. |
| What if the AI is wrong? | The verdict, law text, next steps and score come from reviewed content. The AI picks the rule and rewords the explanation; if the rewording fails or runs long, the team's text shows. If nothing matches, it says so. `[TEAM TO FILL]` routing test numbers. |
| Who checked the law? | `[TEAM TO FILL]` team source check by whom and when. Lawyer review is planned, and the app says so. |
| What about harassment cases? | Words-only harassment by schoolmates or staff gets the school's process (officer-in-charge, CODI, decision within 10 days). Touching, threats, stalking, blackmail, fear or self-harm get no legal answer; it points to people who can help. When unsure, it chooses safety. |
| How do you handle student privacy? | No accounts. No stored chats, recordings or transcripts. Speech processing is disclosed before first use. Data Privacy Act (RA 10173) applies once a school edition stores completion records. |
| Why Groq, not Gemini? | Gemini's API terms bar apps likely used by under-18s. Our learners include high schoolers. |
| What happens at the free-tier limit? | A wait countdown and "Practise while you wait". Lessons and scoring work without AI. Paid schools fund a paid key. |
| How is Filipino/Taglish quality? | Drafted by AI; native speaker review `[TEAM TO FILL]`. |
| Why private colleges first? | Faster buying decisions than public universities. `[TEAM TO FILL]` confirm with staff interviews. |

## 7. Claims to keep out of the deck

- "Makes your school compliant" or any compliance guarantee.
- "Cannot hallucinate" or "100% accurate".
- "Legally reviewed" or a "verified" badge. A teammate's or law student's check is a source check.
- Invented interview results, partners, pilots or letters of intent.
- Measured impact or qualification without evidence.
- UNICEF figures as a national legal-literacy rate.
- Enrollment figures as expected revenue.
- Hotline numbers as confirmed until a teammate has checked them (#10; public sources found for all four, nobody has called them yet).
- Accounts, completion reports, admin view or handbook import as built.

## 8. Visual direction

Banig Pop: ube, dalandan, mangga, gumamela, pandan, dagat on ink `#16112E` and paper `#FFFAF2`; Geom typeface; hard ink offset shadows; banig weave on hero slides; stamp-style verdicts; Lolo mascot always shown with an "AI guide" tag. Tokens in `design/tokens.json`; slide details in `docs/pitch/PITCH_BRAND_SHEET.md`. Suggested poses: joy (title, close), startled (problem), open-palm bust (solution), point (guardrails), cheer bust (impact), thinking (market, Q&A).
