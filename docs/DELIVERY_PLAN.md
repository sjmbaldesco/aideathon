# End-to-end delivery plan

Version 1.1 · November 9, 2026. The Education Track student civic-literacy planning package is complete; application milestones below remain **not started**. All calendar times use Asia/Manila (UTC+8).

## 1. Deadlines and accountable roles

According to the [supplied competition guidelines](../aideathon_guidelines.md): registration closes **November 10, 2026, 11:59 PM**; preliminary judging November 11–12; finalist announcement November 13; final prototype, deck and repository due **December 1, 11:59 PM**; live demo December 3, with five minutes to present/demo and five minutes for Q&A. Public event-site retrieval failed during planning, so team lead checks organizer updates directly.

Exactly four enrolled students and one faculty adviser are required. Names are not supplied. Assign these roles immediately; they are responsibilities, not claims of actual assignments:

| Role | Owns |
| --- | --- |
| A: team/product/research lead | Scope, registration, user research, evidence claims, coach coordination, release decision |
| B: content steward | Current-source acquisition, lesson/keys/translations/actions, review records, legal-review coordination with adviser |
| C: frontend/experience lead | Lesson/quiz flow, accessibility, local progress, source drawer, human-operated demo |
| D: backend/AI/operations lead | Content gates, API, retrieval, provider, quotas, privacy configuration, deployment/rollback |
| Faculty adviser | Academic/competition guidance and reviewer introductions; not presumed to be qualified legal reviewer |

## 2. Preliminary critical path: November 9–10

These are scheduled targets, not completed claims. Reviewer/source access is a real dependency. If core functionality cannot be completed, disclose its actual state; do not substitute a staged recording or prewritten answer presented as live AI.

| Milestone / target | Work and boundary | Exit evidence / rollback |
| --- | --- | --- |
| M0: baseline/source spike, Nov 9 | A assigns roles/checks registration; B selects one student-relevant Philippine-law module and obtains its current sources; D scaffolds pinned app/tooling, content checks, health and provider/counter access; C builds topic-driven student home/lesson shell and reading-level/language controls | Actual build/type/lint commands recorded; health works; at least one claim has exact checked support; provider/model/host access demonstrated. Unsupported claims stay disabled. |
| M1: learn-to-practice slice, Nov 9–10 morning | B supplies one checked bilingual lesson with elementary/high-school/college explanation variants, two basic items, application item and pre-reviewed alternate; C connects lesson, deterministic scoring/feedback, source drawer, opt-in progress; D enforces release gates | V01–V03/V06/V08/V17–V18 and relevant UX cases; flow works with AI off. Revert content/UI together to last good release. |
| M2: real assistant slice, Nov 10 midday | D adds bounded endpoints, clarification, real provider calls, registry citations/actions/lesson, budget controls and notice; C integrates five-part answer states, grade-adaptive simplify and read-aloud | One genuine Taglish question → clarification → supported answer → lesson → quiz; fixed evaluation and V04–V10/V14–V15. Invalid generation uses labeled prepared fallback; AI can be disabled. |
| M2 media checkpoint, Nov 10 afternoon | Team records actual supported behavior, measures complete video length and assembles its own deck; A seeks coach review through team-controlled communication | Human-created media, real demo evidence, source/review labels accurate; correction time retained. No generated presentation assets or synthetic voice. |
| Submission, target Nov 10 early evening | A verifies files, links, private school records and roles; team leader submits officially | Actual confirmation retained; video access checked logged out. Only confirmation counts as submitted. |

The source/public-review gate cannot be bypassed to meet a date. Without a lawyer, an honest **controlled, team-source-checked prototype with legal review pending** is possible; public readiness and professional verification must not be claimed. If current source support is missing, omit the unsupported branch and choose a narrower supported question. If no real AI question works, the functional-demo requirement remains unmet and must be reported honestly.

## 3. Finals milestones, conditional on qualification

| Milestone / dates | Scope | Exit / rollback |
| --- | --- | --- |
| M3: discovery/hardening, Nov 11–18 | 3–5 initial student discovery conversations with appropriate guardian consent/learner assent and supervision for minors, formative usability, reviewer outreach, source correction, privacy/vendor review, multilingual evaluation, performance/rollback rehearsal | Real evidence report; critical failures resolved. Customer Discovery session Nov 16, 1–5 PM per supplied schedule. Disable affected rules if review fails. |
| M4: reviewed expansion, Nov 19–25 | Only after P0 passes: up to two additional student-relevant lessons or compiled law modules using the same engine; P1 voice behind flag if observed need | FR13/FR14 gates; verified language/browser behavior. AI Tools Nov 19, 8 AM–noon; Business Model Nov 23, 8 AM–noon. Remove unfinished expansion/disable voice independently. |
| M5: release freeze, Nov 26–Dec 1 | Recheck law, reviewer records, frozen app/content/model, truthful evidence, human-made final deck, demo and private-repo access | P0 acceptance, known limits, no critical AI failures. Final submission Dec 1, 11:59 PM; keep last good deployment. |
| M6: demo, Dec 2–3 | Rehearse five-minute live flow/Q&A, connectivity and fallback | Real behavior, honest limitations; backup screenshots/recording labeled as backup, never fabricated live model output. |

