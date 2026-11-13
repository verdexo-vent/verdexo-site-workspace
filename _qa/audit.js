(async () => {
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
  scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
  document.querySelectorAll(".rv").forEach(e => e.classList.add("seen"));
  const W = innerWidth, out = { w: W, sw: document.documentElement.scrollWidth, over: [], clip: [], small: [] };
  const skip = (el) => el.closest(".track, .arc, .sw-pill, .acard, [aria-hidden=true], dialog, .hp");
  const desc = (el) => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "") + " '" + (el.textContent || "").trim().slice(0, 28) + "'";
  for (const el of document.querySelectorAll("body *")) {
    if (skip(el)) continue;
    const cs = getComputedStyle(el); if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") continue;
    const r = el.getBoundingClientRect(); if (!r.width) continue;
    if (r.right > W + 1 || r.left < -1) { let p = el.parentElement, clipped = false; while (p && p !== document.body) { const pc = getComputedStyle(p); if (/hidden|clip|auto|scroll/.test(pc.overflowX)) { const pr = p.getBoundingClientRect(); if (pr.right <= W + 1 && pr.left >= -1) { clipped = true; break; } } p = p.parentElement; } if (!clipped) out.over.push(desc(el) + ` [${Math.round(r.left)},${Math.round(r.right)}]`); }
    if (el.children.length === 0 && el.textContent.trim() && el.scrollWidth > el.clientWidth + 2 && /hidden|clip/.test(cs.overflowX)) out.clip.push(desc(el));
    if (/^(A|BUTTON|SUMMARY)$/.test(el.tagName) && r.height < 32 && W < 900 && !el.closest("p, address, .foot-col")) out.small.push(desc(el) + ` ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  for (const k of ["over", "clip", "small"]) out[k] = [...new Set(out[k])].slice(0, 20);
  return out;
})()
