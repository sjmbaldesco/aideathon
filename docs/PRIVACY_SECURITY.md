# Privacy, security and operating policy

Version 1.1 · November 9, 2026 · Required controls, not compliance certification

## 1. Data minimization and notice

Primary learners are Filipino elementary, high school and college students, including minors. Learning requires no name, school ID, account, age proof, identification number, contact, exact address or uploaded document. An optional elementary/high-school/college reading-level selector is a preference, not a request for age, school, classroom or enrollment details. Ask accepts a short question; encourage fictional/general facts and warn against names, IDs, prescriptions and detailed private stories. Ask only rule-relevant facts using non-identifying choices where possible: one or two short material questions total across no more than two rounds, then state any remaining limit. Do not request an identifiable account of a dispute to produce an educational answer.

Before first AI send explain in plain language that the question and bounded prior turns go to the application server and AI provider to prepare a response. Core learning remains available without sending. The UI must accurately name the actual provider, processing purpose, retention limitations and operator privacy contact before pilot. Label outputs “Legal information, not legal advice” and explain that complex or serious disputes need qualified human help, including PAO or IBP where appropriate. Provide student-readable Filipino/English notices and a simple explanation on request; Taglish assistance must preserve their meaning. Provider and infrastructure processing require an operator review against [RA 10173](https://privacy.gov.ph/data-privacy-act/); a notice or disclaimer alone does not establish compliance.

Do not promise full anonymity or zero vendor retention. [OpenAI's data-control documentation](https://developers.openai.com/api/docs/guides/your-data) distinguishes application state, abuse monitoring and account-specific controls. Recheck the chosen account's actual policy before launch. No student IDs/COR, interview consent records or participant stories enter this repository, including its private remote.

## 2. Data lifecycle

| Data | Location / retention | Deletion / control |
| --- | --- | --- |
| Question, clarification facts, model answer | Browser page memory and request processing only; never local/session storage, database or application logs | Clear/new question/reload removes app copy; outbound vendor processing cannot be retroactively undone by reset |
| Lesson progress/preferences, including optional language/reading level | Device local storage only after opt-in; retain until reset/browser removal; show last update | Clear-data control deletes Hakbang-owned keys and current page state |
| Microphone audio | P1 speech implementation only after vendor/browser processing disclosure; app does not record/upload an audio file | Stop/cancel immediately; do not claim on-device processing unless verified |
| Speech transcript | Editable page memory; not sent to assistant until explicit Send | Cancel/reset removes it |
| Quota/network keys | HMAC-pseudonymized shared counter store; at most 24-hour TTL | Automatic expiry; never log key or raw IP |
| Budget/aggregate metrics | Global counters; non-content metrics, proposed retention 7 days | Scheduled expiry/provider configuration verified by operator |
| Infrastructure access/security logs | Host/provider controlled | Document actual collection, access and retention before pilot; disable body capture |
| Reviewed content/audit history | Private Git repository; permanent version history | No personal user information permitted; suspend erroneous content and publish corrected version |
| Research consent and observations | Team-controlled restricted research folder outside repo; 30-day raw-note deletion target | Participant withdrawal handled by research lead; consented anonymized aggregates may remain |

Tab closure/reload is not a secure deletion guarantee for operating-system/browser internals. The product promises no application conversation persistence, not forensic erasure. Storage blocked or quota exceeded means memory-only use with an explanatory message.

## 3. Actors and authorization

Learners access public educational content and the bounded API. School/LGU distribution does not introduce teacher dashboards, identifiable class rosters, student tracking or account provisioning in P0. Before involving minors in research or a public pilot, the operator and institution must establish appropriate guardian consent/learner assent, supervision and safeguarding procedures; do not imply that a browser notice alone authorizes participation. Keep consent records outside Git and separate from anonymized observations. Authors edit through private Git access; content steward checks sources; qualified reviewer approves legal meaning; engineering releases checked bundles. No browser-provided role or URL flag changes review eligibility. Private/protected demonstration access covers both pages and API until public-pilot gates pass.

Only the operator controls provider and counter secrets. Use individual team GitHub access, least-privilege deployment accounts and host-provided secret management. Never place secrets in source, static bundles, client-prefixed settings, screenshots or example payloads. A private repo does not make committed secrets safe.

## 4. Threat and failure register

| Threat | Mitigation / acceptance |
| --- | --- |
| User/source prompt injection | Treat text as data; no tools/web, no ingestion endpoint, allowlisted rule IDs and actions, output validation; adversarial evaluation required |
| Citation spoofing / outdated answer | Registry-resolved HTTPS links/excerpts, exact locators, dependency suspension and review expiry; human entailment review |
| Provider key theft or AI cost abuse | Server-only key, bounded request/token/call count, same-origin checks, shared network/global limits and worst-case cost reservation |
| XSS / unsafe links | Render plain text or sanitized authored Markdown; no arbitrary HTML; disallow model URLs; `noopener` for external links; deployment CSP and secure headers |
| IDOR / draft exposure | Public IDs do not confer edit rights; server uses active release only; unpublished bundles not emitted to clients; no admin API |
| Sensitive-data leak via logs | Whitelisted metadata projection; no body logging/session replay; inspect error reporting, vendor access logs and traces |
| Corrupt local progress / forged quiz results | Validate local schema and bounds; reset invalid state; no high-stakes certification or external reward relies on client scores |
| Counter outage / deployment reset | Fail closed for paid AI, shared atomic TTL counters persist across deploys; lessons remain usable |
| Supply-chain/source-file risks | Lockfile, reviewed dependencies, offline extraction and license attribution; no executable embedded source content |

Use TLS, content security policy, anti-framing protection, strict content type, restrictive referrer policy and no-store on assistant responses. Avoid caching sensitive POST bodies at application, CDN or proxy layers. Add a noindex policy for controlled previews; noindex is not access control.

## 5. Incident response

For wrong legal information: disable affected rules/lessons, stop recording/demo of those claims, preserve a non-personal incident summary, get content/legal review, redeploy corrected version and reevaluate affected cases. For leaked credentials: disable AI if needed, revoke/rotate the secret, inspect access and billing, remove exposure through the host's documented process, and notify the accountable operator. Do not rewrite Git history or erase evidence without a separate considered response.

For unintended personal-data capture: restrict affected logs/access, involve the accountable operator promptly, assess scope and applicable obligations, and update notice/configuration. Do not invent a legal notification deadline in the product. Restore service only after the cause is addressed and the relevant acceptance checks pass.

## 6. Human review and referrals

Mark team source checks and qualified legal review separately, using “team-source-checked, legal review planned/pending” until qualified Philippine legal review is actually recorded. General information cannot promise a successful claim, lawyer-client relationship or guaranteed PAO/IBP acceptance. Use reviewed official directory links and prompt users to confirm current eligibility/procedure with the office. A minor can be offered a safe, trusted adult or appropriate institutional support alongside reviewed referrals; never instruct a child to confront a respondent or disclose a sensitive story publicly. No automated contact, complaint filing, document submission or outreach occurs in P0.
