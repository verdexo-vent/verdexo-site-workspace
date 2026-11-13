"""Analysis for SUMMARY.md: section sequences per type, templating similarity, links, meta checks."""
import json, os, re, sys, collections, itertools
C = sys.argv[1]
P = os.path.join(C, "pages")
pages = {f[:-5]: json.load(open(os.path.join(P, f), encoding="utf-8")) for f in sorted(os.listdir(P))}
csv_rows = [l.rstrip("\n").split("\t") for l in open(os.path.join(C, "scripts", "urls.tsv"), encoding="utf-8")]
live_paths = {re.sub(r"^https://verdexoventures.com", "", u).rstrip("/") or "/" for u, _ in csv_rows}
redirects = {}
import csv
for r in csv.DictReader(open(os.path.expanduser("~/Downloads/verdexoventures-all-pages.csv"), newline="")):
    p = re.sub(r"^https://verdexoventures.com", "", r["URL"]).rstrip("/") or "/"
    if r["Status"].startswith("301"):
        redirects[p] = r["Status"]
    elif r["Status"].strip() == "200":
        live_paths.add(p)

bytype = collections.defaultdict(list)
for s, d in pages.items():
    bytype[d["type"]].append(s)
print("== counts")
for t, l in bytype.items():
    print(len(l), t)

def seq(d):
    return [(s.get("eyebrow") or "-") + (" [" + s["heading"] + "]" if s.get("level") == 1 else "") for s in d["sections"]]

print("\n== section sequences (eyebrows) per type")
for t, l in bytype.items():
    c = collections.Counter(tuple((s.get("eyebrow") or "(none)") for s in pages[x]["sections"]) for x in l)
    print("--", t)
    for k, v in c.most_common():
        ex = [x for x in l if tuple((s.get("eyebrow") or "(none)") for s in pages[x]["sections"]) == k]
        print("  ", v, " > ".join(k), "   e.g.", ex[:3] if v < len(l) else "")

# templating: sentences with place names replaced
def sentences(d):
    out = []
    for s in d["sections"]:
        texts = list(s.get("paragraphs", []))
        for c in s.get("cards", []):
            texts += [c.get("title") or "", c.get("text") or ""]
        for f in s.get("faqs", []):
            texts += [f["q"], f["a"]]
        for t in texts:
            for x in re.split(r"(?<=[.!?])\s+", t):
                if len(x) > 25:
                    out.append(x)
    return out

PLACES = ["Kolkata", "Bengaluru", "Bangalore", "Delhi NCR", "Delhi", "Mumbai", "Hyderabad", "Pune", "Chennai",
          "Ballygunge", "BBD Bagh", "Bowbazar", "Burrabazar", "Esplanade", "Gariahat", "Hatibagan", "Howrah",
          "Lalbazar", "New Town", "Park Street", "Salt Lake Sector V", "Salt Lake"]
def place_norm(x):
    for p in PLACES:
        x = x.replace(p, "{CITY}")
    return x

def sim(a, b):
    A, B = set(map(place_norm, sentences(pages[a]))), set(map(place_norm, sentences(pages[b])))
    if not A or not B:
        return 0
    return len(A & B) / min(len(A), len(B))

print("\n== shared-sentence ratio after replacing place names (pairwise, within type)")
groups = {
    "area": [s for s in pages if s.startswith("digital-marketing-agency-")],
    "keyword": [s for s in pages if re.match(r"(ai-automation-agency|google-ads-agency|seo-company|social-media-marketing-agency|website-development-company)-", s)],
    "city-hub": ["locations__chennai", "locations__hyderabad", "locations__mumbai", "locations__pune"],
    "city-service": [s for s in pages if s.startswith("locations__") and s.count("__") == 2],
    "service": [s for s in pages if s.startswith("services__")],
}
for g, l in groups.items():
    vals = [(sim(a, b), a, b) for a, b in itertools.combinations(l, 2)]
    if not vals:
        continue
    vals.sort(reverse=True)
    avg = sum(v for v, _, _ in vals) / len(vals)
    print(g, len(l), "pages; mean", round(avg, 3), "max", [(round(v, 2), a, b) for v, a, b in vals[:4]])
