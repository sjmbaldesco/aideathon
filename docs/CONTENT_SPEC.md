# Content and assessment specification

Version 1.1 · November 9, 2026

## 1. Minimum content inventory

P0 contains one student-relevant civic topic module, one short lesson, two basic checks, one application check and at least one alternate application scenario. Select the topic at M0 using student relevance and verified-source/review readiness. The existing medicine-discount household example is a provisional candidate, not an audience restriction or required product identity. The lesson objective is identifying material facts, applying a supported rule and recognizing a practical next step. Exact legal conclusions and document lists remain blocked until relevant current sources are obtained and checked.

Every lesson has an everyday purpose, 3–5 short concept blocks, one practical takeaway, source references, language variants and an approved next step. Aim for 3–5 minutes; this is an authoring target to validate with Elementary, High School and College learners. Initial core languages are authored Filipino and English. Taglish is an assistant input/output style; it is not a third automatically published curriculum translation.

The initial question bank contains six research-only items (three pre and three parallel post) separate from the teaching bank. No pre/post item is used as an intervening retry. Content authors must compare difficulty and rule coverage, then obtain review before using scores as evidence.

## 2. Release bundle and relationships

The machine-readable authority is [content.schema.json](../specs/content.schema.json). A release contains `sources`, `passages`, `rules`, `actions`, `lessons` and `questions`. All IDs are stable lowercase ASCII slugs; each object is immutable within `releaseVersion`. A new editorial revision creates a new release rather than silently overwriting previously scored content.

| Entity | Required meaning |
| --- | --- |
| Source | Title, issuing authority, official/canonical URL, source version, effective date if known, retrieval/check/review metadata and status |
| Passage | Source ID, exact legal locator, exact excerpt, checksum, topic tags and review metadata; never a section-less URL |
| Rule | Topic, language synonyms, required enum-valued fact slots, prepared clarifications and branches; each branch has deterministic predicates, outcome, approved explanation plus three reading-level `explanationVariants` and passage/action/lesson IDs |
| Action | Authored practical instruction and official referral URL if applicable, source passages, no guaranteed outcome or eligibility |
| Lesson | Learning objective, bilingual blocks/takeaway, `topicId`, reviewed `readingVariants` (elementary/high_school/college), rule/passage IDs and exactly three P0 teaching question IDs |
| Question | Kind, prompt/translations, stable options or accepted fill-in values, prepared explanation and reviewed `explanationVariants` at all three reading levels, source/rule references, role and alternate grouping |

No automatically inferred effective date. Unknown dates are explicitly null and require an explanatory review note. One check date is not proof that no later law exists. Reviewer identities are internal team/reviewer handles recorded with consent; do not publish contact details or credentials beyond consented description.

## 3. Reading and module invariants

Content uses topic/path/rule IDs rather than statute-specific engine branches. A compiled Philippine-law module supplies its passages, slots, deterministic branches, actions, lesson, teaching/retry bank and research forms; shared UI/routing/grading consumes the same contract for P0/P1. Unsupported modules stay disabled. No module is enabled merely because its JSON parses.

`Lesson.readingVariants` contains reviewed lesson blocks/takeaway for `elementary`, `high_school` and `college`. `Branch.explanationVariants` and `Question.explanationVariants` contain reviewed English/Filipino explanation wording at those same levels. The containing record’s review attests all variants for the exact release, including conditions/exceptions and translation equivalence. Existing base prose is the default high-school wording and must agree with that variant. Placeholder duplication in synthetic fixtures is not evidence of adaptation.

Reading level is a self-selected presentation preference, not collected age, school grade or eligibility evidence. All levels retain the same source-backed principle and prepared teaching keys. Runtime simplification changes prose only, never an assessed prompt, options, accepted answers, retry facts or score. If an assessed item needs a different reading formulation, author it as a separately keyed/reviewed question with explicit IDs before release; research equivalence must be established before comparing forms.

## 4. Source and review lifecycle

| From | Event / guard | To | Effect |
| --- | --- | --- | --- |
| `draft` | Author provides exact authoritative passage and provenance | `source_checked` | Second human confirms text, locator and intended claim support |
| `source_checked` | Qualified Philippine lawyer reviews legal meaning, branch conditions, translation, keys and actions | `legal_reviewed` | Record reviewer, timestamp, reviewed version and scope |
| `source_checked` / `legal_reviewed` | New issuance, conflict, reported error or missed review date | `suspended` | Exclude record and dependent content from active release |
| `suspended` | Corrected version prepared | `draft` in new release | Repeat checks; no direct unsuspension shortcut |

