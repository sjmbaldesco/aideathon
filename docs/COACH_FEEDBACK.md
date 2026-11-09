# Coach feedback disposition

Reviewed November 9, 2026. Source: [uploaded coach feedback PDF](../AIdeathon_Feedback.pdf), both pages. This is a decision record, not a claim that the coach approved the resulting specifications.

| Coach recommendation | Adopted decision | Specification |
| --- | --- | --- |
| Avoid appearing to be a generic chatbot | Curated active corpus, rule-specific fact collection, exact citations, practical actions and connected learning | FR05–FR07; [AI](AI_SPEC.md) |
| Ask one or two relevant follow-up questions | Ask only missing material facts; maximum two clarification rounds, then explain limits | [AI](AI_SPEC.md), [API](../specs/openapi.json) |
| Consistent short answer / why / legal basis / actions / lesson | Structured answer card with exact source drawer and deterministic approved actions | FR06; [UX](UX_SPEC.md) |
| Explain mistakes and later give a new scenario | AI may simplify reviewed feedback; retry uses another reviewed prepared scenario, with its existing key | FR03–FR04; no generated open-ended grading |
| Voice input, read-aloud and simpler explanations | Simplify and progressive read-aloud P0; voice input P1 with permission and browser fallback | FR08, FR13 |
| Human approval of AI-drafted content | Repository-based approval; team source checks separated from qualified legal review | FR10; [content lifecycle](CONTENT_SPEC.md) |
| Narrow to seniors and supporting family | Original recommendation superseded by the user’s Education Track pivot: students are primary; topic/lesson curation is deferred and milestones remain general | [PRD scope](../PRD.md) |
| Moment-of-need positioning | Superseded as the lead promise by interactive student learning: “Know your rights. Learn by doing.” Direct Ask remains supporting help, with no prerequisite lesson or account | FR01, FR05 |
| Credible statistics or cases | Student civic-literacy problem is a research hypothesis; no invented prevalence. Previous PSA statistic is historical senior-topic context only | [sources](SOURCES.md) |
| Free users; possible institutional buyers | Free for students; proposed DepEd/Senior High/CHED NSTP and LGU youth/barangay packaging remains a hypothesis | PRD §8; [validation](VALIDATION_PLAN.md) |
| Measurable impact | Parallel pre/post transfer items, completion and next-step comprehension; denied benefits later | [validation](VALIDATION_PLAN.md) |
| Legal information and human referral | Reviewed referral records; no promised representation or PAO eligibility | [content](CONTENT_SPEC.md), [privacy](PRIVACY_SECURITY.md) |
| Privacy and honest review claims | No stored stories; provider disclosure; explicit pending legal review until evidenced | FR10–FR11 |
| One working flow for preliminary demo | One real lesson, quiz and cited AI question, including clarification | [delivery M1–M2](DELIVERY_PLAN.md) |
| Human-created deck/video, own voices | Team creates submission media; this repository provides requirements/checklists, not submission media | [delivery checklist](DELIVERY_PLAN.md) |
| Discovery and name before finals | Hakbang working name; 3–5 initial interviews, then formative usability | [validation](VALIDATION_PLAN.md) |
| Send drafts to coach | Team lead owns outreach; no message sent by this task | [delivery](DELIVERY_PLAN.md) |

## Reconciliation with previous decisions

The broad Philippine-rights vision remains. Current milestones are general; topics, lessons and content inventory will be curated later rather than adopting earlier fixed inventories. The user’s subsequent [Education Track pivot](adr/0004-student-civic-literacy.md) supersedes the earlier senior/family-primary recommendation: Filipino Elementary, High School and College students are the core learners; no topic or lesson is selected. The user previously excluded open-ended quizzes; that constraint remains. The coach's suggested new scenarios are implemented through reviewed alternatives, preserving deterministic grading.

Voice input was previously deferred. It is now an explicitly bounded P1 enhancement; voice quality or availability cannot block the complete text experience. Product naming is a reversible working decision, not a trademark-clearance assertion.
