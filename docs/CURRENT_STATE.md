# Current state

Updated November 9, 2026. Start with the [six-point project brief](PROJECT_BRIEF.md); [PRD v1.1](../PRD.md) retains product requirements and technical references.

## Completed in this planning baseline

- Read both pages of the uploaded coach feedback and reconciled it with the agreed concept and supplied competition guidelines.
- Pivoted to the Education Track: Filipino Elementary, High School and College students as core learners; functional civic literacy for everyday, household and community situations. Topic/lesson curation and inventory are deferred; the module engine remains topic-agnostic, with prepared grading, reviewed retries and separate source/legal-review states.
- Updated UX copy, architecture, content/API v1.1 contracts, offline drafting, grade-adaptive simplification, AI intake, privacy, student validation and delivery plans. Runtime assessment remains strictly prepared and deterministic.
- Centered current planning on Problem, Target Users, AI-Powered Solution, Key Features, Expected Impact and Value Created; milestones stay general until later curation.
- Clarified the lead promise as “Know your rights. Learn by doing.” Learn leads the home page; Ask supports understanding and remains directly accessible.
- Proposed free student access and Education Curriculum / LGU youth distribution; no institutional endorsement or deployment is confirmed. [ADR 0004](adr/0004-student-civic-literacy.md) supersedes the senior-only scope.
- Preserved the original proposal/PDF, guidelines and earlier concept history as source material.

Private repository: [jeushdev/aideathon](https://github.com/jeushdev/aideathon). Git history is the authority for exact document revisions. The v1.0 baseline was pushed; subsequent local commits do not imply remote synchronization. [Baseline verification](BASELINE_VERIFICATION.md) records actual document checks.

## Not implemented or externally confirmed

There is no application scaffold, runnable product, live AI evaluation, deployment or measured product outcome in this baseline. Source candidates are research inputs, not an approved legal corpus. Qualified legal review, content approval, interviews, partnerships, funding, team role assignments and competition registration remain outstanding. No deck, video, IDs or COR have been generated or submitted.

## Next executable work

Align the [six-point brief](PROJECT_BRIEF.md) and team roles, then progress through [general milestones](DELIVERY_PLAN.md): design/foundations, a later curated prototype, evaluation/readiness, and delivery/refinement. Topics, laws, lesson titles, counts and sequencing will be curated later; earlier technical examples and activity counts do not commit the roadmap. Registration materials are due November 10, 2026, 11:59 PM Asia/Manila according to the supplied guidelines; organizer updates still need the team’s verification.

Human-created submission media, private student records, reviewer outreach and organizer submission require the human team's participation. They are delivery dependencies, not completed work.

## Remaining older framing

No active senior-only persona restriction remains. [ADR 0001](adr/0001-focused-learning-and-assistant.md) and [coach disposition](COACH_FEEDBACK.md) retain the earlier decision as explicitly superseded history. The original [proposal](archive/proposal.md), [concept](archive/rights-learning-concept.md), PDFs and feedback are preserved source material, not current scope. Medicine/senior examples in [sources](SOURCES.md) are prior research with unresolved issuance checks; no topic is selected for curation. No application files exist; the planned UI strings live in [UX](UX_SPEC.md).

## Files updated for the student pivot

| Files | Change |
| --- | --- |
| [README](../README.md), [PRD](../PRD.md), [AGENTS](../AGENTS.md) | Education Track positioning, functional civic-literacy problem, student personas, modular P0, education/LGU packaging and preserved guardrails. |
| [Current state](CURRENT_STATE.md), [UX](UX_SPEC.md), [AI](AI_SPEC.md), [content](CONTENT_SPEC.md) | Honest delivery status, planned student UI copy, three reading preferences, offline drafting/human approval, bounded guided intake and deterministic checks/retries. |
| [Architecture](ARCHITECTURE.md), [privacy](PRIVACY_SECURITY.md), [validation](VALIDATION_PLAN.md), [delivery](DELIVERY_PLAN.md) | Shared module engine, student/minor privacy and research boundaries, reading-level evaluation, learning metrics and updated milestones. |
| [Coach disposition](COACH_FEEDBACK.md), [sources](SOURCES.md), [verification](BASELINE_VERIFICATION.md) | Mark superseded audience recommendation, keep optional source research separate, and record checks actually executed. |
| [ADR 0001](adr/0001-focused-learning-and-assistant.md), [ADR 0004](adr/0004-student-civic-literacy.md) | Mark historical scope superseded and record the student pivot and synchronized planning-contract migration. |
| [Contract README](../specs/README.md), [OpenAPI](../specs/openapi.json), [content schema](../specs/content.schema.json) | API 1.1.0/content 1.1, optional request readingLevel, required reviewed variants/topic ID and mandatory supported-answer lesson link. |
| [Fixture README](../specs/fixtures/README.md), [Ask request](../specs/fixtures/assistant-request.json), [simplify request](../specs/fixtures/assistant-simplify.json), [feedback request](../specs/fixtures/feedback-request.json), [draft bundle](../specs/fixtures/content-draft-shape.json) | Show all reading preferences and required content shapes using fictional draft examples; preserve prepared assessed keys and no actual approvals. |

## Repository cleanup — November 9, 2026

Moved the old Hakbang concept, coach proposal/PDF and renderer into [historical materials](archive/README.md), keeping current specifications in `docs/` and contracts in `specs/`. Removed the unrelated vehicle-triage concept from the tracked tree while preserving an exact copy outside the repo. Deleted the ignored obsolete contract generator and empty temporary directories. Competition rules, coach feedback, canonical specifications and synthetic contract fixtures remain relevant and retained. Application milestones and release gates are unchanged. Cleanup verification: all 138 local Markdown links resolve; original proposal/PDF/renderer and externally archived concept match their prior Git bytes; contracts are unchanged and Git whitespace checks pass. No app checks were run.
