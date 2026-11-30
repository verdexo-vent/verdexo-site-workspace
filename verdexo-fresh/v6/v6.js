// Verdexo v6: form and sheet, tracking, clock, masthead, menu, reveals, scroll scenes, results, reels.
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = matchMedia("(hover: none)").matches;
// Only the live site sends leads. Everywhere else the form shows success and logs the lead.
const LIVE = /(^|\.)verdexoventures\.com$/.test(location.hostname);

// ---------- Tracking ----------
const announce = (d) => { (window.dataLayer = window.dataLayer || []).push(d); if (!LIVE) console.debug("[dataLayer]", d); };
$$("[data-wa]").forEach((a) => a.addEventListener("click", () => announce({ event: "whatsapp_click", where: a.dataset.wa })));
$$("[data-call]").forEach((a) => a.addEventListener("click", () => announce({ event: "call_click", where: a.dataset.call })));
$$("[data-track]").forEach((a) => a.addEventListener("click", () => announce({ event: "cta_click", where: a.dataset.track })));

// ---------- Clock: the visitor's real time ----------
const clock = $("[data-clock]");
if (clock) {
  const tick = () => {
    const d = new Date(), h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
    const t = `${h % 12 || 12}<span class="colon">:</span>${m} ${h < 12 ? "am" : "pm"}`;
    clock.innerHTML = (h >= 20 || h < 7) ? `It's ${t}. If a customer messaged you right now, who would answer?` : `It's ${t}. Your next customer is searching right now.`;
  };
  tick(); setTimeout(() => { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
}

// ---------- Masthead: hides on the way down, returns on the way up ----------
const mast = $("[data-mast]");
let lastY = scrollY;
addEventListener("scroll", () => {
  const y = scrollY;
  if (!root.classList.contains("menu-open")) mast.classList.toggle("up", y > 400 && y > lastY);
  lastY = y;
}, { passive: true });
// Current section keeps its link marked
const navLinks = $$(".links a");
const secObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  navLinks.forEach((a) => a.classList.toggle("here", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
navLinks.forEach((a) => { const h = a.getAttribute("href"); const t = h.startsWith("#") && $(h); if (t) secObs.observe(t); });

// ---------- Menu ----------
const menuBtn = $("[data-menu]"), menu = $("#menu");
function setMenu(open) {
  root.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open); menuBtn.textContent = open ? "Close" : "Menu";
  if (open) { mast.classList.remove("up"); $("a", menu).focus({ preventScroll: true }); }
}
menuBtn?.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); } });
addEventListener("resize", () => { if (innerWidth > 900 && root.classList.contains("menu-open")) setMenu(false); });

// ---------- Headings: words slide up, line by line, once ----------
function split(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute("aria-label", el.textContent.trim());
  el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(" ");
  let top = null, line = -1;
  $$(".w", el).forEach((w) => { if (w.offsetTop !== top) { top = w.offsetTop; line++; } w.firstChild.style.setProperty("--l", line); });
}
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
document.fonts.ready.then(() => {
  $$("[data-split]").forEach((el) => { if (!still) split(el); seen.observe(el); });
});
$$("[data-reveal]").forEach((el) => seen.observe(el));

