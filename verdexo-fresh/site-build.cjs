// Builds the full Verdexo site into verdexo-fresh/site/ from the v9 home + contact pages and the brief's page data.
// Run: node verdexo-fresh/site-build.cjs   (then serve verdexo-fresh/site as the web root)
const fs = require("fs"), path = require("path");
const ROOT = __dirname, OUT = path.join(ROOT, "site"), V9 = path.join(ROOT, "v9");
const DATA = path.join(ROOT, "..", "verdexo-brief", "data", "pages");
const PROD = process.argv.includes("--prod"); // drops noindex for launch

const rm = (p) => fs.rmSync(p, { recursive: true, force: true });
const mk = (p) => fs.mkdirSync(p, { recursive: true });
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const WA = (where) => `https://wa.me/919830092595?text=${encodeURIComponent(`Hi Verdexo, I found you on your website (${where}) and would like to know more.`)}`;

// ---------- shared shell taken from the v9 home page ----------
const home = fs.readFileSync(path.join(V9, "index.html"), "utf8");
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error("marker " + a); return s.slice(i, j + b.length); };
let SPRITE = cut(home, "<!--SPRITE-->", "<!--/SPRITE-->");
let HEADER = cut(home, "<!--HEADER-->", "<!--/HEADER-->");
let FORM = cut(home, "<!--FORM-->", "<!--/FORM-->");
let FOOTER = cut(home, "<!--FOOTER-->", "<!--/FOOTER-->");
let TAIL = cut(home, "<!--TAIL-->", "<!--/TAIL-->");
const cssV = (home.match(/v9\.css\?v=(\d+)/) || [])[1], jsV = (home.match(/v9\.js\?v=(\d+)/) || [])[1];

