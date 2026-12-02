"""Sign the team source check for one content file (issue #10).

Run this ONLY after a teammate has read every passage, rule, lesson and
question in the file against the official page. It sets every `draft` review
block in the file to `source_checked` with that person's name and today's date.
It never sets `legal_reviewed`; only a Philippine lawyer's review does that.

Usage: python3 scripts/content/mark-source-checked.py --by "Full Name" content/release/modules/student-fare.json
"""
import datetime, json, re, sys

args = sys.argv[1:]
if "--by" not in args or len(args) < 3:
    sys.exit(__doc__)
i = args.index("--by")
who = args[i + 1].strip()
files = args[:i] + args[i + 2:]
if not who:
    sys.exit("--by needs the checker's name")
today = datetime.date.today().isoformat()
pat = re.compile(r'"status": "draft",(\s*)"draftedBy": "([a-z]+)",(\s*)"sourceCheckedBy": null,(\s*)"sourceCheckedAt": null')
for f in files:
    text = open(f, encoding="utf-8").read()
    new, n = pat.subn(lambda m: f'"status": "source_checked",{m[1]}"draftedBy": "{m[2]}",{m[3]}"sourceCheckedBy": {json.dumps(who)},{m[4]}"sourceCheckedAt": "{today}"', text)
    json.loads(new)
    open(f, "w", encoding="utf-8").write(new)
    print(f"{f}: {n} review blocks marked source_checked by {who} on {today}")
