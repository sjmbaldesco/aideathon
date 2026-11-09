# Hakbang — Student Civic Literacy

Know your rights. Learn by doing.

Learn about everyday rights through short lessons, interactive practice and real-life situations. Ask questions to deepen your understanding.

Private repository: [jeushdev/aideathon](https://github.com/jeushdev/aideathon).

**Planning baseline v1.1, November 9, 2026.** Education Track: interactive civic literacy for Filipino students in Elementary, High School and College through short lessons, prepared situational practice and a source-grounded legal information assistant. Students learn their own everyday rights and help households and communities. P0 delivers one complete topic through a topic-agnostic engine; no statute defines the product identity. Hakbang is the working name.

**Finalized planning/specifications, not an implemented app.** Legal review, approved teaching content, interviews, deployment and submission remain pending. Start with [current state](docs/CURRENT_STATE.md).

## Canonical specifications

| Document | Purpose |
| --- | --- |
| [PRD](PRD.md) | Scope, requirements, metrics, assumptions and release boundaries |
| [Coach feedback](docs/COACH_FEEDBACK.md) | Recommendation dispositions |
| [UX](docs/UX_SPEC.md) | Screens, states, accessibility and acceptance |
| [Architecture](docs/ARCHITECTURE.md) | Stack, data, limits, failures and deployment |
| [Content/assessment](docs/CONTENT_SPEC.md) | Source lifecycle, rules, keys and versioning |
| [AI/retrieval](docs/AI_SPEC.md) | Clarification, grounded answers and citations |
| [Privacy/security](docs/PRIVACY_SECURITY.md) | Data lifecycle, threats and controls |
| [Validation](docs/VALIDATION_PLAN.md) | Research, evaluation and requirement acceptance |
| [Delivery](docs/DELIVERY_PLAN.md) | Backlog, owners, dates and submission checklist |
| [Sources](docs/SOURCES.md) | Evidence and unresolved source acquisition |
| [Student pivot ADR](docs/adr/0004-student-civic-literacy.md) | Education Track, grade adaptation and superseded senior-only scope |
| [Scope ADR](docs/adr/0001-focused-learning-and-assistant.md) | [Architecture ADR](docs/adr/0002-repository-content-stateless-ai.md), [review ADR](docs/adr/0003-review-and-release-boundaries.md) |
| [OpenAPI](specs/openapi.json) | Request/response/error contract |
| [Content JSON Schema](specs/content.schema.json) | Content entities and assessment structure |
| [Fixtures](specs/fixtures/README.md) | Fictional contract examples, not legal content or model outputs |

No app install/build/test commands exist yet. M0 adds pinned tooling and actual commands. [Baseline verification](docs/BASELINE_VERIFICATION.md) records the executed document/contract checks.

## Source material and history

- [Uploaded coach feedback](AIdeathon_Feedback.pdf), both pages reviewed.
- [Supplied competition guidelines](aideathon_guidelines.md).
- [Earlier concept](docs/archive/rights-learning-concept.md), retained as history.
- [November 8 proposal](docs/archive/proposal.md) and [original PDF](docs/archive/output/pdf/philippine-rights-learning-proposal.pdf), historical; PRD supersedes the three-path target.
- [Historical materials](docs/archive/README.md), including the original proposal renderer; these are outside the active implementation baseline.

The human team must make its own competition deck/video. Do not commit student IDs/COR, secrets or personal stories, including to this private repository.
