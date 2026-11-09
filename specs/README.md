# Versioned contracts

Planning boundary: the [project brief](../docs/PROJECT_BRIEF.md) and general roadmap govern current scope. Topics, lessons and content inventory will be curated later. Earlier fixed activity counts and implementation milestone mappings below are provisional design references to revisit during curation, not current delivery commitments.

- [OpenAPI 3.1](openapi.json), API v1.1.0. No deployed service is implied.
- [JSON Schema 2020-12](content.schema.json), release format v1.1.
- [Fictional fixtures](fixtures/README.md).

API envelopes reject unknown properties, bound text/arrays, use same-origin JSON, and return a server request ID. IDs in requests must resolve against the active release. No list endpoint exists: the small active curriculum is a versioned static bundle, not an unbounded collection API. No public mutation/auth endpoint exists in P0. Content publication is a repository/release operation.

## Reading-level and module contract

`AssistantRequest` and `FeedbackRequest` accept optional `readingLevel`: `elementary`, `high_school` (default), or `college`. It changes wording only; no age, school, ID or profile is requested. Simplify keeps the original question, clarification replies, branch, citations, actions and prepared grade. Content v1.1 requires lesson `topicId`/`readingVariants` and branch/question `explanationVariants` at all three levels. Parent approval attests every variant; no runtime prompt/choice/key rewriting is allowed. Supported answers require a non-null connected lesson link; limitation states may have none. Authored English/Filipino text remains available without AI; Taglish assistance is grounded and falls back visibly to reviewed text when unavailable.

This synchronized planning revision has no deployed consumers. Existing v1.0 bundles must be re-authored and reviewed; adding fields does not create approval. Do not relabel old approvals as covering new wording.

## Error registry

| Code | HTTP | Retryable | Client action |
| --- | --- | --- | --- |
| `BAD_JSON` | 400 | No | Correct JSON encoding |
| `ORIGIN_DENIED` | 403 | No | Use the intended same-origin application |
| `CONTENT_NOT_FOUND` | 404 | No | Refresh current curriculum; do not retry unknown ID |
| `CONTENT_VERSION_MISMATCH` | 409 | No | Refresh content before resubmitting; never apply a newer key silently |
| `PAYLOAD_TOO_LARGE` | 413 | No | Shorten body below 16 KB |
| `UNSUPPORTED_MEDIA_TYPE` | 415 | No | Send `application/json` |
| `VALIDATION_FAILED` | 422 | No | Correct field/type/bounds or referenced option |
| `RATE_LIMITED` | 429 | Yes, later | Respect `Retry-After`; keep learning |
| `BUDGET_LIMITED` | 429 | Yes, after reset | Respect `Retry-After`; do not loop retries |
| `INTERNAL_ERROR` | 500 | Yes, explicit | Preserve page input; user may retry; no automatic paid replay |
| `AI_UNAVAILABLE` | 503 | Yes, explicit | Continue lesson or retry later |
| `COUNTER_UNAVAILABLE` | 503 | Yes, explicit | AI fails closed; continue lesson |
| `CONTENT_UNAVAILABLE` | 503 | Yes, after repair | Refresh later; operator corrects release/source issue |

Clarification, out-of-scope and insufficient-evidence states use HTTP 200 and explicit state, not a transport error. Responses use `Cache-Control: no-store`; 429 includes seconds in `Retry-After`. Infrastructure preview login is separate from this public endpoint contract. Error `retryable` never triggers an automatic client paid retry.

## Change policy

Breaking fields or grading/review semantics require an updated contract version, synchronized client/content handling and decision record. Additive API fields require compatible reader handling; request validation remains strict. Immutable release IDs and progress schema versions prevent silently applying old mastery to new content. Schema structure, foreign-reference resolution, review eligibility and semantic source support are separate validation layers.