Only `source_checked` and `legal_reviewed` records may appear in controlled demos; the UI labels them accurately. Public pilot requires `legal_reviewed` across every dependency, including translations and referrals. Schema conditionals require a non-null source-check event for both states and a non-null legal-review event for `legal_reviewed`; draft has neither. Record `authoredBy`; a source checker must differ from the author. Each approval event's `version` must equal the containing immutable `releaseVersion`, with reviewer scope attested for that release. Unchanged content may be explicitly re-attested in a new release; old approval cannot silently cover changed text. Qualified review and source checking are different roles even if one qualified person performs a later full review.

The content steward owns the register and impact map; engineering owns propagation and release checks. Recheck active sources before each recorded demo, at every release and every 30 days during a pilot (operational policy, not a legal guarantee). A new amendment or credible error triggers immediate suspension review. Missing `reviewDueAt` or overdue source excludes affected content. The application uses a server-time check and public content expiry metadata so a stale open browser cannot present expired content as current; refresh on focus and before practice/AI actions. The steward must shorten the review interval when change risk warrants it.

Offline AI drafting is optional and must be attributed internally. It cannot create a published lesson, key, translation or action without the same human checks. Source PDFs are untrusted data: strip scripts, extract offline, check quotations against the original and never run embedded instructions.

## 5. Assessment rules

| Format | Scoring invariant |
| --- | --- |
| MCQ / prepared situational choice | Exactly one correct option ID, at least two distinct choices; selected ID must belong to question |
| Reviewed fill-in | Exact match after specified normalization against an authored accepted-answer list; no fuzzy/LLM grading |
| Open-ended text | Assistant conversation only; never a quiz answer or graded assessment in v1 |

Fill-in normalization: Unicode NFKC → trim → collapse Unicode whitespace → case-fold. Do not remove punctuation, accents, units, negation or numbers unless the approved accepted-answer list explicitly covers the variant. Empty or over-120-character input is invalid, not incorrect. Fill-in support is contract-ready but not required in the P0 teaching bank.

Scoring always uses prepared keys, including when AI is disabled. Feedback first shows the prepared rationale; optional AI simplification must keep the same correct key, cited rule, exceptions and limitation. A different scenario is selected from the approved `variantGroup`; use an unattempted variant before reusing one. If no variant remains, offer the same item as review and disclose that it repeats. Do not have the model invent changed facts, distractors or a fresh key.

Completion requires attempted answers to two basic items and the application item plus viewed feedback. Mastery requires all three correct on the latest attempt. Store only latest correctness/attempt count/first-attempt correctness for each question and version, with opt-in device saving. These learning metrics are distinct from research pre/post measures. Version changes invalidate current mastery but may display dated historical completion.

## 6. Answer cards and support checks

Branches enumerate required facts using explicit slot predicates; no implicit default for unknown facts. A branch cannot overlap another branch with a contradictory outcome. Unsupported combinations end in clarification or a coverage limit. Approved legal text is never replaced by a model's recollection.

Every explanation, reading variant and action references one or more exact active passages through its parent record. Supported branches resolve an active connected lesson and its practice checks. For RA 9994, specify the amending section and amended provision; identify IRR article/section separately. Keep a mapping of each material claim to its supporting passage. A validator can prove citation membership, not legal entailment: humans must check that the excerpt supports the actual rule, exception and translation.

Representative document requirements must be derived from current sector issuances. Do not copy old medicine-booklet text or separate basic-commodity rules into medicine guidance. If the latest issuance is unavailable, omit that branch and explicitly limit the answer rather than filling the gap from general model knowledge.

## 7. Required content verification

Before releasing a bundle check: unique IDs and resolved references; source timestamps and active status; SHA-256 excerpt checksums; no conflicting same-slot branches; every branch predicate references an allowed slot/value; at least one supporting passage per legal claim/action; all lesson/quiz languages and three reading variants exist, are approved under the exact parent version, preserve conditions/keys and agree with base high-school text; lesson topicId agrees with its referenced rules; every MCQ key belongs to its options; research items are disjoint from teaching/retry items; all dependency states meet release mode; required approval records attest the exact release, source checker differs from author, and legal reviewer qualification/scope is evidenced; URLs use HTTPS and approved authoritative domains; no personal stories/IDs or unreviewed generated content. State transitions and dependency checks require semantic validation beyond JSON Schema.

The source register in [SOURCES.md](SOURCES.md) provides research candidates, not publishable records. No legal corpus or approved teaching bank is fabricated in this planning baseline.
