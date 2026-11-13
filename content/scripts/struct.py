"""Dump the section structure of the <main> of a static Verdexo page (exploration)."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dom import parse
root = parse(open(sys.argv[1], encoding="utf-8").read())
mains = [n for n in root.iter() if n.tag == "main"]
for m in mains:
    print("MAIN", m.classes, m.get("data-framer-name"))
    for c in m.children:
        if isinstance(c, str): continue
        tags = {}
        for d in c.iter():
            tags[d.tag] = tags.get(d.tag, 0) + 1
        ey = [d for d in c.iter() if "verdexo-eyebrow" in d.classes or "eyebrow" in " ".join(d.classes)]
        h = [d for d in c.iter() if d.tag in ("h1", "h2")]
        clsset = sorted({k for d in c.iter() for k in d.classes if not k.startswith("framer")})
        print(" ", c.tag, c.classes, c.get("id"), "|EY:", ey[0].text().strip()[:40] if ey else "", "|H:", h[0].text().strip()[:60] if h else "")
        print("     tags:", {k: v for k, v in tags.items() if k in ("h2","h3","h4","p","li","ul","ol","a","details","img","video","table","blockquote","figure","form","iframe","dl","dt","dd","strong")})
        print("     cls:", clsset[:40])
