# Architecture specification

Version 1.1 · November 9, 2026 · Design, not deployed infrastructure

Planning boundary: the [project brief](PROJECT_BRIEF.md) and general roadmap govern current scope. Topics, lessons and content inventory will be curated later. Earlier fixed activity counts and implementation milestone mappings below are provisional design references to revisit during curation, not current delivery commitments.

## 1. Decision and tradeoffs

Use a **Next.js App Router / strict TypeScript modular monolith**, with versioned JSON content in Git, server-only assistant routes, and local-only progress. No user database, accounts, public CMS, vector service, background jobs or conversation store. A small shared Redis-compatible counter store holds expiring abuse/budget counters, not user content. The primary learners are Filipino elementary, high school and college students; the same engine supports their own everyday rights and household/community situations.

| Option | Delivery fit | Operating overhead | Decision |
| --- | --- | --- | --- |
| Next.js full-stack + repository content | One deployment; authored pages and bounded API in one project | Low, plus provider and shared counters | Selected; team familiarity still assumed |
| SPA + separate Python API/database | Useful if substantial ingestion or Python processing is needed | Two deployables and more contracts | Defer; current corpus does not justify it |
| Hosted chatbot builder | Fast generic Q&A | Limited assessment/review/runtime control | Rejected for core experience and deterministic guarantees |

Choose supported package versions during the foundations phase, commit a lockfile, and pin the Node runtime supported by the chosen Next.js version and host. Do not run a floating `latest` install in CI. Initial deployment target: a private/protected Vercel preview or equivalent Node-capable host; platform account and preview protection must be verified. Static export alone cannot serve the secret-bearing API.

## 2. Components and trust boundaries

```mermaid
flowchart LR
    U[Browser: lessons, quiz scoring, opt-in progress] --> S[Next.js server routes]
    C[Versioned approved content] --> U
    C --> R[Active passage and rule index]
    S --> Q[Atomic quota / budget counters]
    S --> R
    S --> M[Server-only OpenAI adapter]
    R --> V[Rule / citation / response validator]
    M --> V
    V --> S
    S --> U
```

Learning is static and client-side deterministic. API requests synchronously perform bounds checks, quota reservation, retrieval, optional model calls and response validation. No durable asynchronous work or dual writes. Editorial extraction and AI drafting of lessons/scenarios happen offline under human control; every published lesson, assessment key and retry variant requires human approval. Runtime AI may simplify a supported explanation, but never author or grade an assessed item. Browser-supplied content, topic IDs, selected choices and prior facts remain untrusted.

```mermaid
flowchart TD
    A[Request] --> B{Counter store and budget available?}
    B -->|No| L[Limit response; keep learning available]
    B -->|Yes| C{Active supported rule and enough facts?}
    C -->|Missing facts| F[Prepared clarification]
    C -->|Unsupported or conflicted| G[Coverage limitation / reviewed referral]
    C -->|Yes| D{Model response valid and supported?}
    D -->|Yes| E[Source-bound answer]
    D -->|No| H[Clearly labeled approved explanation or unavailable state]
```

## 3. Proposed module boundaries

| Future module | Responsibility |
| --- | --- |
| `app/`, `components/` | Six public screens and accessible components defined in [UX](UX_SPEC.md) |
| `content/releases/` | Immutable checked release bundles; default public bundles require legal-reviewed status |
| `lib/content/` | Schema validation, active-version selection, source/dependency checks, module/topic lookup and reviewed reading-level variants |
| `lib/quiz/` | Pure scoring, fill-in normalization, completion/mastery, variant selection |
| `lib/retrieval/` | Curated topic/synonym index over at most 200 active passages; deterministic rule selection |
| `lib/assistant/` | Fact extraction, at most two material follow-up questions across at most two rounds, approved branch matching, five-part answer validation and grounded reading-level simplification |
| `lib/providers/` | Server-only provider adapter, timeout and usage normalization |
| `lib/limits/` | Shared atomic request counters and worst-case spend reservations |
| `lib/privacy/` | Safe telemetry projection, redaction, local storage migration/reset |

