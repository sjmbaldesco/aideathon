# Hakbang UX specification

Version 1.1 · 2026-11-09 · Working product name · Implementation specification

Planning boundary: the [project brief](PROJECT_BRIEF.md) and general roadmap govern current scope. Topics, lessons and content inventory will be curated later. Earlier fixed activity counts and implementation milestone mappings below are provisional design references to revisit during curation, not current delivery commitments.

Primary learners are Filipino students in Elementary, High School and College. The experience connects interactive learning, prepared practice and guided Ask; topics, lessons and inventory will be curated later. Topics come from compiled modules rather than statute-specific navigation. Students can explore their own rights and help households/communities. Exact rules, exceptions, documents and referral instructions require source verification and legal review; this specification establishes no entitlement.

## Navigation and screens

Use a mobile-first, single-column layout. Lead the home page with interactive learning and make Learn the primary action. Keep Ask directly reachable as supporting help; neither requires an account or completing the other. Use descriptive text labels alongside icons. Show the current content/review status and supported topic before a user relies on an answer.

| Route | Required content and actions |
| --- | --- |
| `/` | Explain the supported audience and topic; primary action “Learn my rights” and supporting action “Ask a question”; prototype and review-state labels. |
| `/learn` | Curated learning material when available; purpose, approximate duration, completion/review state; expansion topics clearly unavailable. |
| `/learn/[lessonId]` | Short authored lesson, two basic checks, prepared application scenario, explanation, retry, reviewed alternate scenario and completion. Source access remains available throughout. |
| `/ask` | Coverage notice, privacy/provider disclosure, language control, question field, optional related-lesson context, clarification and structured answer cards. |
| `/sources` | Covered source list with authority, exact locator, version/date where known, last checked date and separate source-check/legal-review states. |
| `/settings` | English/Filipino and Taglish-assistance preferences, elementary/high-school/college reading preference, optional local progress, Read Aloud controls, clear progress and reset preferences. |

On wide screens constrain reading width to 65 characters. Source details preserve task context; closing restores focus and scroll position. Browser Back restores the preceding view without saving a conversation.

## Required application copy (planned; no app scaffold exists)

| Surface | Copy |
| --- | --- |
| Home | “Know your rights. Learn by doing.” / “Explore your rights through short lessons, interactive practice and real-life situations.” |
| Reading preference | “Choose how you want this explained” / “Elementary”, “High School”, “College”; “This changes the explanation, not the rule or your score.” |
| Help controls | “Explain it more simply” / “Read Aloud” / “Pause” / “Stop” |
| Incorrect answer | “Let’s look at the fact that matters.” / “Try another reviewed situation.” |
| Ask introduction | “I’ll ask about missing facts before explaining what our compiled sources support.” |
| Privacy | “Do not share names, school IDs, exact addresses or private stories. Questions are not saved by Hakbang. The AI provider processes questions as described in the privacy notice.” |
| Limit | “Our compiled sources do not cover this yet. I can’t give a supported answer.” |

These are English authoring strings. Reviewed Filipino equivalents are required before release; Taglish is supported in guided assistance without silently generating curriculum translations. “Read Aloud” retains text and shows a device-voice availability message when needed.

## Learning journey

The lesson states its practical purpose before presenting short sections. Core text and interface copy are authored in English and Filipino; choose language before or during a lesson without changing its assessment key. Taglish is supported in assistant conversation. Missing reviewed translations use a visible language-availability notice rather than silent generation.

Offer elementary, high-school and college explanation preferences without asking age, school, grade or identity. Use reviewed lesson `readingVariants` and question/branch `explanationVariants`; default to `high_school` without implying the learner is in that grade. “Explain it more simply” uses the next simpler level (college → high_school → elementary); at elementary, retain the simplest approved text or a validated paraphrase. Never simplify away conditions or exceptions. Lesson adaptation works without AI; live paraphrase is optional.

The two basic checks and application scenario use prepared choices. Answers and explanations come from versioned content, never model judgment. Incorrect answers receive neutral feedback and a link to the relevant lesson section. “Explain it more simply” paraphrases approved feedback; failure retains the authored explanation. Offer a reviewed alternate scenario for retry. Completion means attempting all three checks and viewing feedback; mastery means all three correct on the latest attempt. Retry gains never replace research pre/post measures. Retain first-attempt outcomes only with local-save opt-in. No streak pressure, leaderboard or compulsory demographic assignment.

| Learning state | User action | Result |
| --- | --- | --- |
| Not started | Start lesson | Read lesson; no progress stored without opt-in. |
| Reading | Continue | Show first basic check. |
| Check/scenario open | Select choice, then submit | Lock submitted attempt and show prepared feedback. |
| Incorrect | Review or retry | Reopen relevant section or a prepared alternative; no invented question. |
| Basic check feedback | Continue | Show second basic check, then application scenario; progression does not require correctness. |
| All three attempted and feedback viewed | Finish | Mark complete; mark mastery only if all three latest answers are correct. Show takeaway, sources and optional related question. |
| Complete | Review | Reopen lesson and reviewed alternatives. |
| Content version changed | Reopen | With local-save opt-in, retain completion labelled as historical, clear current mastery and offer current review. |

## Assistant interaction

Before first send, explain that the question is sent to the configured AI service, advise omitting identifying details, and link to processing information. Questions and replies stay in page memory only: no chat history, local storage, URL parameters or raw-story analytics. Refreshing or leaving the page clears conversation state; warn about this when a user deliberately navigates away with an active exchange.

