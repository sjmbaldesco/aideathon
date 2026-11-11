# LawLo MVP UI/UX mockups

Reference designs for the LawLo MVP build: every screen and state, design tokens, and the rules the build must keep. LawLo (said "Lolo") is a free rights-learning app for Filipino high school and college students. Lolo is an AI guide, not a lawyer.

| File | What it is |
| --- | --- |
| [mockups/index.html](mockups/index.html) | All 55 frames on one board, a Foundations section, and a tap-through prototype. Open it in a browser; it needs no build step. |
| [tokens.json](tokens.json) | Color, mode, type, radius, spacing, size and effect tokens. The same values are the `--b-*` CSS variables in the mockup. |
| [fonts/](fonts/) | Geom variable font (SIL Open Font License 1.1, license in `OFL.txt`). |
| [mockups/assets/](mockups/assets/) | Lolo poses (`lolo-thinking.webp`, `lolo-worried.webp`) cut from the team's art with a transparent background. The older apo (student) cut-outs are kept but not used in this version. |

**How to use the mockup:** each frame has an ID (for example `A-10`). In Board view, tapping a button inside a frame jumps to the frame it leads to. In Prototype view, one phone shows one screen at a time; open `index.html#p-A-10` to start on a given screen.

## Visual direction: Banig Pop (approved Nov 10, 2026)

Native Filipino and modern, high contrast, and deliberately unlike a chat app.

- **Palette from Filipino things:** ube (Ask), dalandan (Learn), mangga (main action), gumamela (wrong, recording), pandan (correct), dagat (sources), on gabi ink and sampaguita paper. Each app mode has its own accent, so the student always knows which mode they are in.
- **Woven patterns:** banig weave on hero cards, an inabel diamond band on the welcome screen, and capiz rings around the mic. Patterns sit behind color only, never behind body text on paper.
- **Stamps, not chat bubbles:** answers lead with a verdict stamp (OO / HINDI / DEPENDE), practice feedback with TAMA. Buttons and stamps use a hard ink offset shadow instead of soft blur.
- **One screen at a time:** no chat log and no long scrolling pages. Every frame fits 390x844 without scrolling; detail opens in sheets.

## Decisions made in these mockups

- **Name (user decision, Nov 10, 2026):** LawLo, still said "Lolo".
- **Mascot (user decision, Nov 10, 2026):** the team's elder Lolo art (salakot, white hair, mustache), always shown with an "AI guide" tag. Only the thinking and worried poses exist; the team should add at least a waving pose (welcome) and a happy pose (correct answers), which currently reuse "thinking".
- **Navigation (user decision):** one ink pill at the bottom. Library on the left, an ASK | LEARN toggle in the middle that switches the whole app's mode, Settings on the right. There is no Home screen; the app opens in Ask (A-01). Focused flows (onboarding, voice capture, clarifying, practice) hide the nav.
- **Ask is one question at a time:** voice first, typing always available, then up to two clarifying questions, then an answer board.
- **Answer board (A-10):** verdict stamp and short answer on top, then four tiles (Why, Legal basis, What you can do, Learn more). Each tile opens a sheet. This replaces the long five-part scroll and keeps the fixed order of the five parts.
- **Library replaces Sources:** laws and lessons in one place (LB-01 to LB-04).
- **One typeface:** Geom throughout; Georgia only for exact legal text, so quoted law looks different from Lolo's words.
- **No accounts:** no log in anywhere.
- **Correct is not the accent color:** correct is pandan green with a check and the word "Correct"; wrong is gumamela with an X and "Your answer". Color is never the only signal.

## Rules the build must keep

These come from the project brief and the earlier UX and AI specs, and each one has a frame that shows it.

