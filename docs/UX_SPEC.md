# Hakbang UX specification

Version 1.0 · 2026-11-09 · Working product name · Implementation specification

Primary users are senior citizens and family members helping them. The P0 experience contains one senior-citizen learning path and one medicine-discount lesson exploring personal use and representative purchasing. Exact rules, exceptions, documents and referral instructions require source verification and legal review; this specification establishes no entitlement. Workers and students are future coverage.

## Navigation and screens

Use a mobile-first, single-column layout. Keep Learn and Ask directly reachable; neither requires an account or completing the other. Use descriptive text labels alongside icons. Show the current content/review status and supported topic before a user relies on an answer.

| Route | Required content and actions |
| --- | --- |
| `/` | Explain the supported audience and topic; two primary actions: “Learn my rights” and “Ask about my situation”; prototype and review-state labels. |
| `/learn` | One available path and lesson; purpose, approximate duration, completion/review state; expansion topics clearly unavailable. |
| `/learn/[lessonId]` | Short authored lesson, two basic checks, prepared application scenario, explanation, retry, reviewed alternate scenario and completion. Source access remains available throughout. |
| `/ask` | Coverage notice, privacy/provider disclosure, language control, question field, optional related-lesson context, clarification and structured answer cards. |
| `/sources` | Covered source list with authority, exact locator, version/date where known, last checked date and separate source-check/legal-review states. |
| `/settings` | English/Filipino preference, optional local progress, read-aloud controls, clear progress and reset preferences. |

On wide screens constrain reading width to 65 characters. Source details preserve task context; closing restores focus and scroll position. Browser Back restores the preceding view without saving a conversation.

## Learning journey

The lesson states its practical purpose before presenting short sections. Core text and interface copy are authored in English and Filipino; choose language before or during a lesson without changing its assessment key. Taglish is supported in assistant conversation. Missing reviewed translations use a visible language-availability notice rather than silent generation.

The two basic checks and application scenario use prepared choices. Answers and explanations come from versioned content, never model judgment. Incorrect answers receive neutral feedback and a link to the relevant lesson section. “Explain more simply” paraphrases approved feedback; failure retains the authored explanation. Offer a reviewed alternate scenario for retry. Completion means attempting all three checks and viewing feedback; mastery means all three correct on the latest attempt. Retry gains never replace research pre/post measures. Retain first-attempt outcomes only with local-save opt-in. No streak pressure, leaderboard or compulsory demographic assignment.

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

Ask only material missing facts, in at most two clarification rounds, with one or two short questions per round. The user may choose “I don’t know.” If facts or sources remain insufficient, show a limitation and a verified assistance route where available. Do not force clarification when the supplied facts already suffice. “Start a new question” clears page-memory messages before opening a blank exchange.

Every substantive supported answer uses these labels in order:

1. **Short answer:** Yes, No or It depends, qualified to the supported facts.
2. **Why:** two or three simple sentences distinguishing supplied facts from assumptions.
3. **Legal basis:** tappable source and exact locator.
4. **What you can do:** sourced, practical options without guaranteed outcomes.
5. **Learn more:** the related available lesson, or an explicit notice that none exists.

Unsupported questions receive a clear limitation rather than a fabricated Yes/No. Show “Explain more simply” and optional read-aloud after a validated answer. Simplification must retain qualifications and citations; failure leaves the original intact.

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

Separate “source checked by team” from “reviewed by a qualified Philippine lawyer.” Until the latter actually occurs, display “Prototype — legal review pending”; do not use verified badges that imply legal approval. Draft/restricted content must remain visibly marked. A visible legal-information notice cannot substitute for source support.

## Accessibility and device capabilities

Use an 18px baseline, generous line height, targets of at least 44×44 CSS pixels, clear headings and visible keyboard focus. Meet WCAG AA contrast, support keyboard operation and screen-reader labels, announce feedback/status changes once, and never communicate correctness by color alone. Support 200% text enlargement and 400% zoom/reflow at 320 CSS pixels without horizontal page scrolling. Respect reduced motion; avoid timed exercises and autoplay.

Read-aloud is P0 progressive enhancement: start only on request, provide pause/stop, disclose device/browser speech behavior and show text throughout. If a suitable voice or speech API is unavailable, explain this and retain all text actions. Do not promise language availability.

Voice input is P1 behind a feature flag. Explain microphone permission and possible browser/service processing before activation. Show recording state, stop/cancel controls and an editable transcript. Never send automatically. Permission denial, unsupported devices and recognition failure return to typing without losing existing text. Store no recordings.

Local progress is off by default. Opt-in explains that lesson IDs, content versions and assessment/completion outcomes stay on this device; shared-device users can decline. “Clear progress” requires a concise confirmation and clears only learning records. “Reset preferences” restores language/storage settings separately. Active chat is cleared through its own reset action.

## Manual acceptance

| ID | Acceptance |
| --- | --- |
| UX01 | From home, reach either learning or direct Ask without an account. |
| UX02 | Two basic checks plus one scenario use prepared keys; attempted answers plus viewed feedback grant completion, while mastery requires all three latest answers correct. |
| UX03 | Reviewed retry scenarios work without AI grading; retry gains stay separate from research measures, and content-version changes preserve only historical completion. |
| UX04 | Switch English/Filipino; approved meaning, navigation and answer keys remain consistent. |
| UX05 | Assistant asks at most two clarification rounds and limits answers when facts remain missing. |
| UX06 | Supported answer shows all five sections; exact source drawer opens and restores focus. |
| UX07 | Unsupported/stale/invalid-source cases show limitations with no invented legal conclusion. |
| UX08 | Provider failure retains authored learning and offers explicit retry without a fake live answer. |
| UX09 | Keyboard, screen reader, contrast, zoom/reflow and reduced-motion checks pass. |
| UX10 | Read-aloud/simplify fail gracefully; flagged voice input allows correction and never auto-sends. |
| UX11 | Storage opt-in, clearing and reset work; chat disappears on refresh and is absent from storage/URLs. |
| UX12 | Prototype/legal-review labels match actual status; unavailable expansion paths are clearly marked. |