Ask only material missing facts, in at most two clarification rounds, with one short question per round (1–2 questions total). The user may choose “I don’t know.” If facts or sources remain insufficient, show a limitation and a verified assistance route where available. Do not force clarification when the supplied facts already suffice. “Start a new question” clears page-memory messages before opening a blank exchange.

Every substantive supported answer uses these labels in order:

1. **Short answer:** Yes, No or It depends, qualified to the supported facts.
2. **Why:** two or three simple sentences at the selected reading level distinguishing supplied facts from assumptions.
3. **Legal basis:** tappable source and exact locator.
4. **What you can do:** sourced, practical options: what to say, what to prepare, where to report and when to seek PAO/IBP help, only as covered by reviewed action records; no guaranteed outcomes.
5. **Learn more:** a direct link to the connected lesson and its prepared practice checks; a supported branch must resolve a reviewed lesson.

Unsupported questions receive a clear limitation rather than a fabricated Yes/No. Show “Explain it more simply” and optional read-aloud after a validated answer. Simplification must retain qualifications and citations; failure leaves the original intact.

| Assistant state | Visible behavior | Recovery |
| --- | --- | --- |
| Empty | Coverage, privacy notice and example question | Type a question. |
| Sending | Announced progress; prevent duplicate sends | Cancel and retain editable input. |
| Clarifying | Material questions and round indicator | Answer, choose unknown or reset. |
| Supported answer | Standard answer sections and sources | Open source, simplify or learn. |
| Outside coverage/insufficient facts | Specific limitation; no unsupported legal conclusion | Rephrase or open verified assistance information. |
| Invalid citation/stale content | Explain that a supported answer cannot be shown | Open available source status or try later. |
| Timeout/provider outage | Plain failure message; existing authored lessons still work | Retry explicitly; never substitute a prerecorded answer as live AI. |
| Rate/budget limit | Explain temporary unavailability and when retry is allowed, if known | Continue learning or retry later. |

## Source drawer and trust labels

Opening a citation reveals the authority, title, exact section/subsection locator, relevant excerpt, original link, source version/effective date where known, last checked date, and legal-review status. Identify unknown dates explicitly. Long excerpts scroll without trapping keyboard focus. Closing returns focus to the triggering citation.

Separate “source checked by team” from “reviewed by a qualified Philippine lawyer.” Until the latter actually occurs, display “Team-source-checked — legal review planned/pending” only for actually checked content (draft content stays disabled); do not use verified badges that imply legal approval. Draft/restricted content must remain visibly marked. Display “Legal information, not legal advice” on substantive answers. A visible notice cannot substitute for source support.

## Accessibility and device capabilities

Use an 18px baseline, generous line height, targets of at least 44×44 CSS pixels, clear headings and visible keyboard focus. Meet WCAG AA contrast, support keyboard operation and screen-reader labels, announce feedback/status changes once, and never communicate correctness by color alone. Support 200% text enlargement and 400% zoom/reflow at 320 CSS pixels without horizontal page scrolling. Respect reduced motion; avoid timed exercises and autoplay.

Read-aloud is P0 progressive enhancement: start only on request, provide pause/stop, disclose device/browser speech behavior and show text throughout. If a suitable voice or speech API is unavailable, explain this and retain all text actions. Do not promise language availability.

Voice input is P1 behind a feature flag. Explain microphone permission and possible browser/service processing before activation. Show recording state, stop/cancel controls and an editable transcript. Never send automatically. Permission denial, unsupported devices and recognition failure return to typing without losing existing text. Store no recordings.

Local progress is off by default. Opt-in explains that lesson IDs, content versions and assessment/completion outcomes stay on this device; shared-device users can decline. “Clear progress” requires a concise confirmation and clears only learning records. “Reset preferences” restores language/reading-level/storage settings separately. Active chat is cleared through its own reset action.

## Manual acceptance

| ID | Acceptance |
| --- | --- |
| UX01 | From home, reach either learning or direct Ask without an account. |
| UX02 | Two basic checks plus one scenario use prepared keys; attempted answers plus viewed feedback grant completion, while mastery requires all three latest answers correct. |
| UX03 | Reviewed retry scenarios work without AI grading; retry gains stay separate from research measures, and content-version changes preserve only historical completion. |
| UX04 | Switch English/Filipino, use grounded Taglish assistance, and select all three reading levels; approved meaning, navigation and prepared keys remain consistent. No live rewriting of assessed prompts/choices. |
| UX05 | Assistant asks 1–2 missing-fact questions total across at most two rounds and limits answers when facts remain missing. |
| UX06 | Supported answer shows all five sections; exact source drawer opens and restores focus. |
| UX07 | Unsupported/stale/invalid-source cases show limitations with no invented legal conclusion. |
| UX08 | Provider failure retains authored learning and offers explicit retry without a fake live answer. |
| UX09 | Keyboard, screen reader, contrast, zoom/reflow and reduced-motion checks pass. |
| UX10 | Read-aloud/simplify fail gracefully; flagged voice input allows correction and never auto-sends. |
| UX11 | Storage opt-in, clearing and reset work; chat disappears on refresh and is absent from storage/URLs. |
| UX12 | Prototype/legal-review labels match actual status; unavailable expansion paths are clearly marked. |
