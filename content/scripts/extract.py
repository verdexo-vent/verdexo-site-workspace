"""Extract structured page content from the rendered (headless Chrome, JS applied) DOM of each
verdexoventures.com page. Desktop view only (responsive duplicates dropped). Verbatim text.

Usage: python3 -I extract.py <content_dir>
Reads  content/scripts/urls.tsv, content/raw/rendered/<slug>.html (fallback content/raw/<slug>.html)
Writes content/pages/<slug>.json, content/site-chrome.json
"""
import json, os, re, sys
from urllib.parse import urlparse

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dom import parse, Node  # noqa: E402

SITE = "https://verdexoventures.com"
HOSTS = {"verdexoventures.com", "www.verdexoventures.com"}

# ---------------------------------------------------------------- visibility
# Rules copied from the site's CSS (verdexo-content.css, index-*.css, Framer breakpoint CSS,
# inline static-page CSS). Desktop (>=1200px) view.
HIDE_CLASSES = {
    "vx-bp-t", "vx-bp-p", "vx-hide", "__framer-badge", "vx-form-done", "vx-fc-note", "vx-fc-places",
    "framer-bd1vgh", "framer-21bdsa", "framer-ou0gup", "framer-1m814on",
}
SKIP_TAGS = {"script", "style", "noscript", "svg", "template", "head", "link", "meta", "input",
             "textarea", "select", "option", "iframe"}


class Ctx:
    desk_hidden = set()


def is_hidden(n):
    if n.tag in SKIP_TAGS:
        return True
    cl = n.classes
    if any(c in HIDE_CLASSES or c in Ctx.desk_hidden for c in cl):
        return True
    if n.get("hidden") is not None:
        return True
    st = (n.get("style") or "").replace(" ", "").lower()
    if "display:none" in st:
        return True
    name = n.get("data-framer-name")
    if name == "Stars":
        return True
    href = n.get("href") or ""
    if n.tag == "a" and ("framer.com" in href or re.match(r"https?://(www\.)?facebook\.com/?$", href)):
        return True
    p = n.parent
    if p is not None:
        # header .framer-w31hpe:has(+ .vx-hero-sub)
        if "framer-w31hpe" in cl:
            sibs = [c for c in p.children if isinstance(c, Node)]
            i = sibs.index(n)
            if i + 1 < len(sibs) and "vx-hero-sub" in sibs[i + 1].classes:
                return True
        # .verdexo-logo-link > :not(.verdexo-logo)
        if "verdexo-logo-link" in p.classes and "verdexo-logo" not in cl:
            return True
        # header .framer-t6tr0n-container > :not(.verdexo-reels)
        if "framer-t6tr0n-container" in p.classes and "verdexo-reels" not in cl:
            return True
        # #testimonials [data-framer-name=Logo]
        if name == "Logo" and any(a.get("id") == "testimonials" for a in n.ancestors()):
            return True
        # .vx2-map + .vx2-path
        if "vx2-path" in cl:
            sibs = [c for c in p.children if isinstance(c, Node)]
            i = sibs.index(n)
            if i > 0 and "vx2-map" in sibs[i - 1].classes:
                return True
    return False


def is_decor(n):
    """aria-hidden decoration (numbers, icons) - visible but not content. Tab panels are content."""
    if n.get("aria-hidden") == "true" and n.get("role") != "tabpanel":
        return True
    cl = n.classes
    if any(c in ("verdexo-hero-bg", "vx-svc-ico", "vx-ab-ico", "tick", "ic", "vx-x-bar") for c in cl):
        return True
    return False


BLOCKY = {"div", "p", "li", "ul", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article",
          "aside", "header", "footer", "nav", "figure", "figcaption", "address", "small", "summary",
          "details", "blockquote", "table", "tr", "td", "th", "dl", "dt", "dd", "form", "label", "main"}


def vtext(n, keep_decor=False):
    out = []

    def rec(x):
        for c in x.children:
            if isinstance(c, str):
                out.append(c)
                continue
            if c.tag == "br":
                out.append("\n")
                continue
            if is_hidden(c) or (not keep_decor and is_decor(c)):
                continue
            if c.tag in ("i", "em") and c.text("").strip() in ("→", "←", ""):
                continue
            blk = c.tag in BLOCKY
            if blk:
                out.append(" ")
            rec(c)
            if blk:
                out.append(" ")
    rec(n)
    s = "".join(out)
    s = re.sub(r"[ \t\r\f\v ]+", " ", s)
    s = re.sub(r" *\n *", "\n", s)
    return s.strip()


def norm_href(h):
    if h is None:
        return None
    h = h.strip()
    if h.startswith("./"):
        h = "/" + h[2:]
    if h == ".":
        h = "/"
    return h