1. **Prepared keys score; AI explains.** Correct or wrong comes from the answer key at once (L-09, L-10, L-11). The AI explanation is grounded in the reviewed rationale and labelled "Explained by AI from our reviewed answer key" (L-12). If the AI fails or fails validation, the team-written explanation shows, labelled "Not AI" (L-13). Retries are pre-reviewed questions, never generated (L-14).
2. **Voice is never sent unreviewed.** Disclosure before first mic use (A-02), listening (A-03), processing (A-04), editable transcript with Send (A-05). Typing always works (A-06).
3. **Clarify before answering, at most two rounds,** one question per round, tappable answers, "I don't know" always present, and a reason for asking (A-08, A-09).
4. **Five-part answer** in fixed order: short answer, Why, Legal basis, What you can do, Learn more, with the facts used shown and editable (A-10 to A-13). Read aloud and simpler wording use the same validated content and keep citations (A-14, A-15).
5. **Honest limits:** not enough to say (A-16), out of scope (A-17), safety route for abuse or self-harm signals (A-18), AI down (A-19), rate limit (A-20), offline (A-21). None shows a guessed yes or no, or a pre-written answer presented as live.
6. **Sources:** every citation chip opens the exact text with locator, excerpt, team check date and a separate lawyer-review status (A-13, LB-03). Never show a "verified" badge that implies lawyer review.
7. **Privacy:** no accounts; conversations live in page memory only and are cleared with confirmation (A-22); progress is saved on the phone only when the student turns it on, off by default (O-04, L-15, ST-01).
8. **Accessibility:** 17px body text, three text sizes (X-03), 44px minimum targets, visible focus, no autoplay, reduced motion respected, read aloud fails gracefully (L-17). White text on ube (6.3:1) and pandan-deep, and ink text on dalandan (7:1) and mangga, pass WCAG AA; white text never sits on plain pandan or dalandan.

## Placeholders that must be replaced before any public use

- **Legal excerpts** are marked "Mockup text, not the official wording". Use the exact official text.
- **Referral and hotline details** in A-17 and A-18 are marked "pending verification". Verify each office and number.
- **Filipino copy** (A-23, L-17) and Taglish greetings are drafts and need review by a native speaker.
- **Topic and lesson counts** and lesson titles are placeholders until content is curated.
- **Scene illustrations** in practice (L-08) are empty slots.

## Screen and state inventory

