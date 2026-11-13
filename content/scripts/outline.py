"""Print an outline of text-bearing elements (desktop view) of a rendered page, for exploration."""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dom import parse

html = open(sys.argv[1], encoding="utf-8").read()
root = parse(html)
css = " ".join(n.text() for n in root.iter() if n.tag == "style")
desk_hidden = set(re.findall(r"@media\s*\(min-width:\s*1200px\)\s*\{\s*\.(hidden-[a-z0-9]+)", css))
print("desktop-hidden classes:", desk_hidden, file=sys.stderr)

SKIP = {"script", "style", "noscript", "svg", "template", "head"}


def hidden(n):
    if n.tag in SKIP:
        return True
    if any(c in desk_hidden for c in n.classes):
        return True
    st = (n.get("style") or "").replace(" ", "")
    if "display:none" in st:
        return True
    if "vx-hide" in n.classes or "vx-bp-t" in n.classes or "vx-bp-p" in n.classes:
        return True
    return False


def walk(n, depth=0):
    for c in n.children:
        if isinstance(c, str) or hidden(c):
            continue
        name = c.get("data-framer-name")
        t = re.sub(r"\s+", " ", c.text(" ")).strip()
        if c.tag in ("h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "a", "img", "video", "section", "header", "footer", "nav", "button", "summary", "details", "form") or (name and depth < 12 and c.tag in ("section","footer","header","main")):
            extra = ""
            if c.tag == "a":
                extra = " href=" + str(c.get("href"))
            if c.tag in ("img", "video"):
                extra = " src=" + str(c.get("src"))[:90] + " alt=" + str(c.get("alt"))
            print("  " * min(depth, 30) + f"{c.tag}[{name or ''}|{' '.join(c.classes[:2])}|{c.get('id') or ''}]{extra} :: {t[:110]}")
        walk(c, depth + 1)


walk(root)