Paths describe implementation boundaries, not existing files. Content and UI resolve topic, law, lesson, sources and approved actions from the active release rather than hard-coding a statute or senior-only path. Future curated modules use the same contracts; topics, lessons and inventory are deferred. No earlier example law is selected by this architecture. No reusable plugin framework or microservices are required.

## 4. Data ownership and integrity

The deployment is single-product, with a shared public corpus, not multi-tenant. No per-user server rows or public object mutations exist. Stable opaque content IDs are non-secret; versions are immutable strings and content checksums SHA-256. Review records use UTC ISO timestamps and repository review identity, not legal-user identities.

Relations within each topic/module: `Source → Passage → Rule/Action → Lesson → Question → Variant`. Reading-level choices are `elementary`, `high_school` and `college`; they control reviewed explanation variants and bounded simplification, never rule eligibility, item identity, answer keys or scoring. The selector expresses a reading preference, not verified age, grade enrollment or a stored learner profile. Content v1.1 requires all three reviewed reading variants; missing variants block publication. A failed live paraphrase falls back to the reviewed text for the requested level, with a visible reviewed-language fallback for Taglish. All references must resolve inside the release. A source suspension disables dependent rules, lessons, questions and cached bundles; no partial mixed-version content. Build rejects dangling IDs, duplicate IDs, citation locator gaps and a lower review state than its release mode permits. [Content specification](CONTENT_SPEC.md) defines lifecycle and checks.

Device progress key: `hakbang:progress:v1`; value contains content release, lesson version, question attempt summaries and last updated timestamp. Preferences use `hakbang:preferences:v1`; opt-in preferences may include language and chosen reading level, never inferred age or school enrollment. No question free text, inferred eligibility, transcript, source documents or sensitive story. Old-version progress is historical, never silently carried forward as current mastery. Storage errors fall back to page memory.

Concurrent content edits use Git review and conflict resolution; CI validates the resulting bundle, and deployment switches atomically. There is no mutable CMS race or database migration in P0. Counter keys use atomic increments/reservations with TTL; budget reset occurs on UTC calendar day and is shown clearly to operators. Deploy rollback must not reset counters.

## 5. API and validation

[OpenAPI 3.1 contract](../specs/openapi.json) is the external contract. All JSON objects reject unexpected properties, bound string/array lengths and validate referenced IDs. UI query params never select draft content or override review gates. Assistant simplification receives the original question, validated slot replies, content version, language and optional `readingLevel`; feedback receives question/answer references and the same version/language/preference. The server revalidates guards, resolves approved explanation/source IDs from the registry and preserves qualifications/citations and prepared grades. All substantive Ask answers retain Short answer, Why (2–3 simple sentences at the chosen reading level), Legal basis, What you can do and Learn more in order. Missing material facts trigger one or two short clarifying questions before a conclusion; complete facts need no redundant intake, and exhausted clarification produces a limitation. Untrusted URLs are not fetched. Output links and source text resolve through the active server registry; model-supplied URLs are discarded.

No authentication for intended public read/ask routes. Controlled demonstrations require host-level protection over **both pages and API**. No public admin, ingestion or publish endpoints. Restrict POST to JSON and same-origin browser calls; reject foreign origins, oversized bodies and executable markup. API uses no ambient user authentication cookies. CORS remains same-origin; CORS alone is not abuse protection.

POST assistant/feedback operations persist no domain mutation and are repeatable. They can still incur model cost: no transparent client retry, no claimed exactly-once billing, and no automatic provider retry after an ambiguous timeout. There is no idempotency ledger containing conversations. Repeated clicks are suppressed in UI; shared counters charge every accepted call. Revisit idempotency when adding persistent mutations.

## 6. Failure and latency budgets

