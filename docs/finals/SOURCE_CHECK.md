# #10 Source check: passages and hotlines

## What a machine checked (December 1, 2026)

`python3 scripts/content/source-check.py` downloads each lawphil.net page, strips the HTML and checks that every passage in `content/release/modules/` appears on the page word for word, and that its stored `sha256` matches its text.

**Result: 52 of 52 passages match their lawphil.net page exactly and all hashes are correct.** One passage (`ra10630-s7-22-assessment`) matches once the amending Act's opening quotation marks are ignored; the modules README says to drop those by design.

This is an aid, not the source check. It proves the quotes were not paraphrased or invented. It does not prove the right section was quoted, that the locator is right, that the rule's conclusion follows from the passage, or that lawphil.net matches the Official Gazette. A person still has to read them.

## Hotlines on the safety screen (`content/release/base.json`)

| Number | Who runs it | Public source found |
|---|---|---|
| 911 | Emergency 911 National Office (DILG); national number under EO 56 (2018) | [Inquirer](https://newsinfo.inquirer.net/996682/eo-makes-911-countrys-emergency-hotline-number), [DILG CALABARZON, 2026](https://calabarzon.dilg.gov.ph/911-becomes-filipinos-lifeline-as-emergency-calls-top-5-2-million-in-early-2026/) |
| 1383 | Makabata Helpline, Council for the Welfare of Children | [CWC](https://cwc.gov.ph/pldt-and-smart-communications-inc-supported-the-recent-launch-of-the-makabata-helpline-1383-spearheaded-by-the-council-for-the-welfare-of-children/5510/), [PIA, 2023](https://mirror.pia.gov.ph/news/2023/09/22/cwc-reminds-public-of-makabata-helpline-1383) |
| 163 | Bantay Bata 163, ABS-CBN Lingkod Kapamilya Foundation | [Child Helpline International](https://childhelplineinternational.org/philippines-bantay-bata-163/); some services were cut in Aug 2020 ([Wikipedia](https://en.wikipedia.org/wiki/Bantay_Bata)) |
| 1553 | NCMH Crisis Hotline (DOH), 24/7 | [PNA](https://alpha.pna.gov.ph/articles/1068742), [DepEd Lusog-Isip](https://lusog-isip.deped.gov.ph/?p=936) |

All four numbers are still published as working. Nobody has called them. Bantay Bata 163 is the weakest: it was scaled down in 2020, so a teammate should call it (or message its Facebook page) before demo day. If it does not answer, remove that action from `base.json` rather than keep a dead number on a safety screen.

## How a teammate signs the check

1. Open each module file in `content/release/modules/` next to its lawphil.net page (the `url` in `sources`).
2. For every passage: same words, right section (`locator`). For every rule branch, lesson and question: the conclusion follows from the passages it cites. Fix anything wrong before signing.
3. Check the four hotlines above (call 163 at least).
4. Sign, one command per file you actually read:

```bash
python3 scripts/content/mark-source-checked.py --by "Full Name" content/release/modules/student-fare.json
python3 scripts/content/mark-source-checked.py --by "Full Name" content/release/modules/safe-spaces-school.json
python3 scripts/content/mark-source-checked.py --by "Full Name" content/release/modules/police-questioning.json
python3 scripts/content/mark-source-checked.py --by "Full Name" content/release/base.json   # hotlines
npm run content:check
```

It sets `source_checked` with the name and today's date; it never sets `legal_reviewed`. Once every file is signed, production can switch to `RELEASE_MODE=controlled_demo` and the label changes from "AI-drafted" to "Source checked".

## People still have to

- Read and sign (above). The demo needs at least `student-fare.json`, `safe-spaces-school.json` and `base.json`.
- Call Bantay Bata 163.
- Fill the deck: "Source checked by `[TEAM TO FILL]` on `[TEAM TO FILL]`. Lawyer review planned."

## Full machine report

Passages checked: 52. Exact match and hash OK: 52.

| Module | Passage | Locator | Found on page | Hash OK |
|---|---|---|---|---|
| police-questioning.json | `const-12-1` | Art. III, Sec. 12(1) | yes | yes |
| police-questioning.json | `const-12-2` | Art. III, Sec. 12(2) | yes | yes |
| police-questioning.json | `const-12-3` | Art. III, Sec. 12(3) | yes | yes |
| police-questioning.json | `ra7438-2a` | Sec. 2(a) | yes | yes |
| police-questioning.json | `ra7438-2b` | Sec. 2(b) | yes | yes |
| police-questioning.json | `ra7438-2c` | Sec. 2(c) | yes | yes |
| police-questioning.json | `ra7438-2d` | Sec. 2(d) | yes | yes |
| police-questioning.json | `ra7438-2e` | Sec. 2(e) | yes | yes |
| police-questioning.json | `ra7438-2-invitation` | Sec. 2, last paragraph | yes | yes |
| police-questioning.json | `ra7438-3-no-lawyer` | Sec. 3, last paragraph | yes | yes |
| police-questioning.json | `ra9344-s4-child` | Sec. 4, definition of "Child" | yes | yes |
| police-questioning.json | `ra9344-s4-leo` | Sec. 4, definition of "Law Enforcement Officer" | yes | yes |
| police-questioning.json | `ra9344-s5d` | Sec. 5(d) | yes | yes |
| police-questioning.json | `ra9344-s7` | Sec. 7, first paragraph | yes | yes |
| police-questioning.json | `ra9344-s21a` | Sec. 21(a) | yes | yes |
| police-questioning.json | `ra9344-s21b` | Sec. 21(b) | yes | yes |
| police-questioning.json | `ra9344-s21i` | Sec. 21(i) | yes | yes |
| police-questioning.json | `ra9344-s21m` | Sec. 21(m) | yes | yes |
| police-questioning.json | `ra9344-s21-last` | Sec. 21, last paragraph | yes | yes |
| police-questioning.json | `ra10630-s3-p1` | Sec. 3 (amending Sec. 6 of RA 9344), first paragraph | yes | yes |
| police-questioning.json | `ra10630-s3-p3` | Sec. 3 (amending Sec. 6 of RA 9344), third paragraph | yes | yes |
| police-questioning.json | `ra10630-s3-p4` | Sec. 3 (amending Sec. 6 of RA 9344), fourth paragraph | yes | yes |
| police-questioning.json | `ra10630-s6-20` | Sec. 6 (amending Sec. 20 of RA 9344), first paragraph | yes | yes |
| police-questioning.json | `ra10630-s6-20a` | Sec. 6 (adding Sec. 20-A to RA 9344), first paragraph | yes | yes |
| police-questioning.json | `ra10630-s7-22` | Sec. 7 (amending Sec. 22 of RA 9344), second paragraph | yes | yes |
| police-questioning.json | `ra10630-s7-22-assessment` | Sec. 7 (amending Sec. 22 of RA 9344), third paragraph with items (a) and (b) | yes, except the amending Act's quote marks (dropped by design) | yes |
| safe-spaces-school.json | `ss-s21-officer` | Sec. 21, first paragraph | yes | yes |
| safe-spaces-school.json | `ss-s21-grievance` | Sec. 21, second paragraph, first sentence | yes | yes |
| safe-spaces-school.json | `ss-s21-without-complaint` | Sec. 21, second paragraph, second sentence | yes | yes |
| safe-spaces-school.json | `ss-s21-hostile` | Sec. 21, second paragraph, third sentence | yes | yes |
| safe-spaces-school.json | `ss-s21-codi` | Sec. 21, fourth paragraph | yes | yes |
| safe-spaces-school.json | `ss-s22-a` | Sec. 22(a) | yes | yes |
| safe-spaces-school.json | `ss-s22-b` | Sec. 22(b) | yes | yes |
| safe-spaces-school.json | `ss-s22-c` | Sec. 22(c), opening | yes | yes |
| safe-spaces-school.json | `ss-s22-c5` | Sec. 22(c)(5) | yes | yes |
| safe-spaces-school.json | `ss-s22-c6` | Sec. 22(c)(6) | yes | yes |
| safe-spaces-school.json | `ss-s22-c7` | Sec. 22(c)(7) | yes | yes |
| safe-spaces-school.json | `ss-s22-c8` | Sec. 22(c)(8) | yes | yes |
| safe-spaces-school.json | `ss-s22-d` | Sec. 22(d), opening | yes | yes |
| safe-spaces-school.json | `ss-s22-d1` | Sec. 22(d)(1) | yes | yes |
| safe-spaces-school.json | `ss-s22-d2` | Sec. 22(d)(2) | yes | yes |
| safe-spaces-school.json | `ss-s32` | Sec. 32, first sentence | yes | yes |
| student-fare.json | `fare-s3a` | Sec. 3(a) | yes | yes |
| student-fare.json | `fare-s4-coverage` | Sec. 4, first sentence | yes | yes |
| student-fare.json | `fare-s4-exclusion` | Sec. 4, second sentence | yes | yes |
| student-fare.json | `fare-s4-period` | Sec. 4, second paragraph | yes | yes |
| student-fare.json | `fare-s5` | Sec. 5 | yes | yes |
| student-fare.json | `fare-s6` | Sec. 6 | yes | yes |
| student-fare.json | `fare-s9` | Sec. 9 | yes | yes |
| student-fare.json | `fare-s9-authority` | Sec. 9, last paragraph | yes | yes |
| student-fare.json | `fare-s10a` | Sec. 10(a) | yes | yes |
| student-fare.json | `fare-s11` | Sec. 11 | yes | yes |
