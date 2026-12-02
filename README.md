<h1 align = "center">𐔌 .⋮ LawLo  .ᐟ  ֹ   ₊ ꒱</h1>
<h3 align = "center">Know your rights. Learn by doing.</h3>
<p align = "center">
LawLo helps Filipino high school and college students understand the civic rights that apply to them, practise using those rights in everyday situations, and ask questions by text or voice. Every answer is tied to a source passage. LawLo gives legal information, not legal advice.
</p>

<!-- Live demo: add the deployed link here once hosting is confirmed. -->

<p align = "center">
🏆 Built for the <b>BatStateU Tech Connect SYNC AIdeathon</b> as an education-focused civic literacy app.
</p>

---

## ‧₊˚ ┊ The Problem
A student can know a right exists and still not know what to do when it comes up on a jeepney, at a checkpoint or in a school office. LawLo targets that gap between recalling a rule and applying it. See the [project brief](docs/PROJECT_BRIEF.md) for the evidence and the assumptions we still need to validate.

---

## ‧₊˚ ┊ What You Can Do

| | |
| --- | --- |
| 📚 **Learn** | Pick a topic, read a short sourced lesson, then practise on realistic situations. Wrong answers get an explanation of the missed rule and a retry. |
| 🎙️ **Ask** | Type or speak a question. LawLo asks for missing facts, then shows the matching prepared rule with its exact legal passage and next steps. It can also read the answer aloud. |
| 📖 **Library** | Search the laws and lessons, and read each exact passage with its review record. |
| ⚙️ **Settings** | Language (English, Filipino, Taglish), text size and reading level. |

Onboarding asks for education level, civic familiarity and language so explanations start at the right level. There are no accounts.

### 🗂️ Topics in This Build

| Topic | Module | Source |
| --- | --- | --- |
| 🚌 Getting around | Student fare discount | RA 11314 |
| 👮 Talking with authorities | Police questioning | 1987 Constitution Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630 |
| 🏫 Rights at school | Harassment complaints at school (the first "campus kit" module) | RA 11313 Secs. 21, 22, 32 |

---

## ‧₊˚ ┊ How the AI Is Used
The AI helps people reach the law. It does not write the law.

- ✍🏻 **People write and review all legal content.** Modules are JSON files in [`content/release/modules/`](content/release/modules/README.md), each passage copied exactly from an official source and checked against a hash.
- 🧭 **The model only does two jobs:** route a question to a prepared rule, and reword reviewed text into plainer language. It runs on Groq's free tier (speech-to-text uses Whisper).
- 🧮 **Scores come from prepared answer keys,** never from the model.
- 🔎 **Every answer shows its source passage and its review status.**
- 🔒 **No accounts, and nothing about your questions is kept.** Questions, transcripts and audio are used for one reply and are not stored or logged. Preferences stay on your device. Groq processes each question to produce the reply.
- 🚨 **Safety questions** (abuse, violence, threats) go to a fixed referral screen instead of an AI answer.

Details are in [Architecture](docs/ARCHITECTURE.md).

---

## ‧₊˚ ┊ Honest Limits
We would rather be clear about what is not done than overclaim.

- ⚠️ **No lesson content has been checked against the official sources by the team or reviewed by a Philippine lawyer.** The app labels it "AI-drafted. Team source check pending. Legal review pending." This is not legal advice and is not ready for a public pilot.
- 🌐 **Quotes come from lawphil.net** because the official gazette and Supreme Court e-library refused our automated fetch.
- 🇵🇭 The **Filipino wording was drafted by AI** and needs a native speaker's review.
- 📱 The screens were checked in a phone-sized desktop browser. **Voice input and read aloud have not been tested on real phones.**
- 🧪 No measured impact, partnership or school pilot exists. The **school-paid campus kit is a proposal**, and its price is untested ([finals plan](docs/FINALS_PLAN.md)).

More detail: [Current status](docs/CURRENT_STATE.md).

---

## ‧₊˚ ┊ Run It Locally
Needs Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then add GROQ_API_KEY
npm run dev                  # http://localhost:3000
```

The only key LawLo needs is a free Groq API key from <https://console.groq.com/keys> (no card). It powers Ask and the microphone. Without it, lessons and scoring still work, Ask says it is unavailable, and the microphone is hidden. Keys go in `.env.local` locally and in the host's environment variables when deployed. Never commit them.

### 🚦 Release Modes

`RELEASE_MODE` controls what the app serves:

| Mode | Serves |
| --- | --- |
| `development` (local default) | The AI-drafted modules, each labelled as unchecked. |
| `controlled_demo` (production default) | Only content that is source-checked and legally reviewed. |
| `public_pilot` | Only legally reviewed content. |

To also see a made-up sample lesson (labelled "not a real law"), run `LAWLO_SAMPLE_CONTENT=1 npm run dev`.

### 🛠️ Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app locally |
| `npm test` | Run the unit tests |
| `npm run typecheck` | Check types |
| `npm run lint` | Lint |
| `npm run content:check` | Validate the content bundle |
| `npm run build` | Validate content, then build for production |
| `npm run eval:routing` | Run the fixed routing question set against the live model (needs a key, uses free quota) |

---

## ‧₊˚ ┊ Tech Stack
Next.js (App Router) and TypeScript, Tailwind CSS, Zod for content schemas, Vitest for tests. No database. Meant for Vercel.

```
📂 content/   sourced legal modules (JSON) and a made-up sample bundle
📂 design/    approved "Banig Pop" mockups, tokens and fonts
📂 docs/      brief, architecture, status, finals plan, competition files
📂 scripts/   content check (content/) and routing and voice evaluation (eval/)
📂 src/       app routes, screens, components and the engine (assistant, content, providers, quiz)
📂 tests/     unit tests
```

---

## ‧₊˚ ┊ More Documents

| Document | What it covers |
| --- | --- |
| [Project brief](docs/PROJECT_BRIEF.md) | Problem, users, AI-powered solution, features, impact and value |
| [Architecture](docs/ARCHITECTURE.md) | How a question flows, what the model may and may not do, privacy |
| [Current status](docs/CURRENT_STATE.md) | What is built, what is not, what is waiting |
| [Content guide](content/release/modules/README.md) | How to add a sourced module and record a review |
| [Design](design/README.md) | Mockups, states and design tokens |
| [Finals plan](docs/FINALS_PLAN.md) | The campus kit direction and business model |
| [Competition guidelines](docs/competition/aideathon_guidelines.md) | The supplied submission rules |
| [All docs](docs/README.md) | Index of everything under `docs/` |

---

<small>
Keep school IDs, secrets and personal stories out of Git.<br/>
<b>DISCLAIMER</b>: LawLo gives legal information, not legal advice, and is not a substitute for a lawyer.</small>
