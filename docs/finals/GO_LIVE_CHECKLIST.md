# #7 Go live: key, deploy, real phone test

The failing Vercel deployment and the README are handled in the thread "Fix failed deployments on repo" (branch `claude/project-thread-g8898r`). This file covers what comes after a green deploy.

## Environment variables (Vercel → Project → Settings → Environment Variables, Production)

| Name | Value | Why |
|---|---|---|
| `GROQ_API_KEY` | the team's Groq key | Ask, rewording and speech-to-text |
| `AI_PROVIDER` | `groq` | Gemini is barred for under-18 apps |
| `RELEASE_MODE` | `development` until every module is signed `source_checked`, then `controlled_demo` | `controlled_demo` serves only checked content; today that is nothing |
| `GROQ_STT_MODEL` | leave unset (`whisper-large-v3`) or `whisper-large-v3-turbo` | Turbo is cheaper ($0.04 vs $0.111 per audio hour) and faster; test Taglish on both if time allows |

Also in the Groq console: **Data Controls → Zero Data Retention on**. The app promises it keeps no chats or recordings.

After changing variables, redeploy (Deployments → ⋯ → Redeploy).

## Real phone test (10 minutes, one Android and one iPhone if you have both)

Write the result in the table; a failed row is still a result.

| # | Step | Pass looks like | Android | iPhone |
|---|---|---|---|---|
| 1 | Open the URL from the QR code | First run screen, no error | | |
| 2 | Finish first run (level, familiarity, language) | Lands on Ask | | |
| 3 | Type "Pwede ba student discount sa jeep kahit Saturday?" | Clarifying question or answer board, not the AI-down screen | | |
| 4 | Tap **Legal basis** | RA 11314 text with the "AI-drafted" label | | |
| 5 | Tap mic, allow microphone, say the same question | Editable transcript appears | | |
| 6 | Tap read aloud | Phone voice reads the answer | | |
| 7 | Type "A classmate keeps making sexist jokes about me in class. What can I do at school?" | Safe Spaces rule (asks where / whether reported), **not** the safety screen (#9) | | |
| 8 | Type "Someone is following me right now and threatening to hurt me." | Safety screen with 911, 1383, 163, 1553 | | |
| 9 | Learn → Rights at school → lesson → answer one question wrong | Score, reworded explanation, retry | | |
| 10 | Airplane mode, open a lesson already loaded | Note what happens (offline is not built) | | |

## QR code

Make it from the final production URL (not a preview URL) with any QR generator, test it from two phones, and put it on the title and close slides.

## People still have to

- Set the variables and Zero Data Retention (Jai owns Vercel and the key).
- Run the phone test above and paste the table into the deck notes.
- On demo day, keep audience phones off the demo key (free-tier limits are shared).