// ---------- Growth-plan form: one form, at the bottom of the page or in the sheet ----------
const pf = $("[data-pf]");
if (pf) {
  const form = $("[data-pf-form]", pf), home = $("[data-form-home]"), sheet = $("#sheet"), slot = $("[data-sheet-slot]", sheet);
  const steps = $$(".pf-step", form), bars = $$(".pf-bar i", pf), stepNo = $("[data-pf-stepno]", pf);
  let source = "final", step = 1, opener = null;
  const setErr = (k, t) => { const p = $(`[data-err="${k}"]`, form); p.textContent = t; p.closest(".field")?.classList.toggle("bad", !!t); };
  const go = (n, focus = true) => {
    if (n !== step) { steps.forEach((s) => s.classList.remove("in")); steps[n - 1].classList.add("in"); }
    step = n;
    steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
    bars.forEach((b, i) => b.classList.toggle("on", i < n));
    stepNo.textContent = `Step ${n} of 2`;
    if (focus) setTimeout(() => $(n === 2 ? "#pf-name" : "input[name=needs]", form)?.focus({ preventScroll: true }), 50);
    announce({ event: "form_step", step: n, where: source });
  };
  $("[data-pf-next]", form).addEventListener("click", () => {
    if (!$("input[name=needs]:checked", form)) { setErr("needs", "Pick at least one, or the closest match."); return; }
    setErr("needs", ""); go(2);
  });
  $("[data-pf-back]", form).addEventListener("click", () => go(1));
  $$("input[name=needs]", form).forEach((c) => c.addEventListener("change", () => setErr("needs", "")));
  $("#pf-name").addEventListener("input", () => setErr("name", ""));
  $("#pf-phone").addEventListener("input", () => setErr("phone", ""));
  form.addEventListener("keydown", (e) => { if (e.key === "Enter" && step === 1 && e.target.tagName !== "BUTTON") { e.preventDefault(); $("[data-pf-next]", form).click(); } });

  // Same lead shape as the landing page, so it lands in the same inbox and the same /leads/ list
  const FORM_ID = "a566b2b102e559919d6cba261587a8e0";
  async function sendLead(d) {
    const q = new URLSearchParams(location.search);
    const page = `${location.origin}${location.pathname}#${source}`;
    const mail = {
      _subject: `New lead: ${d.name}${d.business ? ` (${d.business})` : ""} - free growth plan (website)`, _template: "table", _captcha: "false",
      "Name": d.name, "Phone / WhatsApp": d.phone,
      ...(d.business && { "Business or website": d.business }), ...(d.needs && { "Wants help with": d.needs }), ...(d.plan && { "Plan they asked about": d.plan }),
      "Form": `Free growth plan (main site, ${source})`, "Submitted (IST)": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), "Page": page,
    };
    const rec = { name: d.name, phone: d.phone, business: d.business || "", needs: [d.needs, d.plan && `Plan: ${d.plan}`].filter(Boolean).join(", "), form: "lead-form", page };
    for (const k of ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) if (q.get(k)) mail[k] = rec[k] = q.get(k);
    if (!LIVE) { console.info("[preview] lead not sent:", rec); return true; }
    const post = async (url, body, ok) => {
      try { const r = await fetch(url, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) }); return ok(r, await r.json().catch(() => ({}))); }
      catch { return false; }
    };
    const [a, b] = await Promise.all([
      post(`https://formsubmit.co/ajax/${FORM_ID}`, mail, (r, j) => r.ok && String(j.success) !== "false"),
      post("/lead.php", rec, (r, j) => r.ok && j.ok === true),
    ]);
    return a || b;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const d = { name: String(fd.get("name") || "").trim(), phone: String(fd.get("phone") || "").trim(), business: String(fd.get("business") || "").trim(), needs: fd.getAll("needs").join(", "), plan: String(fd.get("plan") || "") };
    let bad = null;
    if (!d.name) { setErr("name", "Please add your name."); bad ||= $("#pf-name"); }
    if (d.phone.replace(/\D/g, "").length < 8) { setErr("phone", "Please add a phone or WhatsApp number we can reach."); bad ||= $("#pf-phone"); }
    if (bad) { bad.focus(); return; }
    const bot = !!fd.get("company_website"), btn = $("[type=submit]", form), fail = $(".fail", form);
    if (btn.disabled) return;
    btn.disabled = true; btn.classList.add("busy"); fail.hidden = true;
    const sent = bot || await sendLead(d);
    btn.disabled = false; btn.classList.remove("busy");
    if (!sent) { fail.hidden = false; announce({ event: "lead_send_failed", where: source }); return; }
    pf.classList.add("done");
    const ok = $(".ok", pf); ok.hidden = false;
    const h = $("[data-ok-h]", pf); h.textContent = `Thanks, ${d.name.split(/\s+/)[0]}. You're in.`; h.focus({ preventScroll: true });
    if (!bot) announce({ event: "form_submit", where: source, lead_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) });
  });

  // Open the form in the sheet from any primary button
  function openPlan(where, plan = "", needs = null) {
    source = where; opener = document.activeElement;
    $("input[name=plan]", form).value = plan;
    if (needs) $$("input[name=needs]", form).forEach((c) => { c.checked = needs.includes(c.value); });
    announce({ event: "cta_click", where }); announce({ event: "form_open", where });
    if (typeof sheet.showModal !== "function") { home.scrollIntoView({ block: "center" }); return; }
    slot.append(pf);
    root.classList.add("sheet-open", "dock-hide");
    sheet.showModal();
    if (!pf.classList.contains("done")) go(needs && needs.length ? 2 : (step || 1));
  }
  sheet.addEventListener("close", () => {
    root.classList.remove("sheet-open", "dock-hide");
    home.append(pf);
    opener?.focus?.({ preventScroll: true });
  });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  $("[data-sheet-close]", sheet).addEventListener("click", () => sheet.close());
  $$("[data-plan]").forEach((b) => b.addEventListener("click", (e) => {
    e.preventDefault();
    const needs = b.hasAttribute("data-hero-go") ? $$("input[name=heroNeeds]:checked").map((c) => c.value) : null;
    openPlan(b.dataset.plan, b.dataset.planPick || "", needs);
  }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { announce({ event: "form_view", where: "final" }); o.disconnect(); } }, { threshold: 0.5 }).observe(home);
  // The phone bar steps aside while the final form is on screen
  new IntersectionObserver(([e]) => { if (!sheet.open) root.classList.toggle("dock-hide", e.isIntersecting); }, { threshold: 0.15 }).observe(home);
}

