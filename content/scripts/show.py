"""Compact human-readable dump of a page JSON (for checking)."""
import json, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
W = int(sys.argv[2]) if len(sys.argv) > 2 else 400
print(d["title"], "|", d["metaDescription"])
for s in d["sections"]:
    print("##", s.get("level"), s.get("eyebrow"), "|", s["heading"], "|", s.get("id") or "", s.get("framerName") or "")
    for k, v in s.items():
        if k in ("heading", "level", "eyebrow", "id", "framerName"):
            continue
        if v:
            print("   ", k, ":", json.dumps(v, ensure_ascii=False)[:W])
for k in ("faqs", "stats", "internalLinks", "images", "videos", "breadcrumbs", "onPageNav"):
    print(k.upper(), json.dumps(d.get(k), ensure_ascii=False)[:W])