| ID | Screen or state | Notes |
| --- | --- | --- |
| O-01 | Welcome | **Default** on first open. Full-bleed ube banig; Lolo greets in Taglish with his AI tag. No log in. |
| O-02 | Meet Lolo | Sets expectations once: plain words, exact law, AI not a lawyer. Review status said up front. |
| O-03 | Make it fit you | From the team Figma, plus text size. Defaults: High school, Taglish, Standard, Read aloud on, simpler off. |
| O-04 | Your privacy | Required once. “Save progress on this phone” is **off by default** for shared phones. |
| A-01 | Ask home | **Default** screen of the app. Big capiz-ring mic; color-blocked situations as shortcuts. |
| A-02 | Before you speak | First mic tap only. Explains the speech service before the browser asks for the mic. |
| A-03 | Listening | **Recording.** Live words, language shown, stop and cancel. Stops after silence; never sends by itself. |
| A-04 | Turning voice into text | **Processing.** Short wait after stop. Lolo’s thinking pose, not a generic spinner. |
| A-05 | Check what Lolo heard | **Review before send**, every time. Editable text, record again, send. |
| A-06 | Typing (mic off) | Mic denied, missing or unsupported, or the student chose to type. Text is kept. |
| A-07 | Lolo is checking | **Loading.** Real pipeline steps. Send locked against duplicates; cancel keeps the text. |
| A-08 | Question 1 of 2 | **Clarify.** One question, big answers, “I don’t know” always there, and why Lolo asks. |
| A-09 | Question 2 of 2 | Last round. Earlier answer stays visible as a chip you can change. |
| A-10 | Answer board | **Core answer.** Verdict stamp + short answer; Why, Legal basis, What you can do and Learn more open as sheets. Fits one screen. |
| A-11 | Answer: Why | Tile opened as a sheet. Plain explanation with the conditions kept. |
| A-12 | Answer: What you can do | Numbered steps from reviewed actions only. Never asks for an ID upload. |
| A-13 | Legal basis: exact text | Opens from any source chip anywhere. Exact locator, excerpt, dates, and team check kept separate from lawyer review. |
| A-14 | Reading aloud | Same validated text, conditions and citations included. The part being read is outlined. Never autoplays. |
| A-15 | Said more simply | Same outcome and citations, simpler words. If simplifying fails, the original stays with a small notice. |
| A-16 | Not enough to say | **Insufficient evidence.** DEPENDE stamp, names the missing fact, safe next step. No guessed yes or no. |
| A-17 | Outside what Lolo covers | **Out of scope.** No general-law answer; lists covered topics and a person to ask (pending verification). |
| A-18 | Serious or unsafe | **Safety route** for abuse, violence or self-harm signals. Calm, no identifying questions, no confrontation advice. |
| A-19 | AI service down | **Error.** Plain message, question kept, explicit retry. Never a pre-written answer passed off as live. Learn still works. |
| A-20 | Too many questions | **Rate or budget limit.** Says when to retry if known. |
| A-21 | Offline | Asking needs internet; nothing is queued to send later. Points to saved lessons. |
| A-22 | Start a new question? | Confirms clearing the conversation (also when leaving mid-answer). Chats can’t be recovered. |
| A-23 | Ask home in Filipino | Language set to Filipino. **Draft copy**, needs a native speaker’s review. |
| L-01 | Learn home | **Default** Learn screen. Today’s practice is the banig hero; topics are a color-blocked bento. |
| L-02 | Learn home, returning | Only when progress is saved on this phone. “Continue” replaces the hero; topics show progress. |
| L-03 | Topic: Getting around | One read, then practice. Item states: Done, In progress, New (Done only with saved progress). |
| L-04 | Lesson card | Short reviewed reading before practice. Source chips open the exact text. |
| L-05 | Lesson, said simply | AI rewording of reviewed text. Keeps citations and conditions. “Show original” always there. |
| L-06 | Lesson, reading aloud | Player with pause and stop; current line highlighted; text stays on screen. |
| L-07 | Practice: which facts matter | From the team Figma. Multi-select; “Check” stays off until one fact is picked. |
| L-08 | Practice: single choice | From the team Figma (Ben). Compact scene slot; source chip before answering. |
| L-09 | Correct | Prepared feedback, no AI call. Same tile pattern as Ask: why, why not the others, legal basis, what Ben can do. |
| L-10 | Yes or no, answer picked | The fare check from the pitch video. Key is **No**; the student picked Yes. |
| L-11 | Wrong, Lolo explaining | **Loading.** The key shows at once; the AI explanation appears only after it passes checks. |
| L-12 | Wrong, AI explanation | **Core AI moment.** Grounded in the reviewed rationale and labelled. Retry is pre-reviewed. One screen. |
| L-13 | Wrong, AI unavailable | **Fallback.** AI failed or didn’t pass checks: the team-written explanation, labelled “Not AI”. Practice never blocks on AI. |
| L-14 | Try a similar one | Pre-reviewed question on the same rule. Never AI-generated. Scored by its own key. |
| L-15 | Practice done | No streaks or score shaming. First try and retry kept apart. Offers to save progress (off by default). |
| L-16 | Lesson updated | Edge case: content changed after a saved result. The old result is kept as history, not mastery. |
| L-17 | No voice for this language | No Filipino voice on this phone: a short notice, then text only. Nothing else breaks. |
| L-18 | Learn offline | Opened lessons keep working; others say they need internet. |
| LB-01 | Library: laws | **Default** Library tab. Each law shows what it’s used for and its honest review status. |
| LB-02 | Library: lessons | Every lesson by topic, for jumping straight in. Progress shows only if saved. |
| LB-03 | Law detail | Full page for one law: sections Lolo uses, exact text, dates, where it’s used. |
| LB-04 | No matching law | **Empty search.** Says what LawLo covers instead of a blank list. |
| ST-01 | Settings | Language, level, text size, voice, simpler words, save progress, clear, reset, about. |
| ST-02 | Clear progress? | Confirmation inside the page. Clears learning records only; preferences stay. |
| ST-03 | About LawLo | What LawLo is and isn’t, AI disclosure, data handling, honest review status. |
| X-01 | Loading | Skeleton in the final layout’s shapes so nothing jumps. |
| X-02 | Page not found | Old link or removed lesson. Two ways forward. |
| X-03 | Largest text size | Answer board at “Largest”. Everything scales; tile details and the Lolo pose drop so the verdict stays readable. No sideways scrolling. |

## Out of scope for the MVP mockups

Dark mode for the app, two-column tablet and desktop layouts (tablets get the same single column, wider and scaled up, approved by Jai on Nov 11, 2026), teacher or facilitator views, and any account or sync features.