// ---------- Rolling numerals ----------
function rollTo(el, value, instant = false) {
  const chars = [...value];
  el.setAttribute("aria-label", value);
  el.innerHTML = `<span class="roll" aria-hidden="true">${chars.map((ch, i) => /\d/.test(ch)
    ? `<span class="dg"><span class="col" style="--i:${chars.length - 1 - i};--d:${instant ? ch : 0}">${"0123456789".split("").map((n) => `<span>${n}</span>`).join("")}</span></span>`
    : `<span>${ch}</span>`).join("")}</span>`;
  if (!instant) requestAnimationFrame(() => requestAnimationFrame(() => $$(".col", el).forEach((c, k) => { c.style.setProperty("--d", chars.filter((x) => /\d/.test(x))[k]); })));
}
if (!still) {
  const rollObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { rollTo(e.target, e.target.dataset.v); rollObs.unobserve(e.target); } }), { threshold: 0.6 });
  $$("[data-roll]").forEach((el) => { el.dataset.v = el.textContent.trim(); rollTo(el, el.dataset.v, true); $$(".col", el).forEach((c) => c.style.setProperty("--d", 0)); rollObs.observe(el); });
}

// ---------- Scroll scenes (wide screens, motion allowed) ----------
const scenesOn = () => root.classList.contains("scenes");
const scrubs = [];
function addScrub(el, fn) { const s = { el, fn, near: false }; scrubs.push(s); new IntersectionObserver(([e]) => { s.near = e.isIntersecting; queue(); }, { rootMargin: "100% 0px" }).observe(el); }
let queued = false;
function queue() { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; scrubs.forEach((s) => s.near && s.fn(s.el)); }); } }
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", () => {
  const want = innerWidth > 900 && !still;
  if (want !== scenesOn()) { root.classList.toggle("scenes", want); $("[data-story]")?.classList.toggle("flat", !want); }
  queue();
});
// track progress: 0 when the track's top reaches the top of the screen, 1 when its bottom reaches the bottom
const trackP = (el) => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };

// Hero: the Results page slides over it
const hero = $("[data-hero]"), results = $("#results");
if (hero && results) {
  const sizeHero = () => hero.style.setProperty("--ht", Math.min(0, innerHeight - hero.offsetHeight) + "px");
  sizeHero(); addEventListener("resize", sizeHero);
  addScrub(results, () => { if (!scenesOn()) return; const t = results.getBoundingClientRect().top; hero.style.setProperty("--p", clamp(1 - t / innerHeight).toFixed(3)); });
}

