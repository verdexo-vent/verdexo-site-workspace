"""Compare browser-rendered visible lines (pasted from get_page_text/innerText, ' || ' separated, on stdin)
with a page JSON. Prints lines the JSON lacks."""
import json, re, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
blob = re.sub(r"\s+", " ", json.dumps(d, ensure_ascii=False)).lower()
lines = [l.strip() for l in sys.stdin.read().split(" || ") if l.strip()]
miss = [l for l in lines if json.dumps(l, ensure_ascii=False)[1:-1].lower() not in blob]
print(f"{len(lines)} browser lines, {len(lines)-len(miss)} found in JSON, missing: {miss}")