# same service across cities (keyword + city-service)
svc_keys = {"google-ads": ["google-ads-agency-", "__google-ads"], "seo": ["seo-company-", "__seo"],
            "smm": ["social-media-marketing-agency-", "__social-media-marketing"],
            "web": ["website-development-company-", "__website-development"], "ai": ["ai-automation-agency-", "__ai-automation"]}
print("\n== same service across cities")
for k, pats in svc_keys.items():
    l = [s for s in pages if s.startswith(pats[0]) or s.endswith(pats[1])]
    vals = [(sim(a, b), a, b) for a, b in itertools.combinations(l, 2)]
    vals.sort(reverse=True)
    print(k, len(l), "mean", round(sum(v for v, _, _ in vals) / len(vals), 3), "max", [(round(v, 2), a, b) for v, a, b in vals[:2]])
# shared sentences that appear on many pages
cnt = collections.Counter()
for s, d in pages.items():
    for x in set(map(place_norm, sentences(d))):
        cnt[x] += 1
print("\n== sentences (place-normalised) repeated on >= 8 pages")
for x, v in cnt.most_common(40):
    if v >= 8:
        print(v, x[:150])

print("\n== links")
bad = collections.defaultdict(set)
for s, d in pages.items():
    for l in d["internalLinks"]:
        path, _, frag = l.partition("#")
        p = path.rstrip("/") or "/"
        if p not in live_paths:
            bad[l].add(s)
        elif frag:
            tgt = [x for x in pages.values() if (x["path"].rstrip("/") or "/") == p]
            if tgt:
                html = open(os.path.join(C, tgt[0]["source"]), encoding="utf-8").read()
                if f'id="{frag}"' not in html:
                    bad[l].add(s)
for l, ss in bad.items():
    print("BAD", l, redirects.get(l.split("#")[0].rstrip("/"), ""), sorted(ss)[:6], len(ss))
# links to /landing-page etc
print("\n== meta checks")
titles = collections.Counter(d["title"] for d in pages.values())
for t, v in titles.items():
    if v > 1: print("DUP TITLE", v, t)
descs = collections.Counter(d["metaDescription"] for d in pages.values())
for t, v in descs.items():
    if v > 1: print("DUP DESC", v, t)
for s, d in pages.items():
    exp = "https://verdexoventures.com" + (d["path"] if d["path"] != "/" else "/")
    if d["canonical"] != exp:
        print("CANONICAL", s, d["canonical"])
    if not d["metaDescription"]: print("NO DESC", s)
    if not d["ogImage"]: print("NO OG", s)
    if any("_unparsed" in b for b in d["jsonLd"]): print("BAD JSONLD", s)
    if not d["jsonLd"]: print("NO JSONLD", s)
    if (d["robots"] or "").find("noindex") >= 0: print("NOINDEX", s, d["robots"])
    h1 = [x for x in d["sections"] if x.get("level") == 1]
    if len(h1) != 1: print("H1 count", s, len(h1))
    if not d["faqs"]: print("NO FAQ", s)
# raw vs rendered title differences
print("\n== raw (static HTML) vs rendered title/description")
for s, d in pages.items():
    raw = open(os.path.join(C, "raw", s + ".html"), encoding="utf-8").read()
    rt = re.search(r"<title>(.*?)</title>", raw, re.S)
    rt = rt.group(1).strip() if rt else None
    import html as H
    if rt and H.unescape(rt) != d["title"]:
        print("TITLE", s, "| raw:", H.unescape(rt), "| rendered:", d["title"])
    rd = re.search(r'<meta name="description" content="([^"]*)"', raw)
    if rd and H.unescape(rd.group(1)) != d["metaDescription"]:
        print("DESC", s, "| raw:", H.unescape(rd.group(1))[:120])
