# Hakbang — Product Requirements Document

Version 1.0 · November 9, 2026 · Final planning baseline

**Know your rights at the moment you need them.** Hakbang is the working product name for a Philippine rights-learning web app. The first release helps senior citizens and family members understand a narrow medicine-discount situation through a short lesson, prepared practice, and a source-grounded assistant.

This baseline incorporates [the coach's feedback](docs/COACH_FEEDBACK.md) and the user's instruction to proceed with recommendations. It finalizes product decisions and implementation contracts. It does not certify legal correctness or claim that software, interviews, partnerships, or a competition submission already exist. [Current state](docs/CURRENT_STATE.md) separates completed planning from delivery work.

## 1. Problem and value

Reading a legal provision does not necessarily tell someone which facts matter at a pharmacy counter, what to check, or where to ask for help. The product hypothesis is that a short, understandable explanation connected to practice and official sources will improve practical understanding.

The PSA reported 9.22 million people aged 60 and over, representing 8.5% of the **household population in the 2020 census**. This is historical audience context, not a current population estimate or evidence of unmet demand. [PSA source](https://psa.gov.ph/content/age-and-sex-distribution-philippine-population-2020-census-population-and-housing).

The intended value is better recognition of relevant facts, improved application to a new situation, and clearer preparation for seeking assistance. Reduced denial of benefits is a later research question; it is not a demonstrated outcome.

## 2. Users and scope

| Group | Need | Release decision |
| --- | --- | --- |
| Senior citizens | Readable explanations and practical next steps at the point of need | Primary |
| Family members assisting seniors | Understand which person benefits and what a representative needs to check | Primary |
| Workers and students | Understand other everyday rights | Future expansion; no empty paths in the MVP |
| Content steward and legal reviewer | Review accurate, maintainable source-linked material | Repository workflow; no public admin application |

People choose a topic without proving age, submitting identification, or selecting a permanent demographic profile. Adult family helpers can use the same experience. No interviews or usability observations have yet validated these personas.

### Release levels

- **P0, preliminary demonstration:** one path, one complete lesson, two basic multiple-choice checks, one prepared situational check, one reviewed alternate scenario, deterministic feedback, local progress, and one real assistant journey with clarification and exact citations. Topic: understanding medicine-discount personal-use and representative questions. Detailed document requirements are published only after current official issuances are checked.
- **P1, finals candidate:** at most two more senior-topic lessons, optional voice input, and additional prepared practice, only after P0 works and review capacity is confirmed.
- **Later:** worker/student paths, additional languages, accounts or sync, institutional administration, document handling, and broader source coverage.

One complete topic takes priority over the earlier nine-lesson target. Voice input can be omitted without blocking P0; readable text, simplification and read-aloud controls are part of P0.

## 3. Connected journeys

**Learn:** open a lesson → read a short explanation → answer two basic checks → apply the rule to a prepared situation → see feedback and its source → retry a reviewed alternate → optionally ask a follow-up. Completion means attempting all three checks and viewing feedback, not mastery. Mastery is all three correct on the latest attempt; retry scores never substitute for research pre/post measures.

**Ask:** type a question in Filipino, English or Taglish → answer up to two rounds of material clarification → receive a bounded explanation → open the exact source text or practical next step → optionally open the linked lesson. Learning is never a prerequisite for asking.

Answers consistently contain: short answer (yes/no/it depends when supported), why, legal basis, what you can do, and learn more. Clarification and insufficient-evidence states use honest alternatives to yes/no. No claim that an answer applies to every pharmacy or factual situation.

## 4. Functional requirements

| ID | Priority | Requirement and acceptance |
| --- | --- | --- |
| FR01 | P0 | Home explains purpose, active topic and review status; Learn and Ask are directly reachable. |
| FR02 | P0 | A complete lesson and all required checks work without AI availability. Published content is immutable within a release. |
| FR03 | P0 | Prepared keys determine correctness. MCQ and predefined-choice scenarios ship first; reviewed fill-in accepted answers are supported by the content contract. No open-ended quiz grading. |
| FR04 | P0 | Feedback shows the prepared explanation and source, offers grounded simplification, and selects a different reviewed scenario for retry when available. No runtime generation of graded items. |
| FR05 | P0 | Assistant accepts supported languages, obtains material missing facts, and declines unsupported or conflicting-source conclusions. It does not ask names, IDs or exact addresses. |
| FR06 | P0 | Every substantive assistant answer uses the five-section format; claim citations resolve to exact active source passages; actions and lesson links come from reviewed records. |
| FR07 | P0 | Source drawer shows law/issuance, exact locator, actual excerpt, original URL, source-check date and legal-review status; unsupported or suspended material is excluded. |
| FR08 | P0 | User can choose Filipino/English, request simpler explanations and start/stop read-aloud when a suitable device voice exists. Unsupported speech leaves text fully usable. |
| FR09 | P0 | With explicit save permission, only content-versioned progress and preferences persist on device. Clear-data control works; without permission use memory only. Chat text never persists on device. |
| FR10 | P0 | Human content approval records and separate qualified-legal-review records control release eligibility. Review status is visible. Source changes suspend dependent content until rechecked. |
| FR11 | P0 | Privacy notice appears before sending a first AI question; limits, processing and reset behavior are explained. Learning remains available if AI processing is declined. |
| FR12 | P0 | Timeout, unsupported topic, budget limit and invalid generation have explicit UI states. Prepared fallback is labeled; it is never represented as a live model answer. |
| FR13 | P1 | Voice input requires deliberate activation, disclosure and permission; transcript is editable before send; failures return to typing. |
| FR14 | P1 | Additional lessons use the same review and evaluation gates. The product cannot expose unreviewed expansion as supported coverage. |

## 5. Non-functional requirements

These are **engineering targets**, not measured service claims. Measure on the deployed candidate and record the environment.

| ID | Target / invariant | Measurement |
| --- | --- | --- |
| NF01 | Mobile-first at 320 CSS px; normal text at least 18px; 44px primary hit targets; WCAG AA contrast; keyboard and screen-reader access | UX acceptance in [UX specification](docs/UX_SPEC.md) |
| NF02 | Core lesson usable within 3 seconds at p75 on a mid-range Android over a 4G profile; no model request on lesson load | Browser measurements; small controlled sample, not field CWV claims |
| NF03 | Assistant p95 at most 15 seconds for the configured demo workload; hard request deadline 20 seconds | Timed 20-question minimum local/deployed evaluation; P99 informational until adequate sample |
| NF04 | 100% of displayed citation IDs belong to supplied, active passages; 100% deterministic quiz scoring on fixtures | Contract verification and content checks |
| NF05 | No raw conversations, audio, IDs or secrets in application persistence or telemetry | Data-flow and log inspection |
| NF06 | Core learning survives AI outage; latest known-good deployment/content can be restored within 15 minutes | Outage and rollback rehearsal |
| NF07 | Initial capacity target: 20 concurrent browsers and 1 AI request/second aggregate burst; no public availability SLA | Bounded smoke measurement before pilot; do not scale claims beyond this |
| NF08 | HTTPS; server-only provider keys; bounded inputs and calls; abuse/spend controls enforced before public access | Security acceptance and operator evidence |

No backend user database or conversation durability is promised. Content durability comes from Git plus private remote history; device progress is best effort and can be lost when browser storage is cleared.

## 6. Outcomes and release gates

| Measure | Proposed target | Interpretation |
| --- | --- | --- |
| Observed basic usability | At least 4 of 5 participants finish the core journey without facilitator navigation | Formative target; report actual n and assistance |
| Transfer understanding | Median paired improvement of at least one correct answer on a three-item parallel pre/post form | Directional only with a small sample; no population claim |
| Action comprehension | At least 4 of 5 identify one appropriate next step and one limitation | Coded against prepared rubric |
| Supported answer quality | At least 90% fully supported answers on the fixed evaluation set; zero critical fabricated entitlements, citations or unsafe action instructions | Critical failure blocks release even if aggregate target passes |
| Missing-fact / outside coverage | Every mandatory clarification case asks the missing fact; every unsupported case limits or declines | No model confidence score substitutes for evidence |
| Cost | Target at most US$0.05 per completed question, with an initial US$5/day application cap | Proposed spend limits, pending funding and measured token usage |

The preliminary demo can be **team-source-checked, legal review pending**, in controlled access, with fictional questions and a prominent label. Every assertion and key must still have a checked supporting passage. Public pilot requires qualified Philippine legal review, current-source verification, privacy notice/contact, deployed abuse controls and the acceptance gates. If review is unavailable, keep the deployment controlled and do not claim public readiness.

## 7. Assumptions and decisions

| ID | Decision / assumption | Owner role | Resolution |
| --- | --- | --- | --- |
| A01 | Working name Hakbang; naming clearance and permanent branding unvalidated | Product lead | Revisit before public branding |
| A02 | Primary users seniors and assisting family; broad rights vision retained | Product lead | Adopted coach recommendation; validate through discovery |
| A03 | Four students and one adviser required; actual names and ownership assignments not supplied | Team lead | Assign four delivery roles immediately |
| A04 | Qualified legal reviewer not secured; team checks do not equal professional legal review | Content steward | External dependency; public-pilot blocker |
| A05 | Next.js/TypeScript modular monolith, repository content, no database, server-side OpenAI adapter | Engineering lead | [Architecture](docs/ARCHITECTURE.md); pin actual versions at implementation |
| A06 | Hosting, provider account, credits, speech support and real connectivity not verified | Engineering lead | Spike before recording; no charges or deployment performed by this planning task |
| A07 | Topic and language demand, return use and institutional willingness to pay unknown | Research lead | [Validation plan](docs/VALIDATION_PLAN.md) |
| A08 | Performance, capacity and budget values above are planning limits | Engineering lead | Replace estimates with observed results; do not report targets as achieved |

## 8. Commercial and impact boundaries

The prototype is free to users. OSCA/LGUs and community organizations are possible pilot supporters; schools, labor groups and DOLE/PESO relate to later paths. No buyer, contract, partnership or revenue is confirmed. Interviews should examine staff time saved, content-review ownership and recurring operating costs before proposing institutional pricing. Never sell personal stories or make payment a condition for core prototype learning.

The concept aligns with learning and access-to-justice aims associated with SDGs 4 and 16. Alignment is positioning, not proof of measurable SDG impact or affiliation.

## 9. Exclusions and specification authority

No personalized legal representation, eligibility guarantees, automatic filing, diagnosis, medicine advice, emergency service, live legal web search, uploaded documents, public accounts, payment system, leaderboards or autonomous content publication. No generated graded questions or AI-generated competition deck/video.

[Delivery plan](docs/DELIVERY_PLAN.md) defines milestones, owners, deadline checklist and acceptance gates. [API contract](specs/openapi.json), [content schema](specs/content.schema.json), [AI specification](docs/AI_SPEC.md), [privacy/security](docs/PRIVACY_SECURITY.md) and [validation](docs/VALIDATION_PLAN.md) complete this baseline. Where earlier proposal material differs, this PRD and its versioned contracts take precedence. Changes to scope, grading or release boundaries require a recorded ADR and synchronized contracts.
