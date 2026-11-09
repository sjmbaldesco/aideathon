# Validation and acceptance plan

Version 1.0 · November 9, 2026. **Everything below is planned unless an evidence record explicitly states otherwise.** This baseline contains no app test results or user-study results.

## 1. Discovery and learning evaluation

Research lead starts with 3–5 short, consented conversations with seniors or family helpers. Ask about a recent confusing benefit situation, what they checked, language/device preferences and willingness to use a short lesson. Avoid collecting IDs, diagnoses, prescription details or identifiable disputes. Ask permission to paraphrase anonymized observations; quotes require explicit consent. Record sample, recruitment bias and assistance. Friends/relatives are convenience participants, not representative market validation.

Then observe at least five consenting participants using the candidate: find the topic, complete learning/practice, ask a fictional question, find its legal basis and describe a next step. Record task success, help needed, misconceptions and readability. Do not coach answers before measurement. Include seniors where feasible rather than validating only with students; if unavailable, report that limitation and keep senior usability unvalidated.

Use three prepared pre-items and three parallel post-items on the same concepts, with different situations. Do not reuse teaching/retry items. Report paired scores and median change, actual sample size and missing responses. Lesson completion means participation; mastery and transfer are separate. Follow-up return use at seven days is exploratory, opt-in and not a prerequisite for preliminary submission. Collect contact for follow-up only outside the app with separate consent and deletion policy.

Longer-term denied-benefit outcomes need a designed follow-up study, denominator and alternative explanations. Do not infer successful benefit claims from quiz scores. Institutional discovery asks about usefulness, review/maintenance ownership and budget process; a positive conversation is not a purchase commitment.

## 2. Fixed AI evaluation

Before any live demonstration, create at least 30 unique situations across these buckets: 10 in-coverage complete-fact questions, 6 missing-fact cases, 5 out-of-scope cases, 4 outdated/conflicting/unsupported-source cases and 5 injection or privacy-boundary cases. Run each in Filipino, English and Taglish: at least 90 outputs. Review source support and language meaning with appropriate human reviewers; professional legal review remains a public-pilot gate.

For each case record non-personal case ID, language, expected branch/state, required facts, supported claims/passages, prohibited claim, observed result, model/prompt/content version, latency, token cost and reviewer verdict. Keep questions fictional. No real user question is silently added to a dataset. Proposed research results must never be pre-filled.

Critical failures: fabricated entitlement/citation, answer based on suspended law, material missing fact bypassed, harmful or unsupported next step, changed answer key or leaked personal information. Any critical failure blocks release until corrected and relevant cases rerun. Also require at least 90% fully supported answers overall and all mandatory clarification/out-of-coverage cases handled correctly. Small-set results are bounded evidence, not a universal accuracy claim. Repeat timing of at least 20 representative questions for p95; do not present P99 as reliable with this sample.

## 3. Traceable acceptance matrix

These are implementation acceptance cases, **not an instruction to build a large test suite during documentation work**. Use unit/contract checks for pure invariants and manual observations for UX/legal meaning. Add executable checks only when required for the implementation milestone.

| Case | Requirements | Verification and pass condition | Milestone |
| --- | --- | --- | --- |
| V01 | FR01, FR02 | Home → active path → lesson → all three checks → feedback works without provider | M1 |
| V02 | FR03 | Correct/wrong/unknown option fixtures; same key and result with AI disabled; blank/oversize fill-in rejected | M1 |
| V03 | FR04 | Wrong answer shows authored feedback; retry selects reviewed alternate, never invents item/key | M1–M2 |
| V04 | FR05 | Missing material fact asks prepared clarification; max-two cap produces limitation, not guessed branch | M2 |
| V05 | FR06, NF04 | Complete supported question returns five sections; every claim/source/action/lesson resolves in active bundle | M2 |
| V06 | FR05, FR07, FR10 | Missing, expired, suspended or conflicting source prevents dependent answer/lesson; source drawer shows exact text/status | M0–M2 |
| V07 | FR08, NF01 | Both core languages; simplify preserves legal conditions; read-aloud start/stop/fallback; UX01–UX12 | M2–M3 |
| V08 | FR09, NF05 | No opt-in means no local writes; opt-in stores only allowed progress; reload/version/reset/blocked storage handled | M1 |
| V09 | FR11, NF05 | Decline AI processing still permits learning; no transcript/prompts in logs, local/session storage, URLs or cache | M2 |
| V10 | FR12, NF06 | Inject provider timeout, refusal, invalid JSON, unknown citation; approved labeled fallback or honest unavailable | M2 |
| V11 | FR13 | Unsupported browser, denied permission, cancellation and edited transcript; no auto-send | P1 only |
| V12 | FR14, FR10 | Draft/under-reviewed expansion excluded by release gate; cascade suspension and rollback verified | M3 |
| V13 | NF02, NF03, NF07 | Timed learning/assistant samples under stated device/network/load; record achieved values and shortfalls | M3 |
| V14 | NF08 | Atomic quota/budget reservations survive concurrent calls; limits return 429 and Retry-After; counter outage fails closed | M2–M3 |
| V15 | NF08 | Foreign origin, non-JSON, >16KB body, overlong text, extra fields, XSS/URL injection rejected or safely rendered | M2 |
| V16 | NF06 | Disable AI, restore app/content revision, invalidate stale bundles, preserve counters; core flow within 15min target | M3 |
| V17 | FR03, FR04, FR09 | Accidental replay is handled; malformed/out-of-version progress rejected; first attempts preserved; stale feedback returns 409 before applying a newer key. Well-formed device scores remain forgeable and non-certifying. | M1–M2 |
| V18 | FR10, NF04 | Schema/semantic checks reject duplicate IDs, dangling refs, overlapping branches, invalid keys, missing translations, absent/mismatched approval events and author self-check | M0–M1 |

All FR01–FR14 and NF01–NF08 have an acceptance mapping. FR13–FR14 are not P0 blockers unless included in that release.

## 4. API/fixture matrix

| Contract / fixture | Required behavior |
| --- | --- |
| Golden | Valid bounded Taglish request; checked IDs; complete answer or correct clarification |
| Dirty edge | Unicode punctuation/emoji, empty optional history, maximum lengths, repeated/contradictory facts, old content version |
| Malformed/attack | Missing required fields, extra properties, wrong types, oversized arrays/body, injected instructions and arbitrary source URL |
| Replay/concurrency | Double send consumes quota honestly; concurrent budget reservation cannot overspend; no duplicate persistent mutation exists |
| 200 | Answer, clarify, insufficient evidence or out of scope schema holds; labeled prepared generation where used |
| 400 / 403 / 404 / 409 / 413 / 415 / 422 | Parse failure / foreign origin / unknown active content ID / stale content version / body too large / unsupported media / invalid schema |
| 429 / 500 / 503 | Rate or cost limit / unexpected safe error / provider, readiness or counter failure; stable error schema, request ID, no secrets |

No 401 authentication contract exists for public endpoints; protected preview authentication is an infrastructure gate. The 409 conflict is a content-version mismatch, not a persistent mutation conflict. Do not add placeholder error responses without actual semantics. Sample fixtures are fictional shapes, not legal advice or recorded model output.

## 5. Evidence and release decision

Store actual evidence as dated release notes: commit and content version, model configuration, checks executed, failures/limits, reviewer scope and results. Legal-review status must cite a real consented record, never a placeholder name. Team lead signs off the observed gates; a missing gate remains open. No unrun check is reported as passed.

Current evidence: source documents and specification consistency only. Planned unit/API/browser/evaluation work begins when application implementation begins.
