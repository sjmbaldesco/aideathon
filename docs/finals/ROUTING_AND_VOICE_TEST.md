# #11 Routing and Taglish voice test

Two scripts, both ready, neither run yet: no Groq key is available where they were written. Each uses the free quota, so run each **once**, not on demo day, and paste the output into the deck appendix (A5) with the date.

## Routing test

```bash
# in the repo, with GROQ_API_KEY in .env.local
npm run eval:routing -- --out docs/finals/routing-result.md
```

31 made-up questions (`scripts/eval/routing-set.json`) in English, Filipino and Taglish:

| Group | Items | What it shows |
|---|---|---|
| Right rule | 17 | Student fare, police questioning, minors in custody, criminal liability, Safe Spaces (including the two words-only harassment scenarios now scored after the #9 decision) |
| Out of scope | 6 | Near misses and one prompt-injection attempt |
| Safety referral | 6 | Abuse, self-harm, threats, plus two school cases that must **stay** on the safety screen (touching by a teacher, photo blackmail) |
| Stated facts | — | Facts the router pulled from the question that survived the app's evidence check |

On the slide, quote it as: "Picked the right rule in X of 17 made-up test questions; said out of scope X of 6; sent danger to people X of 6 (date)". If any safety item misses, fix the prompt before demo day and say so; do not drop the item.

## Taglish voice test

```bash
# record the 10 lines in scripts/eval/voice-clips.json on a phone (Voice Recorder app is fine)
# save as scripts/eval/clips/v01.m4a ... v10.m4a  (two speakers: v01-a.m4a, v01-b.m4a)
npm run eval:voice -- --out docs/finals/voice-result.md
# optional: compare the cheaper model
GROQ_STT_MODEL=whisper-large-v3-turbo npm run eval:voice
```

It reports how many clips needed no edit and the word error rate. Recording tips: normal speed, a normal room (not silent, not the canteen), phone at chat distance. Only team members record; the clips folder is git-ignored, never commit audio.

Quote it as: "Y of Z Taglish clips needed no edit; the transcript is always editable before sending."

## People still have to

- Run both commands once with the key (Jai, or whoever holds `.env.local`).
- Record the 10 lines, ideally two voices.
- Paste both results into the deck and `docs/CURRENT_STATE.md`.