// Results: number, then the screenshot zooms to the cell it came from
const scene = $("[data-scene]");
if (scene) {
  const EV = [
    { v: "628", h: "WhatsApp chats in 30 days", p: "Click-to-WhatsApp ads on Facebook and Instagram. Every chat was someone asking about the business, at ₹86.74 each. ₹54,472 spent in total.", g: "meta", m: "Meta Ads · local business, India · 13 Jul to 11 Aug 2026", c: "Meta Ads" },
    { v: "34,500", h: "tracked conversions on one Google Ads account", p: "26,300 clicks at about ₹8.62 each, roughly ₹6.60 per conversion. ₹2.27 lakh spent over four months.", g: "google", m: "Google Ads · India · 6 Apr to 17 Aug 2026", c: "Google Ads" },
    { v: "$15.36", h: "per conversion, 114 in total", p: "Showing up when people nearby looked for somewhere to train. 1,280 clicks from 13,100 impressions.", g: "google", m: "Google Ads · fitness studio, Australia · 17 Jan to 19 Feb 2026", c: "Google Ads" },
  ];
  const num = $("[data-ev-num]", scene), imgs = $$("[data-ev-shot] img", scene);
  imgs.forEach((im) => { const [x, y] = im.dataset.focus.split(" "); im.style.setProperty("--fx", x + "%"); im.style.setProperty("--fy", y + "%"); });
  let cur = -1;
  const show = (i) => {
    cur = i; const d = EV[i];
    rollTo(num, d.v, still);
    $("[data-ev-i]", scene).textContent = i + 1;
    $("[data-ev-h]", scene).textContent = d.h;
    $("[data-ev-p]", scene).textContent = d.p;
    $("[data-ev-meta]", scene).innerHTML = `<svg class="glyph" aria-hidden="true"><use href="#g-${d.g}"/></svg>${d.m}`;
    $("[data-ev-cap]", scene).textContent = `From the client's ${d.c} account. Name hidden.`;
    imgs.forEach((im, k) => im.classList.toggle("on", k === i));
  };
  rollTo(num, EV[0].v, true); show(0);
  addScrub(scene, () => {
    if (!scenesOn()) return;
    const p = trackP(scene), i = Math.min(2, Math.floor(p * 3)), local = p * 3 - i;
    if (i !== cur) show(i);
    const im = imgs[i], z = +im.dataset.focus.split(" ")[2];
    const t = clamp((local - 0.15) / 0.55), ease = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
    im.style.setProperty("--z", (1 + (z - 1) * ease).toFixed(3));
  });
}

// Story: lines arrive one by one, then the yellow comes up
const story = $("[data-story]");
if (story) {
  if (scenesOn()) story.classList.remove("flat");
  const lines = $$("[data-lines] li", story);
  addScrub(story, () => {
    if (!scenesOn()) return;
    const p = trackP(story), n = Math.min(5, Math.floor(p / 0.13) + 1);
    lines.forEach((li, k) => { li.classList.toggle("on", k < n); li.classList.toggle("past", k < n - 1); });
    story.classList.toggle("stopped", n >= 3);
    const w = clamp((p - 0.72) / 0.14);
    story.style.setProperty("--w", w.toFixed(3));
    story.classList.toggle("lit", w > 0.5);
  });
}
queue();

// ---------- Results table: open a screenshot under its row ----------
$$(".view").forEach((b) => b.addEventListener("click", () => {
  const row = document.getElementById(b.getAttribute("aria-controls")), open = b.getAttribute("aria-expanded") !== "true";
  $$(".view[aria-expanded=true]").forEach((o) => { if (o !== b) { o.setAttribute("aria-expanded", "false"); const r = document.getElementById(o.getAttribute("aria-controls")); r.classList.remove("open"); setTimeout(() => { if (!r.classList.contains("open")) r.hidden = true; }, 360); } });
  b.setAttribute("aria-expanded", open);
  if (open) { row.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => row.classList.add("open"))); }
  else { row.classList.remove("open"); setTimeout(() => { if (!row.classList.contains("open")) row.hidden = true; }, 360); }
}));
// Phones: tap a screenshot to see it full size
$$("[data-zoomable]").forEach((im) => im.addEventListener("click", () => open(im.currentSrc || im.src, "_blank", "noopener")));