def internal_path(h):
    """Return site path if href points at a verdexoventures.com page, else None."""
    if not h:
        return None
    if h.startswith(("mailto:", "tel:", "javascript:", "#", "data:")):
        return None
    u = urlparse(h)
    if u.scheme in ("http", "https"):
        if u.netloc not in HOSTS:
            return None
    elif u.scheme:
        return None
    path = u.path or "/"
    if not path.startswith("/"):
        path = "/" + path
    if re.search(r"\.(jpg|jpeg|png|svg|webp|gif|mp4|webm|pdf|css|js|mjs)$", path, re.I):
        return None
    return path + ("#" + u.fragment if u.fragment else "")


def dedupe_hover(label):
    """Framer repeats button text for its hover animation ("AboutAbout" / "About About")."""
    t = label.strip()
    for sep in (" ", ""):
        parts = t.split(sep) if sep else None
        if sep == " ":
            w = t.split(" ")
            if len(w) % 2 == 0 and w[: len(w) // 2] == w[len(w) // 2:]:
                return " ".join(w[: len(w) // 2])
        else:
            h = len(t) // 2
            if len(t) % 2 == 0 and t[:h] == t[h:]:
                return t[:h]
    return t


# ---------------------------------------------------------------- page accumulator
class Page:
    def __init__(self):
        self.sections = []
        self.cur = None
        self.faqs = []
        self.stats = []
        self.images = []
        self.videos = []
        self.links = []
        self.breadcrumbs = None
        self.on_page_nav = None

    def new_section(self, **kw):
        s = {"heading": None, "level": None}
        s.update(kw)
        self.sections.append(s)
        self.cur = s
        return s

    def add(self, key, val):
        if self.cur is None:
            self.new_section()
        self.cur.setdefault(key, []).append(val)

    def link(self, href):
        p = internal_path(norm_href(href))
        if p and p not in self.links:
            self.links.append(p)

    def image(self, n):
        src = n.get("src") or n.get("data-src")
        if not src or src.startswith("data:"):
            return None
        alt = n.get("alt")
        rec = {"src": src, "alt": alt if alt is not None else ""}
        if rec not in self.images:
            self.images.append(rec)
        return rec

    def video(self, n):
        srcs = [n.get("src"), n.get("data-vx-src"), n.get("data-src")] + [s.get("src") for s in n.children
                                                       if isinstance(s, Node) and s.tag == "source"]
        out = None
        for s in srcs:
            if s and not s.startswith("blob:"):
                if s not in self.videos:
                    self.videos.append(s)
                out = out or s
        poster = n.get("poster")
        if poster:
            rec = {"src": poster, "alt": "", "videoPoster": True}
            if rec not in self.images:
                self.images.append(rec)
        return out


def heads(n):
    return [d for d in n.iter() if d.tag in ("h3", "h4", "h5", "h6") and visible_chain(d, n)]


def visible_chain(d, stop):
    x = d
    while x is not None and x is not stop:
        if is_hidden(x):
            return False
        x = x.parent
    return True


def has_h12(n):
    return any(d.tag in ("h1", "h2") for d in n.iter() if d is not n)


def is_card(n):
    if n.tag not in ("li", "a", "article", "aside", "div", "figure"):
        return False
    hs = heads(n)
    if len(hs) != 1 or has_h12(n):
        return False
    if n.tag == "div":
        return hs[0].parent is n and any(d.tag in ("p", "small", "address", "li") for d in n.iter())
    return True


def para_links(n, page):
    links = []
    for a in n.iter():
        if a.tag == "a" and not is_hidden(a):
            href = norm_href(a.get("href"))
            links.append({"text": vtext(a), "href": href})
            page.link(href)
    return links


def stat_from_li(li):
    kids = [c for c in li.children if isinstance(c, Node) and not is_hidden(c)]
    if len(kids) >= 2 and kids[0].tag in ("strong", "b") and not is_decor(kids[0]):
        val = vtext(kids[0])
        lab = " ".join(vtext(k) for k in kids[1:]).strip()
        if val and lab and len(val) <= 12:
            return {"value": val, "label": lab}
    return None


def li_item(li, page):
    for img in li.iter():
        if img.tag == "img" and not is_hidden(img):
            page.image(img)
    anchors = [a for a in li.iter() if a.tag == "a" and not is_hidden(a)]
    if len(anchors) == 1:
        a = anchors[0]
        href = norm_href(a.get("href"))
        page.link(href)
        b = [x for x in a.iter() if x.tag in ("b", "strong") and not is_decor(x)]
        sm = [x for x in a.iter() if x.tag == "small"]
        if b and sm:
            return {"title": vtext(b[0]), "text": vtext(sm[0]), "link": href}
        return {"text": vtext(li), "href": href}
    t = vtext(li)
    return t


def make_card(n, page):
    h = heads(n)[0]
    card = {"title": vtext(h), "titleTag": h.tag}
    texts, items, links, eyebrow = [], [], [], None
    if n.tag == "a":
        card["link"] = norm_href(n.get("href"))
        page.link(card["link"])

    def rec(x):
        nonlocal eyebrow
        for c in x.children:
            if isinstance(c, str):
                continue
            if is_hidden(c) or c is h:
                continue
            if is_decor(c):
                num = c.text("").strip()
                if re.fullmatch(r"\d{1,2}", num) and "number" not in card:
                    card["number"] = num
                continue
            cl = c.classes
            if "res-chip" in cl and re.fullmatch(r"\d{1,2}", vtext(c)):
                card["number"] = vtext(c)
                continue
            if c.tag == "address":
                card["address"] = vtext(c)
                continue
            if c.tag in ("p", "small", "blockquote", "figcaption"):
                t = vtext(c)
                if t:
                    texts.append(t)
                    for a in c.iter():
                        if a.tag == "a":
                            page.link(a.get("href"))
                continue
            if c.tag in ("ul", "ol"):
                for li in c.children:
                    if isinstance(li, Node) and li.tag == "li" and not is_hidden(li):
                        st = stat_from_li(li)
                        items.append(st if st else li_item(li, page))
                continue
            if c.tag == "a":
                href = norm_href(c.get("href"))
                page.link(href)
                links.append({"label": vtext(c), "href": href})
                continue
            if c.tag == "img":
                card.setdefault("images", []).append(page.image(c))
                continue
            if c.tag == "video":
                card["video"] = page.video(c)
                continue
            if "vx-svc-go" in cl:
                card["linkLabel"] = vtext(c)
                continue
            if c.tag in ("span", "b", "strong", "em") and ("res-chip" in cl or "badge" in cl
                                                           or (eyebrow is None and c.tag == "span"
                                                               and not any(isinstance(k, Node) and k.tag in BLOCKY for k in c.children))):
                t = vtext(c)
                if t:
                    if eyebrow is None:
                        eyebrow = t
                    else:
                        texts.append(t)
                continue
            if c.tag in ("b", "strong") and vtext(c):
                texts.append(vtext(c))
                continue
            rec(c)
    rec(n)
    if eyebrow:
        card["eyebrow"] = eyebrow
    card["text"] = "\n\n".join(texts) if texts else ""
    if items:
        card["items"] = items
    if links:
        card["links"] = links
    if "images" in card:
        card["images"] = [i for i in card["images"] if i]
        if not card["images"]:
            del card["images"]
    return card


def cta_from_a(a, page):
    href = norm_href(a.get("href"))
    page.link(href)
    b = [x for x in a.children if isinstance(x, Node) and x.tag in ("b", "strong")]
    sp = [x for x in a.children if isinstance(x, Node) and x.tag == "span" and not is_decor(x)]
    if b and sp:
        return {"label": vtext(b[0]), "eyebrow": vtext(sp[0]), "href": href}
    return {"label": dedupe_hover(vtext(a)), "href": href}


def form_fields(f):
    fields = []
    for el in f.iter():
        if el.tag in ("input", "select", "textarea") and el.get("type") not in ("hidden",) \
                and el.get("aria-hidden") != "true":
            d = {"tag": el.tag, "type": el.get("type"), "name": el.get("name"),
                 "placeholder": el.get("placeholder"), "required": el.get("required") is not None}
            if el.tag == "select":
                d["options"] = [re.sub(r"\s+", " ", o.text("")).strip() for o in el.iter() if o.tag == "option"]
            fields.append({k: v for k, v in d.items() if v not in (None, False)})
    labels = []
    for p in f.iter():
        if p.tag in ("p", "label") and visible_chain(p, f) and vtext(p) and vtext(p) not in labels:
            labels.append(vtext(p))
    btn = [dedupe_hover(vtext(b)) for b in f.iter() if b.tag == "button" and vtext(b)]
    return {"labels": labels, "fields": fields, "submit": btn[0] if btn else None}


def process_one(node, page):
    holder = Node("#holder")
    holder.children = [node]
    saved = node.parent
    process(holder, page)
    node.parent = saved


def process(n, page):
    for c in n.children:
        if isinstance(c, str):
            if c.strip() and page.cur is not None:
                # stray text directly in a container
                page.add("paragraphs", re.sub(r"\s+", " ", c).strip())
            continue
        if is_hidden(c):
            continue
        tag, cl = c.tag, c.classes
        if tag == "img":
            page.image(c)
            if page.cur is not None:
                page.add("images", {"src": c.get("src"), "alt": c.get("alt") or ""})
            continue
        if tag == "video":
            page.video(c)
            continue
        if is_decor(c) and c.get("role") != "tabpanel":
            continue
        if "verdexo-eyebrow" in cl or "vx-ab-pill" in cl:
            if page.cur is None or page.cur.get("heading") or page.cur.get("eyebrow"):
                page.new_section()
            page.cur["eyebrow"] = vtext(c)
            continue
        if tag in ("h1", "h2"):
            if page.cur is None or page.cur.get("heading"):
                page.new_section()
            page.cur["heading"] = vtext(c).replace("\n", " ")
            page.cur["level"] = int(tag[1])
            continue
        if tag == "nav" and "vx-crumbs" in cl:
            crumbs = []
            for k in c.children:
                if isinstance(k, Node) and k.tag in ("a", "span") and vtext(k) != "/":
                    crumbs.append({"label": vtext(k), "href": norm_href(k.get("href"))} if k.tag == "a"
                                  else {"label": vtext(k)})
                    if k.tag == "a":
                        page.link(k.get("href"))
            page.breadcrumbs = crumbs
            continue
        if tag == "nav" and "vx2-nav" in cl:
            page.on_page_nav = [{"label": vtext(a), "href": a.get("href")} for a in c.iter() if a.tag == "a"]
            continue
        if tag == "details":
            summ = [k for k in c.iter() if k.tag == "summary"]
            q = vtext(summ[0]) if summ else ""
            parts = [vtext(k) for k in c.children if isinstance(k, Node) and k.tag != "summary" and not is_hidden(k)]
            for a in c.iter():
                if a.tag == "a":
                    page.link(a.get("href"))
            fa = {"q": q, "a": "\n\n".join(p for p in parts if p)}
            page.faqs.append(fa)
            page.add("faqs", fa)
            continue
        if tag in ("figure",) and ("vx-ab-quote" in cl or any(k.tag == "blockquote" for k in c.iter())):
            ps = [vtext(k) for k in c.children if isinstance(k, Node) and k.tag in ("p", "blockquote")]
            cite = [vtext(k) for k in c.children if isinstance(k, Node) and k.tag in ("span", "figcaption", "cite")]
            page.add("quotes", {"text": " ".join(ps), "cite": " ".join(cite)})
            continue
        if tag == "form":
            page.add("forms", form_fields(c))
            continue
        if "vx2-fact" in cl:
            sm = [k for k in c.iter() if k.tag == "small"]
            b = [k for k in c.iter() if k.tag == "b"]
            page.add("facts", {"label": vtext(sm[0]) if sm else "", "value": vtext(b[0]) if b else ""})
            continue
        if tag == "article" and any("res-big" in d.classes for d in c.iter()):
            def cls_text(k):
                el = [d for d in c.iter() if k in d.classes and not is_hidden(d)]
                return vtext(el[0]) if el else None
            card = {"eyebrow": cls_text("res-chip"), "title": " ".join(x for x in (cls_text("res-big"), cls_text("res-unit")) if x),
                    "text": cls_text("vx-story") or "", "items": [x for x in (cls_text("res-time"), cls_text("res-cost"), cls_text("res-who")) if x],
                    "result": {"platform": cls_text("res-chip"), "value": cls_text("res-big"), "unit": cls_text("res-unit"),
                               "cost": cls_text("res-cost"), "client": cls_text("res-who"), "period": cls_text("res-time")}}
            page.add("cards", card)
            st = {"value": cls_text("res-big"), "label": " · ".join(x for x in (cls_text("res-unit"), cls_text("res-cost"), cls_text("res-who"), cls_text("res-chip")) if x)}
            page.stats.append(st)
            page.add("stats", st)
            continue
        if tag == "li" and "proof-slide" in cl:
            cap = [d for d in c.iter() if "proof-cap" in d.classes]
            img = [d for d in c.iter() if d.tag == "img"]
            card = {"title": None, "text": "", "items": []}
            if cap:
                for k in cap[0].children:
                    if not isinstance(k, Node) or is_hidden(k):
                        continue
                    t = vtext(k)
                    if "res-chip" in k.classes:
                        card["eyebrow"] = t
                    elif k.tag == "strong":
                        card["title"] = t
                    elif k.tag == "span":
                        card["text"] = t
                    else:
                        card["items"].append(t)
            if img:
                card["images"] = [page.image(img[0])]
            a = [d for d in c.iter() if d.tag == "a"]
            if a:
                card["link"] = a[0].get("href")
            page.add("cards", card)
            continue
        if tag == "li" and any("flow-label" in d.classes for d in c.iter()):
            lab = [d for d in c.iter() if "flow-label" in d.classes][0]
            sm = [d for d in lab.iter() if d.tag == "small"]
            title = "".join(x for x in lab.children if isinstance(x, str)).strip()
            vid = [d for d in c.iter() if d.tag == "video"]
            card = {"eyebrow": vtext(sm[0]) if sm else None, "title": title, "text": ""}
            if vid:
                card["video"] = page.video(vid[0])
            if card not in page.cur.get("cards", []):
                page.add("cards", card)
            continue
        if c.get("role") == "tablist":
            tabs = []
            for b in c.iter():
                if b.tag == "button":
                    sm = [k for k in b.iter() if k.tag == "small"]
                    sp = [k for k in b.children if isinstance(k, Node) and k.tag == "span" and not is_decor(k)]
                    label = ""
                    if sp:
                        label = "".join(x for x in sp[-1].children if isinstance(x, str)).strip()
                    tabs.append({"label": label, "note": vtext(sm[0]) if sm else None,
                                 "panel": b.get("aria-controls")})
            page.add("tabs", tabs)
            continue
        if is_card(c):
            card = make_card(c, page)
            if c.get("role") == "tabpanel" or (c.parent is not None and c.parent.get("role") == "tabpanel"):
                card["panelId"] = (c.get("id") or c.parent.get("id"))
            page.add("cards", card)
            continue
        if tag in ("ul", "ol"):
            items, stats = [], []
            for li in c.children:
                if not isinstance(li, Node) or li.tag != "li" or is_hidden(li):
                    continue
                if is_card(li):
                    page.add("cards", make_card(li, page))
                    continue
                if "proof-slide" in li.classes or any("flow-label" in d.classes for d in li.iter()):
                    process_one(li, page)
                    continue
                st = stat_from_li(li)
                if st:
                    stats.append(st)
                    continue
                items.append(li_item(li, page))
            if stats:
                page.stats.extend(stats)
                for s in stats:
                    page.add("stats", s)
            if items:
                page.add("lists", items)
            continue
        if tag in ("p", "small", "address", "blockquote", "figcaption", "label"):
            t = vtext(c)
            if t:
                page.add("paragraphs", t)
                links = para_links(c, page)
                if links:
                    for l in links:
                        page.add("inlineLinks", l)
            for img in c.iter():
                if img.tag == "img" and not is_hidden(img):
                    page.image(img)
            continue
        if tag == "a":
            if vtext(c):
                page.add("ctas", cta_from_a(c, page))
            for img in c.iter():
                if img.tag == "img":
                    page.image(img)
            continue
        if tag == "button":
            t = vtext(c)
            if t:
                page.add("buttons", t)
            continue
        if tag in ("span", "b", "strong", "em") and not any(isinstance(k, Node) and k.tag in BLOCKY for k in c.iter() if k is not c):
            t = vtext(c)
            if t:
                page.add("paragraphs", t)
            continue
        if tag in ("h3", "h4", "h5", "h6"):
            page.add("subheadings", vtext(c))
            continue
        if tag in ("section", "header") and page.cur is not None and (page.cur.get("heading") or len(page.cur) > 2):
            page.new_section()
        process(c, page)


# ---------------------------------------------------------------- Framer (React) pages
TITLE_PRESETS = ("framer-styles-preset-hp0ar0", "framer-styles-preset-4404zt", "framer-styles-preset-8cokmo",
                 "framer-styles-preset-1bp5h1u", "framer-styles-preset-fq516v", "framer-styles-preset-138p37c")
EYEBROW_PRESET = "framer-styles-preset-1aytlax"


def framer_blocks(n):
    """Visible text leaves in order: (node, text). p/h* elements; anchors collapse to one block."""
    out = []

    def rec(x):
        for c in x.children:
            if isinstance(c, str) or is_hidden(c):
                continue
            if c.tag in ("p", "h1", "h2", "h3", "h4", "h5", "h6", "li") and not any(
                    k.tag in ("p", "h1", "h2", "h3", "h4", "h5", "h6") for k in c.iter() if k is not c):
                t = vtext(c, keep_decor=True)
                if t:
                    out.append((c, t))
                continue
            if c.tag == "a":
                t = dedupe_hover(vtext(c, keep_decor=True))
                out.append((c, t))
                continue
            if c.tag in ("img", "video"):
                out.append((c, None))
                continue
            rec(c)
    rec(n)
    return out


MOCK_NAMES = {"Mobile mockup image", "Top wrapper"}
LABEL_PRESETS = ("framer-styles-preset-eik2rm", "framer-styles-preset-1hhfk9k")


def names_between(el, stop):
    out = []
    x = el.parent
    while x is not None and x is not stop:
        nm = x.get("data-framer-name")
        if nm:
            out.append(nm)
        x = x.parent
    nm = el.get("data-framer-name")
    if nm:
        out.insert(0, nm)
    return out


def framer_card(node, page):
    """Card from a Framer component instance. Title = first heading-styled text; long text = body;
    short labels = items; text inside phone/graph mock-ups = uiLabels (decorative UI copy)."""
    blocks = framer_blocks(node)
    card = {"title": None, "text": "", "items": []}
    texts, ui = [], []
    for el, t in blocks:
        if el.tag == "img":
            page.image(el)
            continue
        if el.tag == "video":
            v = page.video(el)
            if v:
                card["video"] = v
            continue
        if el.tag == "a":
            if t:
                card.setdefault("ctas", []).append({"label": t, "href": norm_href(el.get("href"))})
                page.link(el.get("href"))
            continue
        nms = names_between(el, node)
        if any(n in MOCK_NAMES for n in nms):
            ui.append(t)
            continue
        if "Grey" in nms or "Number" in nms or "Rating" in nms:
            if "eyebrow" not in card:
                card["eyebrow"] = t
                continue
        if card["title"] is None and (el.tag in ("h3", "h4", "h5") or any(p in el.classes for p in TITLE_PRESETS)):
            card["title"] = t
            continue
        if len(t) > 45:
            texts.append(t)
        else:
            card["items"].append(t)
    if card["title"] is None and card["items"]:
        card["title"] = card["items"].pop(0)
    card["text"] = "\n\n".join(texts)
    if not card["items"]:
        del card["items"]
    if ui:
        card["uiLabels"] = ui
    return card


def pricing_card(node, page):
    def named(nm):
        for d in node.iter():
            if d.get("data-framer-name") == nm and visible_chain(d, node):
                t = vtext(d, keep_decor=True)
                if t:
                    return t
        return None
    card = {"title": named("Name"), "eyebrow": named("Badge"), "price": named("Price"), "term": named("Term"),
            "text": named("Description") or "", "items": []}
    fw = [d for d in node.iter() if d.get("data-framer-name") == "Features wrapper"]
    if fw:
        for f in fw[0].children:
            if isinstance(f, Node) and not is_hidden(f):
                ps = [t for el, t in framer_blocks(f) if t]
                if ps:
                    card["items"].append({"title": ps[0], "text": " ".join(ps[1:])})
    for el, t in framer_blocks(node):
        if el.tag == "a" and t:
            card.setdefault("ctas", []).append({"label": t, "href": norm_href(el.get("href"))})
            page.link(el.get("href"))
    return card


def find_card_nodes(sec, container_names, card_names=None):
    for d in sec.iter():
        if d.get("data-framer-name") in container_names and visible_chain(d, sec):
            if not card_names:
                return [k for k in d.children if isinstance(k, Node) and not is_hidden(k)]
            out = []

            def rec(x):
                for k in x.children:
                    if not isinstance(k, Node) or is_hidden(k):
                        continue
                    if k.get("data-framer-name") in card_names:
                        out.append(k)
                    else:
                        rec(k)
            rec(d)
            return out
    return []


def framer_section(sec, page, card_container_names=(), card_names=None, card_fn=None):
    s = page.new_section(framerName=sec.get("data-framer-name"), id=sec.get("id"))
    blocks = framer_blocks(sec)
    card_nodes = find_card_nodes(sec, card_container_names, card_names) if card_container_names else []
    in_card = set()
    for cn in card_nodes:
        for d in cn.iter():
            in_card.add(id(d))
    cards_done = False
    for el, t in blocks:
        if id(el) in in_card:
            if not cards_done:
                cards_done = True
                seen = []
                for cn in card_nodes:
                    cd = (card_fn or framer_card)(cn, page)
                    if (cd.get("title") or cd.get("text") or cd.get("items")) and cd not in seen:
                        seen.append(cd)
                        page.add("cards", cd)
            continue
        if el.tag == "img":
            page.image(el)
            continue
        if el.tag == "video":
            page.video(el)
            continue
        if el.tag == "a":
            if t:
                page.add("ctas", {"label": t, "href": norm_href(el.get("href"))})
                page.link(el.get("href"))
            continue
        if el.tag in ("h1", "h2", "h3", "h4", "h5") and s.get("heading") is None:
            s["heading"] = t.replace("\n", " ")
            s["level"] = int(el.tag[1])
            continue
        if s.get("heading") is None and EYEBROW_PRESET in el.classes and "eyebrow" not in s:
            s["eyebrow"] = t
            continue
        if el.tag in ("h1", "h2", "h3", "h4", "h5"):
            page.add("subheadings", t)
            continue
        nms = names_between(el, sec)
        if any(n in MOCK_NAMES or n == "Rating wrapper" for n in nms) or any(p in el.classes for p in LABEL_PRESETS):
            page.add("uiLabels", t)
            continue
        page.add("paragraphs", t)
        for a in el.iter():
            if a.tag == "a":
                page.add("inlineLinks", {"text": vtext(a), "href": norm_href(a.get("href"))})
                page.link(a.get("href"))
    return s


def framer_faq(sec, page):
    s = page.new_section(framerName="FAQ", id=sec.get("id"))
    blocks = [(el, t) for el, t in framer_blocks(sec) if t]
    i = 0
    while i < len(blocks):
        el, t = blocks[i]
        if el.tag in ("h1", "h2") and not s.get("heading"):
            s["heading"], s["level"] = t, int(el.tag[1])
        elif EYEBROW_PRESET in el.classes and not s.get("heading"):
            s["eyebrow"] = t
        elif re.fullmatch(r"\d{2}/", t) and i + 2 < len(blocks):
            fa = {"q": blocks[i + 1][1], "a": blocks[i + 2][1]}
            page.faqs.append(fa)
            page.add("faqs", fa)
            i += 2
        i += 1
    return s


HOME_CARDS = {
    "Features": (("Grid 2x",), None, None),
    "Clients results": (("Grid 2x",), None, None),
    "Process": (("Grid 2x",), None, None),
    "Service": (("Services wrapper",), None, None),
    "Work With Us": (("Grid 2x",), None, pricing_card),
    "Who We Help": (("Cards wrapper",), {"Desktop", "Variant 1", "Play"}, None),
}


def is_closing_cta(n):
    return n.tag == "section" and "framer-34bGH" in n.classes


def is_framer_faq(n):
    return n.tag == "section" and "framer-qrx4d" in n.classes


def extract_framer_page(root, page):
    main = [n for n in root.iter() if n.tag == "main"][0]
    body = [n for n in root.iter() if n.tag == "body"][0]
    order = [c for c in main.children if isinstance(c, Node) and not is_hidden(c)]
    for n in body.iter():
        if is_framer_faq(n) and visible_chain(n, body):
            order.append(n)
    for c in order:
        if is_framer_faq(c):
            framer_faq(c, page)
            continue
        if c.get("data-framer-name") == "Smooth scroll":
            continue
        if not vtext(c) and not any(d.tag in ("img", "video") for d in c.iter()):
            continue
        cls = c.classes
        if "verdexo-section" in cls or "vx-proof" in cls or "vx-svc-strip" in cls:
            page.new_section(id=c.get("id"))
            process(c, page)
            if page.cur.get("heading") is None and "vx-svc-strip" in cls:
                page.cur["note"] = "service link strip (injected by verdexo-content.js)"
            continue
        name = c.get("data-framer-name")
        if name == "Hero section" and not any(d.tag == "form" for d in c.iter()):
            framer_section(c, page)
            continue
        if name in HOME_CARDS:
            cont, cnames, fn = HOME_CARDS[name]
            framer_section(c, page, cont, cnames, fn)
            continue
        framer_generic(c, page)


def framer_generic(c, page):
    s = page.new_section(framerName=c.get("data-framer-name"), id=c.get("id"))

    def rec(x):
        for k in x.children:
            if isinstance(k, str) or is_hidden(k):
                continue
            kc = k.classes
            if k.tag == "form":
                page.add("forms", form_fields(k))
                continue
            if "vx-thanks" in kc:
                continue
            if "vx-talk" in kc:
                sp = [x2 for x2 in k.children if isinstance(x2, Node) and x2.tag == "span"]
                if sp:
                    page.add("paragraphs", vtext(sp[0]))
                for a in k.iter():
                    if a.tag == "a":
                        page.add("ctas", cta_from_a(a, page))
                continue
            if "vx-office" in kc:
                b = [d for d in k.iter() if d.tag == "b"]
                ad = [d for d in k.iter() if d.tag == "address"]
                card = {"title": vtext(b[0]) if b else None, "text": "", "address": vtext(ad[0]) if ad else None,
                        "links": [{"label": vtext(a), "href": norm_href(a.get("href"))} for a in k.iter() if a.tag == "a"]}
                for l in card["links"]:
                    page.link(l["href"])
                page.add("cards", card)
                continue
            if any(cl.startswith(("vx-", "verdexo-")) for cl in kc):
                process_one(k, page)
                continue
            if k.tag in ("p", "h1", "h2", "h3", "h4", "h5", "h6") and not any(
                    d.tag in ("p", "h1", "h2", "h3") for d in k.iter() if d is not k):
                t = vtext(k, keep_decor=True)
                if not t:
                    continue
                if k.tag in ("h1", "h2", "h3", "h4", "h5") and s.get("heading") is None:
                    s["heading"], s["level"] = t, int(k.tag[1])
                elif EYEBROW_PRESET in kc and s.get("heading") is None:
                    s["eyebrow"] = t
                else:
                    page.add("paragraphs", t)
                continue
            if k.tag == "a":
                t = dedupe_hover(vtext(k, keep_decor=True))
                if t:
                    page.add("ctas", {"label": t, "href": norm_href(k.get("href"))})
                    page.link(k.get("href"))
                continue
            if k.tag in ("ul", "ol"):
                process_one(k, page)
                continue
            if k.tag == "img":
                page.image(k)
                continue
            if k.tag == "video":
                page.video(k)
                continue
            rec(k)
    rec(c)



# ---------------------------------------------------------------- head / meta
def head_meta(root):
    title = None
    meta = {}
    canonical = None
    ld = []
    for n in root.iter():
        if n.tag == "title" and title is None:
            title = n.text("").strip()
        elif n.tag == "meta":
            k = n.get("name") or n.get("property")
            if k and k not in meta:
                meta[k] = n.get("content")
        elif n.tag == "link" and (n.get("rel") or "").lower() == "canonical" and canonical is None:
            canonical = n.get("href")
        elif n.tag == "script" and (n.get("type") or "").lower() == "application/ld+json":
            raw = n.text("").strip()
            try:
                ld.append(json.loads(raw))
            except Exception as e:  # keep raw if invalid
                ld.append({"_unparsed": raw, "_error": str(e)})
    return title, meta, canonical, ld


# ---------------------------------------------------------------- per page
def clean_section(s):
    out = {}
    for k in ("heading", "level", "eyebrow", "id", "framerName", "note"):
        if s.get(k) is not None:
            out[k] = s[k]
    out.setdefault("heading", None)
    out.setdefault("level", None)
    out["paragraphs"] = s.get("paragraphs", [])
    out["lists"] = s.get("lists", [])
    out["cards"] = s.get("cards", [])
    out["ctas"] = s.get("ctas", [])
    for k in ("subheadings", "inlineLinks", "faqs", "stats", "facts", "quotes", "tabs", "forms", "buttons", "images", "uiLabels"):
        if s.get(k):
            out[k] = s[k]
    return out


def section_empty(s):
    return not any(s.get(k) for k in ("heading", "eyebrow", "paragraphs", "lists", "cards", "ctas", "faqs",
                                      "stats", "facts", "quotes", "forms", "images", "subheadings"))


def extract(slug, url, ptype, html):
    root = parse(html)
    css = " ".join(n.text("") for n in root.iter() if n.tag == "style")
    Ctx.desk_hidden = set(re.findall(r"@media\s*\(min-width:\s*1200px\)\s*\{\s*\.(hidden-[a-z0-9]+)", css))
    title, meta, canonical, ld = head_meta(root)
    page = Page()
    vx_main = [n for n in root.iter() if n.tag == "main" and "vx-about" in n.classes]
    template = None
    if vx_main:
        m = vx_main[0]
        template = "static-vx2" if "vx2" in m.classes else "static-vx"
        for c in m.children:
            if isinstance(c, str) or is_hidden(c):
                continue
            if c.tag in ("header", "section") or (c.tag == "div" and vtext(c)):
                page.new_section()
                if "vx2-facts" in c.classes:
                    page.cur["id"] = "facts"
                if c.get("id"):
                    page.cur["id"] = c.get("id")
                if c.tag == "header":
                    page.cur["id"] = "hero"
                process(c, page)
            elif c.tag == "nav":
                process_one(c, page)
    else:
        template = "framer"
        extract_framer_page(root, page)
    sections = [clean_section(s) for s in page.sections if not section_empty(s)]
    path = urlparse(url).path or "/"
    return {
        "url": url,
        "path": path,
        "slug": slug,
        "type": ptype,
        "template": template,
        "title": title,
        "metaDescription": meta.get("description"),
        "canonical": canonical,
        "ogImage": meta.get("og:image"),
        "ogTitle": meta.get("og:title"),
        "ogDescription": meta.get("og:description"),
        "robots": meta.get("robots"),
        "jsonLd": ld,
        "breadcrumbs": page.breadcrumbs,
        "onPageNav": page.on_page_nav,
        "sections": sections,
        "faqs": page.faqs,
        "stats": page.stats,
        "internalLinks": page.links,
        "images": page.images,
        "videos": page.videos,
    }


def main():
    C = sys.argv[1]
    os.makedirs(os.path.join(C, "pages"), exist_ok=True)
    n = 0
    only = set(sys.argv[2:])
    for line in open(os.path.join(C, "scripts", "urls.tsv"), encoding="utf-8"):
        url, ptype = line.rstrip("\n").split("\t")
        p = urlparse(url).path.strip("/")
        slug = p.replace("/", "__") or "home"
        if only and slug not in only:
            continue
        f = os.path.join(C, "raw", "rendered", slug + ".html")
        if not os.path.exists(f) or os.path.getsize(f) < 10000:
            f = os.path.join(C, "raw", slug + ".html")
        html = open(f, encoding="utf-8").read()
        data = extract(slug, url, ptype, html)
        data["source"] = os.path.relpath(f, C)
        with open(os.path.join(C, "pages", slug + ".json"), "w", encoding="utf-8") as o:
            json.dump(data, o, ensure_ascii=False, indent=2)
        n += 1
    print("wrote", n, "pages")


if __name__ == "__main__":
    main()
