# Contract fixtures

These are **synthetic shape examples**, not actual model outputs, source checks, approved lessons or legal advice. Example IDs/URLs have no production meaning. Illustrative `source_checked` values in response shapes do not attest a real review.

| File | Schema / use |
| --- | --- |
| [Assistant request](assistant-request.json) | `AssistantRequest`; bounded Taglish input and college reading preference |
| [Two clarifications](assistant-two-clarifications.json) | Original question plus two explicitly slot-associated replies; no hidden server state |
| [Simplify](assistant-simplify.json) | Same complete context with simplify mode and elementary reading preference |
| [Clarification](assistant-clarification.json) | `Clarification`; no legal conclusion |
| [Answer](assistant-answer.json) | `Answer`; full structural example with synthetic citations |
| [Limitation](assistant-limitation.json) | `Limitation`; unsupported evidence branch |
| [Feedback request](feedback-request.json) | `FeedbackRequest`; prepared option reference and high-school reading preference |
| [Feedback response](feedback-response.json) | `FeedbackResponse`; illustrative deterministic result |
| [Error](error.json) | `Error`; stable non-sensitive failure shape |
| [Draft content bundle](content-draft-shape.json) | Content schema; synthetic English/Filipino fields and all three reading-level shapes; repeated placeholders do not demonstrate adapted or approved text |

The draft bundle must pass structural JSON Schema validation and **fail publication eligibility** because every review state is draft. Do not place it in an active content directory. It omits research items because it demonstrates the minimum teaching-data shape, not a production content inventory. The feedback request ID is fictional and is not intended to resolve in that separate draft bundle.

Schema validation cannot establish referential/legal correctness. Implement the semantic checks in [content specification](../../docs/CONTENT_SPEC.md) and the failure fixtures in [validation plan](../../docs/VALIDATION_PLAN.md).