// ---------- Reels: the one nearest the middle plays while the section is on screen ----------
const strip = $("[data-strip]");
if (strip) {
  const reels = $$(".reel", strip);
  let onScreen = false;
  const pick = () => {
    if (still) return;
    const mid = strip.getBoundingClientRect().left + strip.clientWidth / 2;
    let best = null, bd = Infinity;
    reels.forEach((r) => { const b = r.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = r; } });
    reels.forEach((r) => {
      const v = $("video", r), on = onScreen && r === best;
      if (on && !r.classList.contains("live")) { r.classList.add("live"); v.play().catch(() => {}); }
      else if (!on && r.classList.contains("live")) { r.classList.remove("live"); v.pause(); }
    });
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; pick(); }, { threshold: 0.35 }).observe(strip);
  let st = false; strip.addEventListener("scroll", () => { if (!st) { st = true; setTimeout(() => { st = false; pick(); syncArrows(); }, 120); } }, { passive: true });
  const prev = $("[data-strip-prev]"), next = $("[data-strip-next]");
  const stepW = () => reels[0].offsetWidth + 16;
  const syncArrows = () => { prev.disabled = strip.scrollLeft < 4; next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 4; };
  prev.addEventListener("click", () => strip.scrollBy({ left: -stepW() * 2, behavior: still ? "auto" : "smooth" }));
  next.addEventListener("click", () => strip.scrollBy({ left: stepW() * 2, behavior: still ? "auto" : "smooth" }));
  strip.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); strip.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * stepW(), behavior: still ? "auto" : "smooth" }); } });
  syncArrows(); addEventListener("resize", syncArrows);
  // mouse drag
  let drag = null, moved = false;
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 0) { drag = { x: e.clientX, l: strip.scrollLeft }; moved = false; } });
  addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 5) { moved = true; strip.classList.add("drag"); } if (moved) strip.scrollLeft = drag.l - dx; });
  addEventListener("pointerup", () => { if (!drag) return; drag = null; if (moved) { const x = strip.scrollLeft; strip.classList.remove("drag"); strip.scrollLeft = x; strip.scrollTo({ left: Math.round(x / stepW()) * stepW(), behavior: "smooth" }); } });
  strip.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  // Player
  const player = $("#player"), pv = $("[data-player-video]", player), btns = $$(".reel-btn", strip);
  let pi = 0, popener = null;
  const load = (i) => {
    pi = (i + btns.length) % btns.length; const b = btns[pi];
    $("[data-player-title]", player).textContent = b.dataset.label;
    pv.poster = `/media/reels/${b.dataset.reel}.jpg`; pv.src = b.dataset.full; pv.play().catch(() => {});
    announce({ event: "reel_play", reel: b.dataset.reel });
  };
  btns.forEach((b, i) => b.addEventListener("click", () => {
    popener = b; reels.forEach((r) => { r.classList.remove("live"); $("video", r).pause(); });
    root.classList.add("sheet-open", "dock-hide"); player.showModal(); load(i);
  }));
  player.addEventListener("close", () => { pv.pause(); pv.removeAttribute("src"); pv.load(); root.classList.remove("sheet-open", "dock-hide"); popener?.focus({ preventScroll: true }); pick(); });
  $("[data-player-close]", player).addEventListener("click", () => player.close());
  $("[data-player-prev]", player).addEventListener("click", () => load(pi - 1));
  $("[data-player-next]", player).addEventListener("click", () => load(pi + 1));
}

// ---------- Team: colour on hover, or when fully in view on touch screens ----------
if (touch) {
  const tObs = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("color", e.intersectionRatio > 0.95)), { threshold: [0, 0.95] });
  $$(".person").forEach((p) => tObs.observe(p));
}
