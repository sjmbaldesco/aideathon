<h1 align = "center">𐔌 .⋮ LawLo  .ᐟ  ֹ   ₊ ꒱</h1>
<h3 align = "center">Know your rights. Learn by doing.</h3>
<p align = "center">
<b>BatStateU Tech Connect SYNC AIdeathon</b> <br/>
Team Cloud9 <br/>
Jairus Macabuhay (<a href="https://github.com/sjmbaldesco">sjmbaldesco</a>) <br/>
Jeush (<a href="https://github.com/jeushdev">jeushdev</a>)
</p>

<!-- Live demo: add the deployed link here once hosting is confirmed. -->

## ‧₊˚ ┊ Overview
LawLo helps Filipino high school and college students understand the civic rights that apply to them, practise using those rights in everyday situations, and ask questions by text or voice.
<br/><br/>
A student can know a right exists and still freeze on a jeepney, at a checkpoint or in a school office. LawLo targets that gap between recalling a rule and applying it. Every answer is tied to a source passage, and LawLo gives **legal information, not legal advice**. The evidence and the assumptions we still need to validate are in the [project brief](docs/PROJECT_BRIEF.md).
<br/>
### Users can:
📚 Learn a topic through a short, sourced lesson<br/>
🎯 Practise on realistic situations, with a retry after every wrong answer<br/>
🎙️ Ask a question by typing or speaking<br/>
📖 Read the exact legal passage behind any answer<br/>
🔊 Have an answer read aloud

### Privacy
🔒 No accounts. Questions, transcripts and audio are used for one reply and are never stored or logged. Preferences stay on your device.

## ‧₊˚ ┊ Project Structure
```
📂 aideathon/
├── 📂 src/            app routes, screens, components and the engine
│   ├── 📂 app/        Next.js routes and API endpoints
│   ├── 📂 screens/    Ask, Learn, Library, Settings, onboarding
│   ├── 📂 components/ shell, icons and shared UI
│   └── 📂 lib/        assistant, content, providers, quiz, server, ui
├── 📂 content/        sourced legal modules (JSON) and a made-up sample bundle
├── 📂 design/         approved "Banig Pop" mockups, tokens and fonts
├── 📂 docs/           brief, architecture, status, finals kit
│   ├── 📂 competition/  the supplied rules and coach feedback
│   ├── 📂 finals/       go-live, tests, business and demo kits
│   ├── 📂 pitch/        deck outline and brand sheet
│   └── 📂 history/      hand-off and polish log
├── 📂 scripts/
│   ├── 📂 content/    content check and source-check tools
│   └── 📂 eval/       routing and voice tests with their data
├── 📂 tests/          unit tests
└── 📂 public/         static art
```
- `src/lib/assistant/` - Routes a question to a prepared rule and rewords reviewed text.
- `src/lib/content/` - Content schema, validation and the release modes.
- `src/lib/quiz/` - Scoring from prepared answer keys.
- `content/release/modules/` - One JSON file per legal module ([content guide](content/release/modules/README.md)).

### How to Run the Program
Needs Node.js 22 or newer.
```bash
npm install
cp .env.example .env.local   # then add GROQ_API_KEY
npm run dev                  # http://localhost:3000
```
The only key LawLo needs is a free Groq API key from <https://console.groq.com/keys> (no card). It powers Ask and the microphone. Without it, lessons and scoring still work, Ask says it is unavailable, and the microphone is hidden. Keys go in `.env.local` locally and in the host's environment variables when deployed. Never commit them.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app locally |
| `npm test` | Run the unit tests |
| `npm run typecheck` | Check types |
| `npm run lint` | Lint |
| `npm run content:check` | Validate the content bundle |
| `npm run build` | Validate content, then build for production |
| `npm run eval:routing` | Run the fixed routing question set against the live model (needs a key, uses free quota) |
| `npm run eval:voice` | Score recorded voice clips against the lines that were read |

## ‧₊˚ ┊ Features
1. **Learn.** Pick a topic, read a short sourced lesson, then practise on realistic situations. Wrong answers get an explanation of the missed rule and a retry.
2. **Ask.** Type or speak a question. LawLo asks for missing facts, then shows the matching prepared rule with its exact legal passage and next steps.
3. **Library.** Search the laws and lessons, and read each exact passage with its review record.
4. **Settings.** Language (English, Filipino, Taglish), text size and reading level.
5. **Onboarding.** Education level, civic familiarity and language, so explanations start at the right level.
6. **Safety screen.** Questions about abuse, violence or threats go to a fixed referral screen instead of an AI answer.

