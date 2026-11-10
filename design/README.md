# LoLaw MVP UI/UX mockups

Reference designs for the LoLaw MVP build: every screen and state, design tokens, and the rules the build must keep. LoLaw (said "Lolo") is a free rights-learning app for Filipino high school and college students. Lolo is an AI guide, not a lawyer.

| File | What it is |
| --- | --- |
| [mockups/index.html](mockups/index.html) | All 52 frames on one board, plus a tap-through prototype. Open it in a browser; it needs no build step. |
| [tokens.json](tokens.json) | Color, type, radius, spacing and size tokens. The same values are the `--lw-*` CSS variables in the mockup. |
| [mockups/assets/](mockups/assets/) | The student (apo) character cut from the team's Figma, with a transparent background. |

**How to use the mockup:** each frame has an ID (for example `A-10`). In Board view, tapping a button inside a frame jumps to the frame it leads to. In Prototype view, one phone shows one screen at a time; open `index.html#p-A-10` to start on a given screen.

## Decisions made in these mockups

- **Mascot (user decision, Nov 10, 2026):** Lolo is an elder AI-guide avatar, always shown with an "AI guide" label. The team's salakot kid is the student (apo). The Lolo avatar is placeholder SVG art for the team's illustrator to redraw.
- **No accounts:** "Have an account? Log in" from the Figma welcome screen is removed.
- **One typeface:** Inter throughout. The Figma Learn frames used a second font.
- **Correct is not blue:** the Figma used blue for both "selected" and "correct". Correct is green with a check and the word "Correct"; wrong is brick red with an X and "Your answer". Color is never the only signal.
- **Fifth topic:** "Getting around" holds the student-fare example used in the pitch video.
- **Settings entry:** a gear on Home. The four tabs stay Home, Learn, Ask, Sources.

## Rules the build must keep

These come from the project brief and the earlier UX/AI specs, and each one has a frame that shows it.

1. **Prepared keys score; AI explains.** Correct/wrong comes from the answer key immediately (L-08). The AI explanation is grounded in the reviewed rationale, labelled "Explained by AI from our reviewed answer key" (L-09), and falls back to the human-written rationale if the AI fails or fails validation (L-10). Retries are pre-reviewed questions, never generated (L-11).
2. **Voice is never sent unreviewed.** Disclosure before first mic use (A-02), live listening (A-03), processing (A-04), editable transcript with Send (A-05). Typing always works (A-06).
3. **Clarify before answering, at most two rounds,** one question per round, tappable answers, "I don't know" always present, and a reason for asking (A-08, A-09).
4. **Five-part answer** in fixed order: Short answer, Why, Legal basis, What you can do, Learn more, with the facts used shown and editable (A-10). Read aloud and simpler wording use the same validated content and keep citations (A-11, A-12).
5. **Honest limits:** insufficient evidence (A-14), out of scope (A-15), safety route for abuse or self-harm signals (A-16), AI down (A-17), rate limit (A-18), offline (A-19). None of them shows a guessed yes/no or a pre-written answer presented as live.
6. **Sources:** every citation chip opens the source drawer with exact locator, excerpt, team check date and a separate legal-review status (A-13). Never show a "verified" badge that implies lawyer review.
7. **Privacy:** no accounts; conversations live in page memory only and are cleared with confirmation (A-20); progress is saved on the device only when the student turns it on, off by default (O-04, L-12, ST-01).
8. **Accessibility:** 18px base text, three text sizes (X-03), 44px minimum targets, visible focus, no autoplay, reduced motion respected, read-aloud fails gracefully (L-16).

## Placeholders that must be replaced before any public use

- **Legal excerpts** in the source drawer are marked "Mockup text, not the official wording". Use the exact official text.
- **Referral and hotline details** in A-15 and A-16 are marked "pending verification". Verify each office and number.
- **Filipino copy** (H-04, L-16) is a draft and needs review by a native speaker.
- **Topic counts** ("5 situations") and lesson titles are placeholders until content is curated.
- **Lolo art** is a placeholder.

## Screen and state inventory

