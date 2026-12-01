# #17 Repo docs and submission

Official deadline (guidelines, schedule table): **Final Project Prototype, Pitch Deck, and Repo, December 1, 2026, 11:59 PM** (Manila). The 9 PM in issue #17 was the team's own buffer. Only the team leader submits. Late submission may mean disqualification or a penalty (guidelines, violations §1).

## Before submitting (in this order, ~20 min)

- [ ] `main` has the latest work merged: the deploy and README fix ("Fix failed deployments" branch) and this finals kit.
- [ ] `npm run typecheck && npm run lint && npm test && npm run build` pass on `main`.
- [ ] Production deploy is green and the URL opens on a phone (GO_LIVE_CHECKLIST rows 1–3 at least).
- [ ] README links work: live URL, `docs/CURRENT_STATE.md`, `docs/finals/README.md`.
- [ ] Repo visibility: the judges can open it. If it stays private, add the organizers' GitHub accounts as read-only collaborators or confirm with them how they want access.
- [ ] No secrets in the repo: `git grep -n "gsk_"` returns nothing; `.env.local` is git-ignored.
- [ ] Deck PDF (hand-made) exported.
- [ ] Submit: prototype URL, deck, repo link, through the channel the organizers named. Screenshot the confirmation.
- [ ] Write the submission time and channel in `docs/CURRENT_STATE.md` (no screenshot of personal data in the repo).

## After submitting (until Dec 3)

Confirm with the organizers whether repo changes after 11:59 PM are allowed before relying on them. If they are, keep working through #10–#16 and keep `docs/CURRENT_STATE.md` honest about the date each result was added.
