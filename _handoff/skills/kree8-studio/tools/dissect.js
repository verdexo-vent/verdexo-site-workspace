// Dissects the current page: design tokens actually in use, motion, libraries, and the section outline.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // 1. Find what scrolls: the window, or the biggest inner scroller (app-shell layouts).
  const cands = [...document.querySelectorAll("*")].filter((e) => { const s = getComputedStyle(e); return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 200; });
  cands.sort((a, b) => b.scrollHeight - a.scrollHeight);
  const root = document.documentElement.scrollHeight > innerHeight + 200 ? null : cands[0] || null;
  const H = root ? root.scrollHeight : document.documentElement.scrollHeight;
  const go = (y) => (root ? (root.scrollTop = y) : scrollTo(0, y));
  for (let y = 0; y < H; y += Math.round(innerHeight * 0.6)) { go(y); await sleep(260); }
  go(H); await sleep(500); go(0); await sleep(400);

  const els = [...document.querySelectorAll("body *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  const tally = (m, k) => { if (k) m[k] = (m[k] || 0) + 1; };
  const top = (m, n = 40) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n);
  const color = {}, bg = {}, type = {}, radius = {}, shadow = {}, border = {}, family = {}, transition = {}, animation = {}, gradients = {}, filters = {}, backdrop = {}, blend = {}, transforms = {};
  for (const e of els) {
    const s = getComputedStyle(e);
    const own = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (own) { tally(color, s.color); tally(type, `${s.fontFamily.split(",")[0].replace(/["']/g, "")} | ${s.fontSize} / ${s.lineHeight} | w${s.fontWeight} | ls ${s.letterSpacing} | ${s.textTransform !== "none" ? s.textTransform : ""}${s.fontStyle === "italic" ? " italic" : ""}`); tally(family, s.fontFamily); }
    if (s.backgroundColor !== "rgba(0, 0, 0, 0)") tally(bg, s.backgroundColor);
    if (s.backgroundImage !== "none" && /gradient/.test(s.backgroundImage)) tally(gradients, s.backgroundImage.slice(0, 220));
    if (s.borderRadius !== "0px") tally(radius, s.borderRadius);
    if (s.boxShadow !== "none") tally(shadow, s.boxShadow);
    if (s.borderTopWidth !== "0px" && s.borderTopStyle !== "none") tally(border, `${s.borderTopWidth} ${s.borderTopStyle} ${s.borderTopColor}`);
    if (s.transitionDuration !== "0s") tally(transition, `${s.transitionProperty} | ${s.transitionDuration} | ${s.transitionTimingFunction}`);
    if (s.animationName !== "none") tally(animation, `${s.animationName} | ${s.animationDuration} | ${s.animationTimingFunction} | ${s.animationIterationCount}`);
    if (s.filter !== "none") tally(filters, s.filter);
    if (s.backdropFilter && s.backdropFilter !== "none") tally(backdrop, s.backdropFilter);
    if (s.mixBlendMode !== "normal") tally(blend, s.mixBlendMode);
    if (s.transform !== "none" && !/matrix\(1, 0, 0, 1,/.test(s.transform)) tally(transforms, s.transform.slice(0, 80));
  }
  // 2. Stylesheets: keyframes, custom properties, font faces (where readable).
  const keyframes = {}, vars = {}, faces = [];
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch { continue; }
    const walk = (rs) => { for (const r of rs) {
      if (r.type === 7) keyframes[r.name] = r.cssText.replace(/\s+/g, " ").slice(0, 600);
      else if (r.type === 5) faces.push(r.cssText.replace(/\s+/g, " ").slice(0, 220));
      else if (r.selectorText === ":root" || r.selectorText === ":root, :host" || r.selectorText === "html") for (const p of r.style) if (p.startsWith("--")) vars[p] = r.style.getPropertyValue(p).trim();
      if (r.cssRules) walk(r.cssRules);
    } };
    walk(rules);
  }
  // 3. Libraries and motion engines.
  const w = window;
  const libs = { gsap: !!w.gsap, gsapVersion: w.gsap?.version, ScrollTrigger: !!(w.ScrollTrigger || w.gsap?.plugins?.scrollTrigger), lenis: !!(w.lenis || w.Lenis || document.querySelector(".lenis, html.lenis")), locomotive: !!document.querySelector("[data-scroll-container]"), framer: !!document.querySelector("[data-framer-name], [data-framer-component-type]") || !!w.__framer_importFromPackage, framerMotionStyles: document.querySelectorAll('[style*="will-change: transform"], [style*="opacity: 0"]').length, lottie: !!(w.lottie || w.bodymovin || document.querySelector("lottie-player, dotlottie-player, [data-animation-path]")), three: !!(w.THREE || w.__THREE__), spline: !!document.querySelector("spline-viewer, canvas[data-engine]"), rive: !!(w.rive || document.querySelector("canvas.rive")), swiper: !!document.querySelector(".swiper"), next: !!w.next || !!document.getElementById("__next"), nuxt: !!w.__NUXT__, webflow: !!w.Webflow || !!document.documentElement.dataset.wfPage, canvases: document.querySelectorAll("canvas").length, videos: document.querySelectorAll("video").length, svgs: document.querySelectorAll("svg").length, scripts: [...document.scripts].map((s) => s.src).filter(Boolean).map((s) => s.split("/").slice(2, 3)[0] + "/" + s.split("/").pop().split("?")[0]).slice(0, 40) };
  // 4. Section outline: big direct blocks of the main content, in order.
  const main = document.querySelector("main") || root || document.body;
  const blocks = [...main.querySelectorAll(":scope > *, :scope > * > section, section")].filter((e, i, a) => a.indexOf(e) === i && e.getBoundingClientRect().height > 180);
  const outline = blocks.slice(0, 40).map((e) => { const s = getComputedStyle(e); const hd = e.querySelector("h1,h2,h3"); return { tag: e.tagName, cls: (e.className?.baseVal ?? e.className ?? "").toString().slice(0, 80), h: Math.round(e.getBoundingClientRect().height), bg: s.backgroundColor, bgi: s.backgroundImage.slice(0, 100), heading: hd ? hd.textContent.trim().replace(/\s+/g, " ").slice(0, 100) : "", text: e.innerText.trim().replace(/\s+/g, " ").slice(0, 200) }; });
  const fontsLoaded = [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`))];
  return { url: location.href, title: document.title, scrollRoot: root ? (root.id || root.className.toString().slice(0, 60)) : "window", height: H, fontsLoaded, faces: faces.slice(0, 20), vars, libs, type: top(type, 45), family: top(family, 10), color: top(color, 25), bg: top(bg, 30), gradients: top(gradients, 15), radius: top(radius, 20), shadow: top(shadow, 20), border: top(border, 15), transition: top(transition, 30), animation: top(animation, 30), keyframes, filters: top(filters, 10), backdrop: top(backdrop, 10), blend: top(blend), transforms: top(transforms, 15), outline };
})()