| ID | Screen or state | Notes |
| --- | --- | --- |
| O-01 | Welcome | Default. Replaces the Figma welcome. No "Log in" because LoLaw has no accounts. |
| O-02 | Meet Lolo | Sets expectations before first use: AI, sources, limits. This is the screen that keeps "Lolo" from reading as a lawyer. |
| O-03 | Make it fit you | From the Figma, plus a text-size control. Defaults: High school, Taglish, Read aloud on, simpler off, text Standard. |
| O-04 | Your privacy | Required before first use. "Save progress on this device" is off by default (shared phones). |
| H-01 | Home, first visit | Default after onboarding. From the Figma, with Lolo labelled as AI and a fifth topic for the fare example. |
| H-02 | Home, returning | Only when "Save progress on this device" is on. Shows where you stopped; no streak counters. |
| H-03 | Home, offline | Lessons already opened keep working. Ask needs internet, so its entry point says so instead of failing later. |
| H-04 | Home in Filipino | Language set to Filipino. Draft copy: needs review by a native speaker before use. Taglish keeps English UI labels. |
| L-01 | Topics | From the Figma. Each topic shows its review status. Counts are placeholders. |
| L-02 | Topic: Getting around | Lesson list for one topic. States per item: New, In progress, Done (shown only when progress is saved). |
| L-03 | Lesson card | Short reviewed reading before practice. Source chips open the source drawer. Read aloud and simpler wording available. |
| L-04 | Practice: which facts matter | From the Figma. Multi-select. "Check my answer" stays disabled until at least one fact is picked. |
| L-05 | Practice: single choice | From the Figma (Ben). Scene illustration slot. Source chip visible before answering. |
| L-06 | Correct answer | Prepared feedback only (no AI call needed). Legal basis expanded. Green + check + the word "Correct". |
| L-07 | Prepared check, answer picked | The fare check from the pitch video. Yes / No, key is No. Student has picked Yes. |
| L-08 | Wrong answer, Lolo explaining | Loading. Key result shows at once (prepared). The AI explanation streams in only after validation; skeleton meanwhile. |
| L-09 | Wrong answer, AI explanation | Core AI moment. Explanation is grounded in the reviewed rationale and labelled as AI. Retry is pre-reviewed. |
| L-10 | Wrong answer, AI unavailable | Fallback. AI timed out or failed validation. Shows the reviewed rationale, honestly labelled. Practice never blocks on AI. |
| L-11 | Retry question | Pre-reviewed question on the same rule. Never AI-generated. Scored by its own prepared key. |
| L-12 | Practice summary | No streak, no score shaming. First-try and retry results kept separate. Offers to save progress (default off). |
| L-13 | Content updated | Edge case: a lesson changed since the student’s saved progress. Old result kept as history, not as mastery. |
| L-14 | Said more simply | After "Say it simply" (AI rewording of reviewed text). Keeps citations and conditions. "Show original" always available. |
| L-15 | Reading aloud | Player bar with pause and stop. Current paragraph highlighted. Text stays on screen. Never autoplays. |
| L-16 | No voice for this language | Device has no suitable Filipino voice. Toast, then text-only. Nothing else breaks. |
| A-01 | Ask, empty | Default. Coverage, example questions in Taglish and English, privacy reminder. Mic is the primary input. |
| A-02 | Before you use the mic | First tap on the mic only. Explains the speech service before the browser permission prompt. |
| A-03 | Listening | Recording. Live partial text, language shown, stop and cancel. Auto-stops after silence; never auto-sends. |
| A-04 | Turning voice into text | Processing. Short wait after stop. Cancel returns to an empty composer. |
| A-05 | Check what Lolo heard | Review before send. Editable transcript, record again, send. Required step for every voice question. |
| A-06 | Mic off or not supported | Permission denied, no mic, or unsupported browser. Falls back to typing; existing text is kept. |
| A-07 | Lolo is checking | Loading. Real pipeline steps, not a fake typing effect. Send is locked to prevent duplicates. Cancel keeps the text. |
| A-08 | Clarifying question 1 of 2 | Clarify. One question per round, tappable answers, "I don’t know" always present. Says why it asks. |
| A-09 | Clarifying question 2 of 2 | Last round. Earlier answer shown as a chip the student can change. After this Lolo must answer or say it can’t. |
| A-10 | Five-part answer | Core answer. Facts used shown and editable. Short answer, Why, Legal basis, What you can do, Learn more. Status labels on every answer. |
| A-11 | Answer, reading aloud | Spoken answer uses the same validated text, including conditions and citations. Section being read is highlighted. |
| A-12 | Answer, said more simply | Same outcome and citations, simpler wording. If simplifying fails, the original stays and a small notice shows. |
| A-13 | Source drawer | Opens from any source chip, anywhere. Exact locator, excerpt, dates, separate team-check and legal-review status. Closing returns focus to the chip. |
| A-14 | Not enough to answer | Insufficient evidence. After "I don’t know" or two rounds. Names the missing fact, gives safe next steps, no guessed yes/no. |
| A-15 | Outside what Lolo covers | Out of scope. No general-law answer. Lists covered topics and a human referral. Referral list needs verification before launch. |
| A-16 | Serious or unsafe situation | Safety route. Triggered by abuse, violence or self-harm signals. Calm, no questions for identifying details, no confrontation advice. |
| A-17 | AI service down | Error. Plain message, question kept, explicit retry. Never shows a pre-written answer as if it were live. Learning still works. |
| A-18 | Too many questions | Rate or budget limit. Says when to retry if known. Offers learning meanwhile. |
| A-19 | Ask while offline | Composer disabled, not queued (nothing is stored to send later). |
| A-20 | Start a new question? | Confirms clearing the conversation (also shown when leaving Ask mid-conversation). Reminds that chats aren’t saved. |
| S-01 | Sources list | Grouped by law. Each shows team check date and legal-review status separately. |
| S-02 | No matching source | Empty search. Says what LoLaw does cover rather than a blank list. |
| ST-01 | Settings | Reached from the gear on Home. Language, level, text size, voice, simpler wording, save progress, clear, reset. |
| ST-02 | Clear progress? | Confirmation inside the page. Clears learning records only; preferences stay. |
| ST-03 | About LoLaw | Plain statement of what LoLaw is and isn’t, AI disclosure, data handling, review status. No claims of legal review. |
| X-01 | Loading content | Skeleton for lesson and topic loads. Same shapes as the final layout so nothing jumps. |
| X-02 | Page not found | Old link or removed lesson. Friendly, gives two ways forward. |
| X-03 | Largest text size | Answer at the "Largest" setting. Everything reflows to one column; no sideways scrolling; targets grow with text. |

## Out of scope for the MVP mockups

Dark mode for the app, tablet and desktop layouts (the app is a single centered column up to 480px wide), teacher or facilitator views, and any account or sync features.