// one nav for every page
const NAV = `<a href="/services">Services</a><a href="/#results">Results</a><a href="/#work">Work</a><a href="/about">About</a><a href="/locations">Locations</a>`;
const fixLinks = (s) => s
  .replace(/<nav class="links" aria-label="Main">[\s\S]*?<\/nav>/, `<nav class="links" aria-label="Main">${NAV}</nav>`)
  .replace(/<div class="drawer" id="drawer" hidden>\s*<nav aria-label="Menu">[\s\S]*?<\/nav>/, `<div class="drawer" id="drawer" hidden>\n  <nav aria-label="Menu">${NAV}<a href="/contact">Contact</a></nav>`)
  .replace(/\/v9\/contact\/?/g, "/contact").replace(/href="\/v9\/#/g, 'href="/#').replace(/href="\/v9\/"/g, 'href="/"')
  .replace(/\/v9\/v9\.css/g, "/assets/v9.css").replace(/\/v9\/v9\.js/g, "/assets/v9.js");
HEADER = fixLinks(HEADER); FOOTER = fixLinks(FOOTER); TAIL = fixLinks(TAIL);

// ---------- helpers ----------
const IMG = { "/media/team/ceo.jpg": "/media/webp/team-ceo.webp", "/media/team/cmo.jpg": "/media/webp/team-cmo.webp", "/media/team/cto.jpg": "/media/webp/team-cto.webp" };
const resultImg = (src) => { const m = src.match(/\/media\/results\/(.+)\.jpg$/); return m ? `/media/webp/${m[1]}-1100.webp` : null; };
const emph = (h) => { // violet on the clause after the first comma or colon, if there is one
  const e = esc(h), m = e.match(/^(.{8,}?[,:])\s(.{6,})$/);
  return m ? `${m[1]} <em>${m[2]}</em>` : e;
};
const linkify = (text, links = []) => {
  let t = esc(text);
  for (const l of links) { const k = esc(l.text); const i = t.indexOf(k); if (i >= 0 && !t.slice(0, i).includes(`>${k}<`)) t = t.slice(0, i) + `<a class="inl" href="${esc(l.href)}">${k}</a>` + t.slice(i + k.length); }
  return t;
};
const arrow = `<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>`;
const isInternal = (h) => h && h.startsWith("/");

function renderCards(cards, sec) {
  const out = [];
  const people = cards.filter((c) => c.images && c.images[0] && IMG[c.images[0].src]);
  if (people.length) {
    out.push(`<div class="pg-people">${people.map((c) => `<figure><img src="${IMG[c.images[0].src]}" alt="${esc(c.title)}" width="480" height="600" decoding="async"><figcaption><b>${esc(c.title)}</b><span>${esc(c.eyebrow || "")}</span></figcaption></figure>`).join("")}</div>`);
  }
  const rest = cards.filter((c) => !people.includes(c));
  const glance = rest.filter((c) => !c.link && !c.address && Array.isArray(c.items) && c.items.length && typeof c.items[0] === "string" && !c.text);
  for (const c of glance) out.push(`<div class="pg-glance"><p class="pg-k">${esc(c.title)}</p><ul class="ticks">${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`);
  const visits = rest.filter((c) => c.address);
  for (const c of visits) out.push(`<div class="pg-visit"><p class="pg-k">${esc(c.title)}</p><address>${esc(c.address)}</address>${c.text ? `<p>${esc(c.text)}</p>` : ""}<p class="pg-vl">${(c.links || []).map((l) => `<a class="link" href="${esc(l.href)}"${isInternal(l.href) ? "" : ' target="_blank" rel="noopener"'}><span>${esc(l.label.replace(/\s*→$/, ""))}</span>${arrow}</a>`).join("")}</p></div>`);
  const groups = rest.filter((c) => Array.isArray(c.items) && c.items.length && typeof c.items[0] === "object");
  for (const g of groups) out.push(`<div class="pg-group"><h3 class="h3">${esc(g.title)}</h3>${g.text ? `<p class="pg-gt">${esc(g.text)}</p>` : ""}<ul class="pg-links">${g.items.map((i) => `<li><a href="${esc(i.link)}"><span class="t">${esc(i.title)}</span><span class="d">${esc(i.text || "")}</span>${arrow}</a></li>`).join("")}</ul></div>`);
  const links = rest.filter((c) => c.link && !groups.includes(c) && !/\.(jpg|png|webp)$/.test(c.link));
  if (links.length) out.push(`<ul class="pg-links">${links.map((c) => `<li><a href="${esc(c.link)}">${c.eyebrow ? `<span class="e">${esc(c.eyebrow)}</span>` : ""}<span class="t">${esc(c.title)}</span><span class="d">${esc(c.text || "")}</span>${arrow}</a></li>`).join("")}</ul>`);
  const results = rest.filter((c) => c.images && c.images[0] && resultImg(c.images[0].src));
  if (results.length) out.push(`<div class="pg-results">${results.map((c) => `<figure><div class="pane"><div class="pane-in"><img src="${resultImg(c.images[0].src)}" alt="${esc(c.images[0].alt)}" loading="lazy" decoding="async" width="1100" height="600"></div></div><figcaption><b>${esc(c.title)}</b> ${esc(c.text || "")}</figcaption></figure>`).join("")}</div>`);
  const used = new Set([...people, ...glance, ...visits, ...groups, ...links, ...results]);
  const plain = rest.filter((c) => !used.has(c) && (c.title || c.text) && !c.video && !c.price);
  if (plain.length) {
    const numbered = plain.some((c) => c.number || (c.eyebrow && /^\d+$/.test(c.eyebrow)));
    out.push(`<ol class="pg-list${numbered ? " num" : ""}">${plain.map((c, i) => `<li>${numbered ? `<span class="n">${esc(c.number || String(c.eyebrow).padStart(2, "0") || String(i + 1).padStart(2, "0"))}</span>` : ""}<div><h3 class="h3">${esc(c.title)}</h3>${c.text ? `<p>${esc(c.text)}</p>` : ""}</div></li>`).join("")}</ol>`);
  }
  return out.join("\n");
}

function renderFaqs(faqs) {
  return `<div class="qa">${faqs.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}<span class="pm" aria-hidden="true"></span></summary><p class="a">${esc(f.a)}</p></details>`).join("")}</div>`;
}

function renderSection(s, page, idx) {
  const isFaq = /question|faq/i.test(s.heading || "") && page.faqs && page.faqs.length;
  const hasBody = s.paragraphs.length || s.lists.length || s.cards.length || (s.stats && s.stats.length) || (s.quotes && s.quotes.length) || (s.facts && s.facts.length);
  if (!s.heading && !hasBody) return "";
  if (isFaq) { page._faqDone = true; return `<section class="station pg-sec pg-faq" id="faq"><div class="wrap"><div class="center-head" data-in><h2 class="h2">${emph(s.heading)}</h2></div>${renderFaqs(page.faqs)}</div></section>`; }
  if (!hasBody) return "";
  const body = [];
  for (const p of s.paragraphs.filter((x) => !/^Scroll to move/.test(x))) body.push(`<p>${linkify(p, s.inlineLinks)}</p>`);
  for (const l of s.lists) { const items = Array.isArray(l) ? l : l.items || []; if (!items.length) continue;
    if (items.every((i) => i && i.href)) body.push(`<ul class="pg-chips">${items.map((i) => `<li><a href="${esc(i.href)}">${esc(i.text)}${arrow}</a></li>`).join("")}</ul>`);
    else body.push(`<ul class="ticks">${items.map((i) => `<li>${i && i.href ? `<a class="inl" href="${esc(i.href)}">${esc(i.text)}</a>` : esc(typeof i === "string" ? i : i.text || i.title)}</li>`).join("")}</ul>`); }
  if (s.ctas && s.ctas.length) body.push(`<p class="pg-vl">${s.ctas.map((c) => `<a class="link" href="${esc(c.href)}"${isInternal(c.href) ? "" : ' target="_blank" rel="noopener"'}><span>${esc(c.label)}</span>${arrow}</a>`).join("")}</p>`);
  if (s.facts && s.facts.length) body.push(`<dl class="pg-facts">${s.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>`);
  if (s.stats && s.stats.length) body.push(`<ul class="pg-stats">${s.stats.map((x) => `<li><b>${esc(x.value)}</b><span>${esc(x.label)}</span></li>`).join("")}</ul>`);
  if (s.quotes && s.quotes.length) body.push(s.quotes.map((q) => `<blockquote class="pg-quote"><p>${esc(q.text)}</p><cite>${esc(q.cite || "")}</cite></blockquote>`).join(""));
  const cards = renderCards(s.cards, s);
  const wide = s.cards.length > 3 || s.cards.some((c) => c.link || c.images);
  if (!s.heading) return `<section class="station pg-sec pg-plain"><div class="wrap"><div class="pg-body" data-in>${body.join("")}${cards}</div></div></section>`;
  return `<section class="station pg-sec${wide ? " wide" : ""}"${s.id && s.id !== "hero" ? ` id="${esc(s.id)}"` : ""}><div class="wrap pg-grid"><div class="pg-head" data-in>${s.eyebrow ? `<p class="pg-eye">${esc(s.eyebrow)}</p>` : ""}<h2 class="h2">${emph(s.heading)}</h2></div><div class="pg-body" data-in>${body.join("")}${cards}</div></div></section>`;
}

function crumbs(page) {
  const b = page.breadcrumbs || [];
  if (b.length < 2) return "";
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${b.map((x, i) => `<li>${x.href && i < b.length - 1 ? `<a href="${esc(x.href)}">${esc(x.label)}</a>` : `<span aria-current="page">${esc(x.label)}</span>`}</li>`).join("")}</ol></nav>`;
}

