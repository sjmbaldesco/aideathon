# LawLo — Student Civic Literacy

**Know your rights. Learn by doing.**

LawLo is an education-focused app for Filipino high school and college students to learn civic rights interactively, practise applying principles to situations, and ask source-grounded questions by text or voice, with written and spoken answers. It gives legal information, not legal advice.

Required onboarding uses education level, civic familiarity and language preference to personalize the starting experience. Account signup is not required.

**Proposed for the finals:** civic literacy stays free, and schools pay for a campus kit that teaches students the rules that cover them, starting with the Safe Spaces Act (RA 11313) in the Rights at school topic. The price and the school side are untested. See the finals plan (`docs/FINALS_PLAN.md`, PR #18).

**Current stage: MVP under construction. Qualification is not yet confirmed.** See [current status](docs/CURRENT_STATE.md) for exactly what works today.

| File | Purpose |
| --- | --- |
| [Project brief](docs/PROJECT_BRIEF.md) | Problem, Target Users, AI-Powered Solution, Key Features, Expected Impact and Value Created |
| [Current status](docs/CURRENT_STATE.md) | What is built, what is not, and what is waiting on whom |
| [Architecture](docs/ARCHITECTURE.md) | How a question flows, what the model may and may not do, privacy |
| [Content guide](content/release/modules/README.md) | How to add a sourced module and record a review |
| [Competition guidelines](aideathon_guidelines.md) | Supplied submission requirements and schedule |
| [UI/UX mockups](design/README.md) | LawLo MVP screens, states and design tokens (Banig Pop) for the build |
| [Coach feedback](AIdeathon_Feedback.pdf) | Original feedback; the current brief governs the student-focused direction |

## Run it

Needs Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local   # then add GROQ_API_KEY to .env.local
npm run dev                  # http://localhost:3000
```

LawLo needs one key, and it is free: a Groq API key from <https://console.groq.com/keys> (no card). It powers Ask and the microphone. Read aloud uses the phone's own voice. The app also runs without the key: lessons and scoring work, Ask says it is unavailable, and the microphone is hidden. `.env.example` lists every setting. Keys go in `.env.local` locally and in the host's environment variables when deployed. Never commit them.

Three sourced modules exist as unchecked drafts (student fare, police questioning, harassment complaints at school). A local `npm run dev` serves them with their "AI-drafted" label. To also see the made-up sample lesson, which the app labels as not a real law:

```bash
LAWLO_SAMPLE_CONTENT=1 npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app locally |
| `npm test` | Run the unit tests |
| `npm run typecheck` | Check types |
| `npm run lint` | Lint |
| `npm run content:check` | Validate the content bundle |
| `npm run build` | Validate content, then build for production |
| `npm run eval:routing` | Run the fixed routing question set against the live model (needs a key; uses free quota) |

## Honest limits

- No lesson content has been source-checked by the team or reviewed by a lawyer. Until it is, the app labels it "AI-drafted. Team source check pending. Legal review pending."
- Ask, the microphone and read aloud have not been run against the live services or on real phones yet. The screens were checked in a phone-sized desktop browser with the AI replies mocked.
- The Filipino interface wording was drafted by AI and needs a native speaker's review.
- No measured impact, partnership, submission or qualification is claimed.
- The human team creates its own competition deck and video. Keep school IDs/COR, secrets and personal stories outside Git.
