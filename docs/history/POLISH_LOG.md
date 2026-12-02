# Demo polish log (branch `jeushdev/polish-app`)

Running list for Jai. Newest first. Everything here runs on the made-up sample bundle plus the two AI-drafted modules; no legal content was checked or changed.

## November 11, 2026 (evening): motion and sizing

### Changed
- **Motion system** (`globals.css`, "Motion" block). One timing scale (tap 140ms, state 240ms, enter 380ms, exit 180ms) and one ease-out curve. Every screen and every step fades and rises in, first blocks one after another. Steps in Ask, lessons and first run get a fresh key so each step plays its entrance.
- **Verdict stamp** lands like a rubber stamp, then the four answer tiles follow. Lesson feedback: the right answer pops, a wrong one shakes once, the newest progress segment fills.
- **Press feedback.** The mangga button sinks into its shadow; cards, choices, pills and icon buttons give slightly.
- **Sheets** rise in and drop out (scrim fades). Close button, scrim and Escape all play the exit.
- **ASK/LEARN switch** blends the accent from ube to dalandan with the knob. The splash fades out and the first screen plays its entrance as it goes.
- **Mic orb** gives one capiz ripple on arrival and breathes while recording. Lolo steps into hero cards.
- **Reduced motion** no longer switches everything off: movement becomes short fades, feedback stays.
- **Fitting without scrolling.** Short phones (height up to 760px) tighten the orb, hero, topic tiles and nav. The topic grid fills the room above the nav; "Coming soon" topics are compact rows. On long steps the action row (Next, Try again, Send, Ask another) stays pinned above the fold.
- **Tablets** keep the single column, wider and scaled 1.15x to 1.3x on portrait tablets, framed by banig on ink. Landscape tablets stay at 1x so screens still fit.
- **Recording helper.** Open any page with `?rec=1` to show a mangga ring wherever the screen is tapped (for demo videos); `?rec=0` turns it off.

### Checked
- `npm run typecheck`, `npm run lint`, `npm test` (79 passed) and `npm run build` pass.
- Overflow measured on Ask, Learn, Library, Settings and first run at 390x844, 375x667, 360x740, 768x1024, 820x1180 and 1180x820, plus the answer board (mocked reply) and a lesson. Ask, Learn and the answer board fit at every size except Learn on 375x667 (7px).
- Reduced motion and Largest text checked at 390x844.

### Still scrolls
- Lesson reading (the passage is long), Library and Settings lists on small phones, and Largest text. Fitting these would mean smaller text or splitting the reading into pages.

## November 11, 2026 (afternoon)

### Changed
- **Civic familiarity (onboarding requirement).** New "How much do you know about your rights?" control (New to this / A little / Quite a bit) on first-run step 2 and in Settings. Stored on the device with the other prefs. Ask and "Say it simply" send it to the model as a wording hint only. `/api/feedback`, answer keys and conclusions never receive it. Not in the approved mockups; it reuses the Reading level control's style.
- **Ask leave-confirm.** Backing out of typing, voice review or a clarifying question with something in progress opens a "Leave this question?" sheet. The browser also warns before reload/close while a question is in progress.
- **Skeletons.** Topic, lesson and law pages show a detail-shaped skeleton while the route resolves. This also clears the Next.js "blocking route" dev warning on `/library/[sourceId]`.
- **Rewording feedback.** Lesson reading and the answer's "Why" tile pulse while "Say it simply" waits on the model (static under reduced motion).
- **Lesson header.** Step label is one line, count first ("1 of 5 · title…").
- **Library.** Statute names clamp to two lines with the passage count on its own line. Empty search suggests only topics that have lessons.
- **Learn home.** Sample topics now sort after the real modules, so the hero is the student-fare lesson, not the library sample.

### Checked
- `npm run typecheck`, `npm run lint`, `npm test` (79 passed) and `npm run build` pass.
- At 390×844 with `LAWLO_SAMPLE_CONTENT=1 RELEASE_MODE=development`: first run (all 4 steps), Ask home with AI off and with AI mocked on, typing + leave sheet, wait screen (6 s delayed `/api/ask`), AI-down and offline failures, Learn home, topic, lesson reading, wrong-answer feedback, correct feedback, summary, Library (list + empty search), law detail, Settings (also Filipino at Largest text), About, not-found, and `error.tsx` (forced render crash).

### Not checked
- The answer board, clarifying question, safety and out-of-scope screens were not reopened live (they need a full mocked AI reply); the leave sheet on a clarifying question is untested in the browser.
- No live Groq call; the familiarity hint's effect on real model output is unverified.
- The new Filipino strings (familiarity, leave sheet) are AI-drafted and need a native speaker's review.
- Not tried on a real phone.

### Demo tips
- The red "1 issue" badge in dev is the Next.js error overlay; it only appears after a crash.
