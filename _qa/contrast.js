// Contrast check: every visible element with its own text, against the nearest solid background.
// Gradient backgrounds use their first colour stop (an estimate); image/video backgrounds are skipped.
(() => {
  const parse = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const lum = ({ r, g, b }) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mix = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  function bgOf(el) {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (/url\(/.test(cs.backgroundImage) || e.tagName === "VIDEO") return null;
      // gradients drawn as thin underlines (sized in px/em or to 0) are not backgrounds
      const underline = cs.backgroundSize.split(",").every((sz) => !/^(auto|cover|contain|100% 100%|auto auto)$/.test(sz.trim()));
      if (cs.backgroundImage.includes("gradient") && !underline) {
        // average the stops of the last (base) gradient layer
        const lin = cs.backgroundImage.split(/,\s*(?=(?:linear|radial)-gradient)/).pop();
        const stops = (lin.match(/rgba?\([^)]+\)/g) || []).map(parse);
        if (stops.length) { const n = stops.length, c = stops.reduce((s, x) => ({ r: s.r + x.r / n, g: s.g + x.g / n, b: s.b + x.b / n, a: s.a + x.a / n }), { r: 0, g: 0, b: 0, a: 0 }); if (c.a > 0.05) { layers.push(c); if (c.a >= 0.9) break; } }
      }
      const c = parse(cs.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    let out = { r: 243, g: 246, b: 250, a: 1 };
    for (const l of layers.reverse()) out = mix(l, out);
    return out;
  }
  const bad = [];
  for (const el of document.querySelectorAll("body *")) {
    if (!/\S/.test([...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(""))) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!r.width || cs.visibility === "hidden" || el.closest("[hidden],dialog:not([open]),.hp,.skip,svg,.acard")) continue;
    let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; if (o < 0.5) continue;
    const bg = bgOf(el); if (!bg) continue;
    const fg = mix(parse(cs.color), bg);
    const L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize), large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
    if (ratio < (large ? 3 : 4.5)) bad.push(`${ratio.toFixed(2)} ${el.tagName.toLowerCase()}.${[...el.classList].join(".")} "${el.textContent.trim().slice(0, 40)}"`);
  }
  return bad;
})();
