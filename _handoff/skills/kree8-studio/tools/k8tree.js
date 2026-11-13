// Annotated DOM: tag, classes (Tailwind spells out the values), own text, size, inline style, media src.
(() => { try {
  const out = [];
  const walk = (e, d) => {
    if (d > 40 || /^(SCRIPT|STYLE|NOSCRIPT|LINK|META)$/.test(e.tagName)) return;
    const r = e.getBoundingClientRect();
    const own = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").replace(/\s+/g, " ").slice(0, 90);
    const cls = String(e.className?.baseVal ?? e.className ?? "");
    const st = e.getAttribute("style") || "";
    const src = e.currentSrc || e.getAttribute("src") || "";
    if (e.tagName.toLowerCase() === "svg") { out.push(" ".repeat(d) + "svg." + cls.slice(0, 80) + " [" + Math.round(r.width) + "x" + Math.round(r.height) + "]"); return; }
    out.push(" ".repeat(d) + e.tagName.toLowerCase() + (cls ? "." + cls.replace(/\s+/g, ".") : "") + " [" + Math.round(r.width) + "x" + Math.round(r.height) + "]" + (own ? ' "' + own + '"' : "") + (st ? ' style="' + st.slice(0, 200) + '"' : "") + (src && /IMG|VIDEO|SOURCE|IFRAME/.test(e.tagName) ? " src=" + src.split("?")[0].slice(-90) : "") + (e.alt ? ' alt="' + e.alt + '"' : ""));
    for (const c of e.children) walk(c, d + 1);
  };
  walk(document.body, 0);
  return out.join("\n");
} catch (err) { return "ERR " + err.message; } })()