If not selected, reassess an education/community pilot on its own merits; finalist work is conditional. Proposed distribution is free for students, packaged for Education Curriculum use (DepEd civic education, Senior High and CHED NSTP/civic classes) and LGU youth/barangay civic-literacy programs. Curriculum approval, adoption, institutional partnerships and funding are unconfirmed; discovery must establish suitability, review ownership and operating costs.

## 4. Ordered implementation backlog

| Item | Owner | Depends on | Definition of done |
| --- | --- | --- | --- |
| B01 Pin app/runtime/tooling and document build/type/lint | D | Baseline | Reproducible install, lockfile, no secrets, successful actual build |
| B02 Select one student-relevant module/acquire current issuances/map amendments | B | Source/reviewer access | Exact locators/dependency map; unsupported branches disabled; medicine-discount household example remains optional |
| B03 Offline-draft and human-approve bilingual P0 lesson/bank/actions and three reading-level explanations | B | B02 | Schema/human support checks, prepared keys/retry variants, separate review states; no runtime assessed-item drafting |
| B04 Implement lesson/quiz/source/progress slice | C | B01/B03 | V01–V03/V06/V08/V17 and accessible states |
| B05 Implement release/semantic checks | D | B01–B03 | No dangling IDs, review bypass, stale bundle or ambiguous branch |
| B06 Add stateless assistant/feedback API | D | B05/provider | Contract, at most two missing-fact questions across two rounds, deterministic branch, guarded reading-level paraphrase, real five-part cited response |
| B07 Add shared limits and safe telemetry | D | B06/counter | Concurrent reservations, TTL and failure behavior; no logged content |
| B08 Integrate Ask/simplify/privacy/read-aloud | C | B04/B06 | Keyboard-usable states, labels and text fallback |
| B09 Run evaluation/usability/release acceptance | A/B/C/D | B04–B08 | Dated actual evidence; critical failures fixed; pending review explicit |
| B10 Human team creates media/submits | A coordinates | B09 | Organizer requirements and actual submission confirmation |
| B11 Secure legal review/operator readiness | A/B/adviser | Actual reviewer | All public-pilot review/privacy gates; proposal approval insufficient |
| B12 Consider P1 and institutional pilot | A/C/D | P0 evidence/B11 for public | User-supported scope, bounded cost, no unfinished advertised coverage |

A schedules against actual team availability. Cut voice, extra lessons, fill-in UI and decoration before compromising one complete flow or evidence controls.

## 5. Human-team submission checklist

This is a requirements checklist, not an AI-generated pitch deck, narration or video script.

- Team leader checks official updates, registration, exactly four students/one adviser and accurate names/roles.
- Prepare school IDs and compiled COR privately; never commit them or show them in demo.
- Team makes its own deck/video and uses its own voices, following the supplied prohibition on AI-generated video presentations/pitch decks. No generated deck, avatars or AI voiceover is supplied by this task.
- Preliminary video at most 2:00 including all frames; readable screen/audio; one real topic/quiz/AI flow.
- Cover required problem/users/solution/AI/features/demo/expected impact/value with true evidence. Center functional civic literacy: applying rights and identifying material facts, beyond rote law-number/date recall. Students across elementary, high school and college are primary users; household/community learning is a connected use case. Statistics retain source/year/population definition. Proposed impact aligns with SDGs 4 and 16; report pre/post transfer, module completion and action-step comprehension only when actually measured.
- State partnerships, review, implementation and outcomes at their actual status. Acknowledge third-party resources and AI-assisted development accurately.
- Team lead sends drafts to coach through the team's own channel if desired; this task sent no outreach.
- Verify media access logged out and keep official confirmation. For finals arrange secure judge access to the private repo; do not make it public merely to solve access.

## 6. Completion boundary

Highest risks are student readability/safeguarding, current-source/reviewer access, unassigned ownership, the one-day build window, provider/connectivity failure, unsupported speech behavior and overclaiming impact. The mitigations are one-topic scope, review states, disabled unsupported branches, rehearsals, labeled fallback and observed evidence.

**This task's completed deliverable is the finalized planning/specification repository.** Application delivery, professional review, research, human submission media and organizer submission are separate tracked work. A completed document never counts as a completed app milestone.