### Topics in this build
| Topic | Module | Source |
| --- | --- | --- |
| Getting around | Student fare discount | RA 11314 |
| Talking with authorities | Police questioning | 1987 Constitution Art. III Sec. 12, RA 7438, RA 9344 as amended by RA 10630 |
| Rights at school | Harassment complaints at school (the first "campus kit" module) | RA 11313 Secs. 21, 22, 32 |

## ‧₊˚ ┊ How the AI Is Used
The AI helps people reach the law. It does not write the law.

### 🧑‍⚖️ People write the law content
Modules are JSON files, each passage copied exactly from an official source and checked against a hash.

### 🧭 The model has two jobs
It routes a question to a prepared rule, and it rewords reviewed text into plainer language. It runs on Groq's free tier, and speech-to-text uses Whisper.

### 🧮 Scores never come from the model
Scoring comes from prepared answer keys.

### 🔎 Every answer shows its source
The exact passage and its review status appear with each answer.

Details are in [Architecture](docs/ARCHITECTURE.md).

### Release modes
`RELEASE_MODE` controls what the app serves:

| Mode | Serves |
| --- | --- |
| `development` (local default) | The AI-drafted modules, each labelled as unchecked. |
| `controlled_demo` (production default) | Only content that is source-checked and legally reviewed. |
| `public_pilot` | Only legally reviewed content. |

To also see a made-up sample lesson (labelled "not a real law"), run `LAWLO_SAMPLE_CONTENT=1 npm run dev`.

## ‧₊˚ ┊ Honest Limits
We would rather be clear about what is not done than overclaim.

- **No lesson content has been checked against the official sources by the team or reviewed by a Philippine lawyer.** The app labels it "AI-drafted. Team source check pending. Legal review pending." This is not legal advice and is not ready for a public pilot.
- **Quotes come from lawphil.net** because the official gazette and Supreme Court e-library refused our automated fetch.
- The **Filipino wording was drafted by AI** and needs a native speaker's review.
- The screens were checked in a phone-sized desktop browser. **Voice input and read aloud have not been tested on real phones.**
- No measured impact, partnership or school pilot exists. The **school-paid campus kit is a proposal**, and its price is untested ([finals plan](docs/FINALS_PLAN.md)).

More detail: [Current status](docs/CURRENT_STATE.md).

## ‧₊˚ ┊ Tech Stack
Next.js (App Router) and TypeScript, Tailwind CSS, Zod for content schemas, Vitest for tests. Groq for routing, rewording and speech-to-text. No database. Meant for Vercel.

## ‧₊˚ ┊ Documents
| Document | What it covers |
| --- | --- |
| [Project brief](docs/PROJECT_BRIEF.md) | Problem, users, AI-powered solution, features, impact and value |
| [Architecture](docs/ARCHITECTURE.md) | How a question flows, what the model may and may not do, privacy |
| [Current status](docs/CURRENT_STATE.md) | What is built, what is not, what is waiting |
| [Finals plan](docs/FINALS_PLAN.md) | The campus kit direction and business model |
| [Finals kit](docs/finals/README.md) | Go-live checklist, tests, interviews, demo script and Q&A |
| [Content guide](content/release/modules/README.md) | How to add a sourced module and record a review |
| [Design](design/README.md) | Mockups, states and design tokens |
| [All docs](docs/README.md) | Index of everything under `docs/` |
| [Competition guidelines](docs/competition/aideathon_guidelines.md) | The supplied submission rules |

## ‧₊˚ ┊ Contributors

<table>
<tr>
    <th> &nbsp; </th>
    <th> Name </th>
    <th> Role </th>
</tr>
<tr>
    <td><img src="https://github.com/sjmbaldesco.png?size=100" width="100" height="100"> </td>
    <td><strong>Jairus Macabuhay</strong> <br/>
    <a href="https://github.com/sjmbaldesco" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white" alt="sjmbaldesco's GitHub">
        </a>
    </td>
    <td>Repository owner, hosting and deployment</td>
</tr>
<tr>
    <td><img src="https://github.com/jeushdev.png?size=100" width="100" height="100"> </td>
    <td><strong>Jeush</strong> <br/>
    <a href="https://github.com/jeushdev" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-%23121011.svg?logo=github&logoColor=white" alt="jeushdev's GitHub">
        </a>
    </td>
    <td>App build, design polish and hand-off</td>
</tr>
</table>

##  ‧₊˚ ┊ Acknowledgment
Built for the BatStateU Tech Connect SYNC AIdeathon. Thank you to the organizers and coaches for the guidelines and feedback, and to the students and school staff who will help us test LawLo.

---
<small>
<b>DISCLAIMER</b><br/>
LawLo gives legal information, not legal advice, and is not a substitute for a lawyer. Lesson content is still pending team source check and legal review. Keep school IDs, secrets and personal stories out of Git.</small>
