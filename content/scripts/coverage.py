"""Check that every visible text node in the page's content area appears somewhere in its JSON."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extract as X
from dom import parse, Node
C = sys.argv[1]
tot_missing = 0
for f in sorted(os.listdir(os.path.join(C, "pages"))):
    d = json.load(open(os.path.join(C, "pages", f), encoding="utf-8"))
    blob = re.sub(r"\s+", " ", json.dumps(d, ensure_ascii=False))
    html = open(os.path.join(C, d["source"]), encoding="utf-8").read()
    root = parse(html)
    css = " ".join(n.text("") for n in root.iter() if n.tag == "style")
    X.Ctx.desk_hidden = set(re.findall(r"@media\s*\(min-width:\s*1200px\)\s*\{\s*\.(hidden-[a-z0-9]+)", css))
    mains = [n for n in root.iter() if n.tag == "main"]
    areas = mains[:1] + [n for n in root.iter() if X.is_framer_faq(n)]
    missing = []
    def rec(n):
        for c in n.children:
            if isinstance(c, str):
                t = re.sub(r"\s+", " ", c).strip()
                if len(t) > 2 and json.dumps(t, ensure_ascii=False)[1:-1] not in blob and t not in blob:
                    missing.append(t)
                continue
            if X.is_hidden(c) or X.is_decor(c):
                continue
            rec(c)
    for a in areas:
        rec(a)
    if missing:
        tot_missing += len(missing)
        print(f, len(missing), [m[:60] for m in missing[:12]])
print("total missing text nodes:", tot_missing)
