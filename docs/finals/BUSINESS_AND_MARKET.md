# #14 Business model and market slide content

Builds on `docs/FINALS_PLAN.md` §5. The change: the AI cost is recomputed from **Groq's own pricing pages** (checked December 1, 2026), which are higher than the third-party listings the plan used.

## Model (one line)

Students use LawLo free. Schools pay a yearly campus license, **₱30 per student (untested assumption; test in #13)**. A 3,000-student college pays ₱90,000 a year.

## Cost to serve one 3,000-student college for a year

| Cost | Estimate | Basis |
|---|---|---|
| AI routing | ~₱13,300 | 30 questions per student; up to 3 routing calls each at ~1,500 in / 500 out tokens on `openai/gpt-oss-120b` at **$0.33 in / $0.71 out per million** ([Groq model page](https://console.groq.com/docs/model/openai/gpt-oss-120b)) |
| AI rewording | ~₱3,700 | One call per answer on `gpt-oss-20b`, priced here at the 120b rate as an upper bound |
| Voice | ~₱2,400 (~₱900 on turbo) | 15 s per question on `whisper-large-v3` at $0.111 per audio hour; `whisper-large-v3-turbo` is $0.04 ([Groq](https://console.groq.com/docs/model/whisper-large-v3-turbo)) |
| **AI total** | **~₱19,400 (about ₱6.50 per student)** | ₱58 per dollar; worst case, every question by voice and with three routing calls |
| Hosting | ~₱14,000 | Vercel Pro about $20/month (check vercel.com/pricing) |
| Content writing and legal review | not priced | Biggest unknown: a lawyer's review per module |
| Support, sales | not priced | |

So AI plus hosting is about ₱33,400 of ₱90,000 for that college before content, review and people. Say on Q&A that legal review is the cost that scales with modules, not with students.

Note for the deck: `docs/pitch/PITCH_DECK_OUTLINE.md` slide 9 previously said "about ₱5 per student" from the lower third-party prices. It now says about ₱6.50.

## Market (reach, not revenue)

- **4.79 million** higher-education students as of Dec 31, 2023: 2.466M in private HEIs, 2.324M in SUCs ([Malaya, citing CHED](https://malaya.com.ph/news/women-enrolled-in-masters-programs-outnumber-men-7-to-3-ched)). CHED's own nationwide dataset was not reachable; GMA reports CHED oversees "5.2 million" students with a different scope ([GMA](https://www.gmanetwork.com/news/topstories/nation/957206/2-3-million-filipino-students-benefit-from-free-college-ched/story)). Use 4.79M with the Malaya citation, or say "nearly 5 million".
- **First target:** private colleges (2.47M students, faster buying). Start with a few in Batangas `[TEAM TO FILL: which, after #13]`.
- **Why schools must care:** RA 11313 Sec. 22 makes school heads disseminate the Act, run prevention measures and create a CODI; Sec. 23 sets penalties for not doing so. LawLo helps do the dissemination duty well; it does **not** make a school compliant.

## Competitors (from the plan, keep)

Handbook chatbots (Ateneo prototype, UPOU's LOURA, Sprout Concierge), generic chatbots, seminars and posting. LawLo's difference: prepared rules with exact law text, clarifying questions before answering, scored practice, and a hard hand-off to people for danger.

## People still have to

- Confirm or change ₱30 after the staff interviews; write what they said.
- Pick the first-target colleges.
- Redraw the business and market slides by hand (guideline 4.5).