function shell({ title, desc, canonical, jsonLd, body, ogTitle, ogDesc }) {
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
${PROD ? `<meta name="robots" content="index, follow, max-image-preview:large">` : `<meta name="robots" content="noindex">`}
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Verdexo Ventures">
<meta property="og:title" content="${esc(ogTitle || title)}"><meta property="og:description" content="${esc(ogDesc || desc)}">
<meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="https://verdexoventures.com/media/brand/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f6f5fb">
<link rel="icon" href="/media/brand/icon-round.png">
<link rel="preconnect" href="https://api.fontshare.com"><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&amp;f[]=general-sans@400,500,600&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/v9.css?v=${cssV}">
<script>document.documentElement.classList.add("js");if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(navigator.hardwareConcurrency||8)>4)document.documentElement.classList.add("fx")</script>
${(jsonLd || []).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>
<body class="inner">
${SPRITE}<a class="skip" href="#main">Skip to content</a>

${HEADER}

<main id="main">
${body}
</main>

${TAIL}
<script src="/assets/v9.js?v=${jsV}" defer></script>
</body>
</html>
`;
}

const FINAL = (where) => `<section class="final" id="contact" aria-labelledby="h-final">
    <div class="wrap">
      <div class="final-head" data-in>
        <h2 class="h2" id="h-final">Let's get you more <em>calls and bookings.</em></h2>
        <p class="lead">Tell us what you need in two quick steps. We'll look at how customers find and contact you today, and send you a plan. No hard sell.</p>
      </div>
      <div class="form-home" data-home data-in>
        ${FORM}
      </div>
      <p class="talk">Prefer to talk? Call <a href="tel:+919830092595">+91 98300 92595</a> or <a href="${WA(where)}" target="_blank" rel="noopener">WhatsApp us</a>.</p>
      ${FOOTER}
    </div>
  </section>`;

function buildPage(page) {
  const [hero, ...rest] = page.sections;
  const h = hero && hero.level === 1 ? hero : { heading: page.title.split(" | ")[0], paragraphs: [page.metaDescription], ctas: [] };
  let secs = h === hero ? rest : page.sections;
  if (secs[0] && !secs[0].heading && secs[0].facts && !secs[0].paragraphs.length && !secs[0].cards.length) { h.facts = secs[0].facts; secs = secs.slice(1); }
  page._faqDone = false;
  const where = page.path.replace(/^\//, "") || "home";
  let body = `<section class="hero pg-hero" aria-labelledby="h1">
    <div class="wrap"><div class="hero-copy">
      ${crumbs(page)}
      ${h.eyebrow ? `<p class="step pg-step">${esc(h.eyebrow)}</p>` : ""}
      <h1 class="h1" id="h1">${emph(h.heading)}</h1>
      ${h.paragraphs.map((p) => `<p class="lead">${linkify(p, h.inlineLinks)}</p>`).join("")}
      ${h.facts && h.facts.length ? `<dl class="pg-facts hero-facts">${h.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>` : ""}
      <div class="cta">
        <button class="btn btn-violet" type="button" data-plan="${esc(where)}">Get my free growth plan <svg class="ic go" aria-hidden="true"><use href="#i-arrow"/></svg></button>
        <a class="btn btn-white" href="${WA(where)}" target="_blank" rel="noopener"><svg class="ic" aria-hidden="true"><use href="#m-wa"/></svg>Chat on WhatsApp</a>
      </div>
      <div class="faces"><span class="fc"><img src="/media/webp/av-ceo.webp" alt="" width="40" height="40"><img src="/media/webp/av-cmo.webp" alt="" width="40" height="40"><img src="/media/webp/av-cto.webp" alt="" width="40" height="40"></span><p class="quiet">Free, no obligation. You talk to the founders.</p></div>
    </div></div>
  </section>\n`;
  secs.forEach((s, i) => { body += renderSection(s, page, i) + "\n"; });
  if (!page._faqDone && page.faqs && page.faqs.length) body += `<section class="station pg-sec pg-faq" id="faq"><div class="wrap"><div class="center-head" data-in><h2 class="h2">Questions <em>people ask</em></h2></div>${renderFaqs(page.faqs)}</div></section>\n`;
  body += FINAL(where);
  return shell({ title: page.title, desc: page.metaDescription, canonical: page.canonical, jsonLd: page.jsonLd, body, ogTitle: page.ogTitle, ogDesc: page.ogDescription });
}

// ---------- build ----------
rm(OUT); mk(OUT); mk(path.join(OUT, "assets"));
fs.cpSync(path.join(ROOT, "media"), path.join(OUT, "media"), { recursive: true });
fs.copyFileSync(path.join(V9, "v9.css"), path.join(OUT, "assets", "v9.css"));
fs.copyFileSync(path.join(V9, "v9.js"), path.join(OUT, "assets", "v9.js"));
const ogSrc = path.join(ROOT, "..", "verdexo-brief", "assets", "brand", "og-image.jpg");
if (fs.existsSync(ogSrc)) fs.copyFileSync(ogSrc, path.join(OUT, "media", "brand", "og-image.jpg"));

const write = (p, html) => { const d = path.join(OUT, p); mk(d); fs.writeFileSync(path.join(d, "index.html"), html); };
const finishMain = (html) => { // home and contact keep their own design; swap paths and nav
  html = html.replace(/<header class="bar"[\s\S]*?<!--\/HEADER-->/, HEADER.replace("<!--HEADER-->", ""))
    .replace(/<!--FOOTER-->[\s\S]*?<!--\/FOOTER-->/, FOOTER).replace(/<!--TAIL-->[\s\S]*?<!--\/TAIL-->/, TAIL);
  html = fixLinks(html);
  if (PROD) html = html.replace(`<meta name="robots" content="noindex">`, `<meta name="robots" content="index, follow, max-image-preview:large">`);
  return html;
};
write("", finishMain(home));
write("contact", finishMain(fs.readFileSync(path.join(V9, "contact", "index.html"), "utf8")));

const pages = fs.readdirSync(DATA).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(fs.readFileSync(path.join(DATA, f), "utf8")));
let n = 2;
for (const p of pages) { if (p.path === "/" || p.path === "/contact") continue; write(p.path.replace(/^\//, ""), buildPage(p)); n++; }

// redirects, sitemap, robots, 404
const R = [["/locations/kolkata", "/digital-marketing-agency-kolkata"], ["/locations/bengaluru", "/digital-marketing-agency-bangalore"], ["/locations/delhi-ncr", "/digital-marketing-agency-delhi"]];
const sub = { "seo": "seo-company", "google-ads": "google-ads-agency", "ai-automation": "ai-automation-agency", "social-media-marketing": "social-media-marketing-agency", "website-development": "website-development-company" };
const cityKey = { kolkata: "kolkata", bengaluru: "bangalore", "delhi-ncr": "delhi" };
let ht = "Options -MultiViews\nDirectorySlash Off\nRewriteEngine On\n\n# old URLs (301)\n";
for (const [a, b] of R) ht += `Redirect 301 ${a} ${b}\n`;
for (const c of Object.keys(cityKey)) for (const s of Object.keys(sub)) ht += `Redirect 301 /locations/${c}/${s} /${sub[s]}-${cityKey[c]}\n`;
ht += `\n# serve /path from /path/index.html without a trailing slash\nRewriteCond %{REQUEST_FILENAME} -d\nRewriteCond %{REQUEST_FILENAME}/index.html -f\nRewriteRule ^(.+?)/?$ $1/index.html [L]\n\nErrorDocument 404 /404.html\n`;
fs.writeFileSync(path.join(OUT, ".htaccess"), ht);
const urls = ["/", "/contact", ...pages.map((p) => p.path).filter((u) => u !== "/" && u !== "/contact")];
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>https://verdexoventures.com${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nDisallow: /leads/\n\nSitemap: https://verdexoventures.com/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, "404.html"), shell({ title: "Page not found | Verdexo", desc: "This page doesn't exist.", canonical: "https://verdexoventures.com/404", jsonLd: [], body: `<section class="hero pg-hero" aria-labelledby="h1"><div class="wrap"><div class="hero-copy"><p class="step pg-step">404</p><h1 class="h1" id="h1">This page <em>isn't here.</em></h1><p class="lead">It may have moved. Try the home page or our services, or just talk to us.</p><div class="cta"><a class="btn btn-violet" href="/">Go to the home page ${arrow}</a><a class="btn btn-white" href="/services">See services</a></div></div></div></section>\n${FINAL("404")}` }));
console.log(`built ${n} pages + 404 into ${OUT}`);
