"""Build content/site-chrome.json: header/nav, menus, footer, floating buttons, closing CTA, contact details.
Static-page chrome is read from raw/rendered/about.html, Framer-page chrome from raw/rendered/home.html.
The Framer pop-out menu only exists in the DOM while open, so its text was read in the browser
(menu opened on https://verdexoventures.com/ on 2026-10-26) and is recorded below verbatim."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extract as X
from dom import parse, Node

C = sys.argv[1]


def load(slug):
    html = open(os.path.join(C, "raw", "rendered", slug + ".html"), encoding="utf-8").read()
    root = parse(html)
    css = " ".join(n.text("") for n in root.iter() if n.tag == "style")
    X.Ctx.desk_hidden = set(re.findall(r"@media\s*\(min-width:\s*1200px\)\s*\{\s*\.(hidden-[a-z0-9]+)", css))
    return root


def vis(n, stop):
    return X.visible_chain(n, stop)


def footer_data(root):
    ft = [n for n in root.iter() if n.tag == "footer" and not X.is_hidden(n) and X.visible_chain(n, None)
          and n.get("data-framer-name") == "Desktop"]
    ft = [f for f in ft if not any(X.is_hidden(a) for a in f.ancestors())][0]
    out = {"logo": None, "tagline": None, "getInTouch": None, "followUs": None, "columns": [], "bottomWordmark": None}
    for img in ft.iter():
        if img.tag == "img" and "verdexo-logo" in img.classes:
            out["logo"] = {"src": img.get("src"), "alt": img.get("alt"), "href": "/"}
            break
    fc = [n for n in ft.iter() if "vx-footer-contact" in n.classes]
    if fc:
        lab = [n for n in fc[0].iter() if "vx-fc-label" in n.classes]
        out["getInTouch"] = {"label": X.vtext(lab[0]) if lab else None,
                             "links": [{"label": X.vtext(a), "href": a.get("href")} for a in fc[0].iter()
                                       if a.tag == "a" and vis(a, ft)]}
    # walk visible p/a in order for tagline, follow, columns
    seq = []
    for n in ft.iter():
        if not vis(n, ft) or any("vx-footer-contact" in a.classes for a in n.ancestors()):
            continue
        if n.tag == "a" and X.vtext(n):
            seq.append(("a", X.dedupe_hover(X.vtext(n)), n.get("href")))
        elif n.tag == "p" and not any(a.tag == "a" for a in n.ancestors()):
            seq.append(("p", X.vtext(n), None))
    col = None
    for kind, t, href in seq:
        if kind == "p":
            if t in ("Main Links", "Other Pages", "Other Info"):
                col = {"heading": t, "links": []}
                out["columns"].append(col)
            elif t.startswith("Follow us"):
                out["followUs"] = {"label": t, "links": []}
                col = None
            elif out["tagline"] is None and len(t) > 30:
                out["tagline"] = t
            elif t == "Verdexo":
                out["bottomWordmark"] = t
        else:
            if href == "/" and t == "Verdexo":
                continue
            if col is not None:
                col["links"].append({"label": t, "href": X.norm_href(href)})
            elif out["followUs"] is not None and "instagram" in (href or ""):
                out["followUs"]["links"].append({"label": t, "href": href})
    return out


def closing_cta(root):
    secs = [n for n in root.iter() if X.is_closing_cta(n) and X.visible_chain(n, None)
            and not any(X.is_hidden(a) for a in n.ancestors())]
    s = secs[0]
    blocks = [(el, t) for el, t in X.framer_blocks(s) if t]
    out = {"eyebrow": None, "heading": None, "text": None, "ctas": [], "tileLabels": [], "videos": []}
    for el, t in blocks:
        if el.tag == "a":
            out["ctas"].append({"label": t, "href": X.norm_href(el.get("href"))})
        elif el.tag == "h2":
            out["heading"] = t
        elif out["heading"] is None:
            out["eyebrow"] = t
        elif out["text"] is None and len(t) > 30:
            out["text"] = t
        else:
            out["tileLabels"].append(t)
    for v in s.iter():
        if v.tag == "video":
            src = v.get("src") or v.get("data-vx-src")
            if src and src not in out["videos"]:
                out["videos"].append(src)
    for img in s.iter():
        if img.tag == "img" and X.visible_chain(img, s):
            out["backgroundImage"] = {"src": img.get("src"), "alt": img.get("alt")}
            break
    return out


about = load("about")
static_menu = [n for n in about.iter() if n.tag == "nav" and "vx-ab-menu" in n.classes][0]
navbar = [n for n in about.iter() if "vx-bp-d" in n.classes and n.get("data-framer-name") == "Navbar"][0]
logo = [i for i in navbar.iter() if i.tag == "img" and "verdexo-logo" in i.classes][0]
book = [a for a in navbar.iter() if a.tag == "a" and a.get("href") == "/contact"][0]
floats = [n for n in about.iter() if "vx-float" in n.classes][0]
static_footer = footer_data(about)
static_cta = closing_cta(about)

home = load("home")
home_footer = footer_data(home)
home_cta = closing_cta(home)

chrome = {
    "_notes": [
        "Captured from the rendered pages (verdexo-content.js applied), desktop breakpoint.",
        "Every page shares the same header bar, footer and closing call-to-action band; these are excluded from pages/*.json sections.",
        "Static pages (all except / and /contact) use a plain-HTML menu (staticMenu). The Framer pages (/ and /contact) use Framer's pop-out menu (framerMenu), read in the browser with the menu open.",
        "No copyright line, legal links, privacy link or company registration text appears in the header, menus or footer of any extracted page.",
    ],
    "brand": {
        "name": "Verdexo",
        "logoDark": {"src": logo.get("src"), "alt": logo.get("alt")},
        "logoLight": static_footer["logo"],
        "logoLinkAriaLabel": [a for a in navbar.iter() if a.tag == "a" and a.get("href") == "/"][0].get("aria-label"),
    },
    "header": {
        "logoHref": "/",
        "menuButton": {"ariaLabel": "Open menu"},
        "cta": {"label": X.dedupe_hover(X.vtext(book)), "href": "/contact"},
    },
    "staticMenu": [{"label": X.vtext(a), "href": a.get("href")} for a in static_menu.iter() if a.tag == "a"],
    "framerMenu": {
        "source": "browser, menu opened on / (Framer dropdown; links rewritten by verdexo-content.js)",
        "columns": [
            {"heading": "Main Links", "links": [
                {"label": "About", "href": "/about"}, {"label": "Services", "href": "/services"},
                {"label": "Process", "href": "/#process"}, {"label": "Pricing", "href": "/#pricing"},
                {"label": "Who We Help", "href": "/#testimonials"}]},
            {"heading": "Other Pages", "links": [
                {"label": "Our Work", "href": "/#our-work"}, {"label": "Contact", "href": "/contact"},
                {"label": "Locations", "href": "/locations"}]},
        ],
        "followUs": {"label": "Follow us on", "links": [{"label": "Instagram", "href": "https://www.instagram.com/verdexomedia/"}]},
        "card": {
            "pill": "Free discovery call",
            "heading": "Let’s turn your marketing into calls and bookings.",
            "text": "Tell us where things stand and we’ll show you what we’d change first. We reply within one working day.",
            "stats": [{"value": "34.5K", "label": "conversions from one Google Ads account"},
                      {"value": "₹4.77", "label": "average cost per click"}],
            "ctas": [{"label": "Book a discovery call", "href": "/contact"},
                     {"label": "Chat on WhatsApp", "href": "https://wa.me/919830092595?text=Hi%20Verdexo%2C%20I%20found%20you%20on%20your%20website%20and%20would%20like%20to%20know%20more."}],
        },
    },
    "footer": static_footer,
    "footerOnFramerPages": home_footer if home_footer != static_footer else "same as footer",
    "closingCta": static_cta,
    "closingCtaOnFramerPages": home_cta if home_cta != static_cta else "same as closingCta",
    "floatingButtons": [{"label": X.vtext(a), "ariaLabel": a.get("aria-label"), "href": a.get("href")}
                        for a in floats.iter() if a.tag == "a"],
    "contact": {
        "phone": "+91 98300 92595",
        "phoneHref": "tel:+919830092595",
        "whatsapp": "https://wa.me/919830092595",
        "whatsappPrefill": "Hi Verdexo, I found you on your website and would like to know more.",
        "email": "verdexoworks1@gmail.com",
        "address": "7, Grant Ln, Esplanade, Bow Barracks, Kolkata, West Bengal 700012",
        "addressShortVariant": "7, Grant Ln, Esplanade, Bow Barracks, Kolkata 700012",
        "mapLink": "https://share.google/WbLYNF1B6xNtk5aRm",
        "replyPromise": "We’ll reply within one working day.",
        "source": "footer 'Get in touch' block, contact page, verdexo-content.js CONTACT/OFFICE constants",
    },
    "social": [{"label": "Instagram", "href": "https://www.instagram.com/verdexomedia/"}],
    "socialHiddenByCss": ["Facebook link to https://facebook.com (template placeholder) is hidden with display:none by verdexo-content.css"],
    "organizationJsonLd": None,
    "legal": None,
}

# Organization block from the homepage JSON-LD (name, address, sameAs, languages)
hp = json.load(open(os.path.join(C, "pages", "home.json"), encoding="utf-8"))
for block in hp["jsonLd"]:
    for g in block.get("@graph", [block]):
        t = g.get("@type")
        if (isinstance(t, list) and "Organization" in t) or t == "Organization":
            chrome["organizationJsonLd"] = g

with open(os.path.join(C, "site-chrome.json"), "w", encoding="utf-8") as o:
    json.dump(chrome, o, ensure_ascii=False, indent=2)
print(json.dumps(chrome, ensure_ascii=False, indent=1)[:6000])