| Dependency or fault | Limit / policy | Visible behavior |
| --- | --- | --- |
| Whole API request | 20-second deadline; abort outstanding work | 503 unavailable, preserve typed text in page memory |
| Provider call | At most 8 seconds each; at most two calls per assistant request; no automatic retry | Approved prepared answer when a branch is already known, otherwise unavailable |
| Counter service | 500ms operation budget; reservation before provider | Fail closed for AI with 503; static learning works |
| Missing/invalid release bundle | Validate at build/start; readiness fails | Keep last known-good deployment; never serve drafts |
| Invalid generated JSON/citations | One validation attempt; no repair loop | Prepared explanation labeled `prepared`, or 503 if no safe branch |
| No adequate source | No provider completion to invent content | 200 `insufficient_evidence` or `out_of_scope` |
| Device storage | Best effort, bounded to 100 KB | Explain unsaved progress; keep current page working |
| Speech unavailable | Feature detection; cancel on route change | Text controls and clear unavailability hint |

Only retrieval plus one fact extraction plus one explanation call is permitted; simpler cases skip model work. The browser never receives partial unvalidated legal text. Streaming legal content is deferred.

## 7. Observability and cost control

Generate a random request ID at the server and return `X-Request-ID`. Structured events contain UTC timestamp, level, request ID, route, content version, mode, status/error code, duration, model ID, token counts and cost estimate. Do not include raw IP, prompts, outputs, extracted personal facts or user IDs. There is no tenant identifier because no tenants exist. No full request-body tracing, session replay or analytics scripts in P0. Classroom/shared-network pilots must evaluate quota fairness without collecting student identities.

Shared counters use rotating HMAC-derived network keys (not raw IP), at most 24-hour TTL, plus a random in-memory-tab quota token if desired; the IP bucket remains authoritative against token rotation. Operator metrics use aggregate counts and timing only; infrastructure access-log retention requires vendor review.

Defaults: 5 model-eligible requests/minute/network bucket, 50/day/network bucket, aggregate 1 request/second burst with at most 5 in flight, US$5/day spend cap. These are proposed limits and can disadvantage shared networks; explain retry/reset without requesting identity. Include `Retry-After` on 429. Reserve worst-case configured tokens/cost atomically before calls; reconcile measured usage on success. Keep reservation charged after timeout/unknown usage. Refuse new calls when cap or counter availability is uncertain. Provider dashboard budget alerts supplement application controls; they are not assumed to be hard caps.

## 8. Deployment, rollback and readiness

Use local, protected preview and controlled demo environments; public pilot is a separate release gate. Server-only settings: `OPENAI_API_KEY`, `AI_MODEL`, `AI_INPUT_TOKEN_LIMIT`, `AI_OUTPUT_TOKEN_LIMIT`, counter connection/credential, `LIMIT_KEY_SECRET`, `AI_DAILY_BUDGET_USD`. Non-secret settings: content version, `RELEASE_MODE=controlled_demo|public_pilot`, `AI_ENABLED`, `VOICE_INPUT_ENABLED`. Never expose keys with a client/public prefix. Keep `.env` files excluded; `.env.example` may contain names only when implemented.

`AI_MODEL=gpt-5.6-terra` is the provisional baseline, selected from [current official documentation](https://developers.openai.com/api/docs/models/gpt-5.6-terra); Foundations work must verify actual account access; prototype evaluation must establish quality/latency/cost. Model substitution requires rerunning the fixed evaluation and updating the recorded model configuration. No silent fallback to another model.

Deployment order: pin runtime/dependencies → validate content/contract → build → protected preview → acceptance evidence → tag content/revision → controlled release. Public promotion additionally needs legal-review and privacy/operator gates. `GET /api/v1/health` returns only readiness and content version; no keys, provider metadata or test provider call.

For rollback disable `AI_ENABLED` first, restore the last known-good app/content revision, invalidate CDN content cache, preserve quota counters and repeat the core journey check. Keep a released-content snapshot and old version for rollback, not a backup of user stories. A source problem requires suspension and redeployment; do not restore a stale affected rule merely to recover availability.
