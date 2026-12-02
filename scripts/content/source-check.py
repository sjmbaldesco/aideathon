"""Machine aid for the source check (issue #10).

Fetches each source page and reports, for every passage, whether its text is an
exact substring of the page text (after HTML is stripped and whitespace
collapsed) and whether its sha256 matches. This does NOT replace the human
source check: a person must still read each passage against the page and set
`source_checked`. Usage: python3 scripts/content/source-check.py [--out report.md]
"""
import hashlib, html, json, re, sys, urllib.request, glob

def page_text(url):
    raw = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    s = raw.decode("utf-8", errors="replace")
    if "�" in s:
        s = raw.decode("windows-1252", errors="replace")
    s = re.sub(r"(?is)<(script|style).*?</\1>", " ", s)
    s = re.sub(r"(?s)<[^>]+>", " ", s)
    s = html.unescape(s).replace(" ", " ")
    return re.sub(r"\s+", " ", s)

def norm(t):
    t = t.replace(" ", " ")
    for a, b in (("’", "'"), ("‘", "'"), ("“", '"'), ("”", '"')):
        t = t.replace(a, b)
    return re.sub(r"\s+", " ", t).strip()

rows, pages = [], {}
for f in sorted(glob.glob("content/release/modules/*.json")):
    mod = json.load(open(f))
    srcs = {s["id"]: s["url"] for s in mod["sources"]}
    for p in mod["passages"]:
        url = srcs[p["sourceId"]]
        if url not in pages:
            pages[url] = page_text(url)
        exact = norm(p["text"]) in norm(pages[url])
        if not exact and norm(p["text"]).replace('"', "") in norm(pages[url]).replace('"', ""):
            exact = "yes, except the amending Act's quote marks (dropped by design)"
        h = hashlib.sha256(p["text"].encode()).hexdigest() == p["sha256"]
        rows.append((f.split("/")[-1], p["id"], p["locator"], exact, h))

ok = sum(1 for r in rows if r[3] and r[4])
out = [f"Passages checked: {len(rows)}. Exact match and hash OK: {ok}.", "",
       "| Module | Passage | Locator | Found on page | Hash OK |", "|---|---|---|---|---|"]
out += [f"| {m} | `{i}` | {l} | {(e if isinstance(e, str) else 'yes') if e else '**NO**'} | {'yes' if h else '**NO**'} |" for m, i, l, e, h in rows]
text = "\n".join(out)
if "--out" in sys.argv:
    open(sys.argv[sys.argv.index("--out") + 1], "w").write(text + "\n")
print(text)
sys.exit(0 if ok == len(rows) else 1)
