(async () => {
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
  scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
  document.querySelectorAll(".rv").forEach(e => e.classList.add("seen"));
  const W = innerWidth, out = { w: W, sw: document.documentElement.scrollWidth, over: [], clip: [], small: [], tiny: [] };
  const skip = (el) => el.closest(".track, .arc, .tick, .ticker ul, .wordmark, .sw-pill, .acard, .rot, [aria-hidden=true]");
  const desc = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "") + (el.textContent ? " '" + el.textContent.trim().slice(0, 30) + "'" : "");
  for (const el of document.querySelectorAll("body *")) {
    if (skip(el)) continue;
    const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") continue;
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    if (r.right > W + 1 || r.left < -1) { let p = el.parentElement, clipped = false; while (p && p !== document.body) { const pc = getComputedStyle(p); if (/hidden|clip|auto|scroll/.test(pc.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= W + 1 && pr.left >= -1) { clipped = true; break; } } p = p.parentElement; } if (!clipped) out.over.push(desc(el) + ` [${Math.round(r.left)},${Math.round(r.right)}]`); }
    if (/^(H1|H2|H3|P|A|BUTTON|SPAN|B|LI|SMALL|EM)$/.test(el.tagName) && el.children.length === 0 && el.scrollWidth > el.clientWidth + 2 && cs.overflow !== "visible") out.clip.push(desc(el));
    if ((el.tagName === "A" || el.tagName === "BUTTON" || el.tagName === "SUMMARY") && (r.height < 32 && r.width < 200) && W < 800 && !el.closest("p, address, .foot-col")) out.small.push(desc(el) + ` ${Math.round(r.width)}x${Math.round(r.height)}`);
    if (el.children.length === 0 && el.textContent.trim() && parseFloat(cs.fontSize) < 11.5) out.tiny.push(desc(el) + " " + cs.fontSize);
  }
  out.over = [...new Set(out.over)].slice(0, 25); out.clip = out.clip.slice(0, 15); out.small = out.small.slice(0, 15); out.tiny = [...new Set(out.tiny)].slice(0, 15);
  return out;
})()
