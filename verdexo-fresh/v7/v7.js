// Verdexo v7: tracking, clock, header, menu, growth-plan form and dialog, results viewer, table, reels, phone bar.
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
// Only the live site sends leads. Everywhere else the form shows success and logs the lead.
const LIVE = /(^|\.)verdexoventures\.com$/.test(location.hostname);

// ---------- Tracking ----------
const announce = (d) => { (window.dataLayer = window.dataLayer || []).push(d); if (!LIVE) console.debug("[dataLayer]", d); };
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-wa],[data-call]");
  if (a) announce({ event: a.dataset.wa ? "whatsapp_click" : "call_click", where: a.dataset.wa || a.dataset.call });
});

// ---------- Clock: the visitor's real local time ----------
const clock = $("[data-clock]");
if (clock) {
  const tick = () => {
    const d = new Date(), h = d.getHours(), t = `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
    clock.textContent = h >= 20 || h < 7 ? `It's ${t}. If a customer messaged you right now, who would answer?` : `It's ${t}. Your next customer is searching right now.`;
  };
  tick(); setTimeout(() => { tick(); setInterval(tick, 60000); }, (60 - new Date().getSeconds()) * 1000);
}

// ---------- Header hairline ----------
const onScroll = () => root.classList.toggle("scrolled", scrollY > 4);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// ---------- Menu ----------
const menuBtn = $("[data-menu]"), menu = $("#menu");
function setMenu(open) {
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open);
  $("span", menuBtn).textContent = open ? "Close" : "Menu";
  $("use", menuBtn).setAttribute("href", open ? "#i-x" : "#i-menu");
}
menuBtn.addEventListener("click", () => setMenu(menu.hidden));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
addEventListener("resize", () => { if (innerWidth > 960 && !menu.hidden) setMenu(false); });

// ---------- Dialog helpers: lock the page, return focus ----------
let lastFocus = null;
function openDialog(d) { lastFocus = document.activeElement; root.classList.add("locked", "dock-hide"); d.showModal(); }
function onDialogClose(d, fn) {
  d.addEventListener("close", () => { root.classList.remove("locked", "dock-hide"); fn?.(); lastFocus?.focus?.({ preventScroll: true }); });
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
}

// ---------- Growth-plan form: one form, at home in the page or moved into the dialog ----------
const pf = $("[data-pf]");
if (pf) {
  const form = $("[data-form]", pf), home = $("[data-home]"), dialog = $("#dialog"), slot = $("[data-slot]", dialog);
  const steps = $$(".pf-step", form), bars = $$(".pf-bar i", pf), stepNo = $("[data-stepno]", pf);
  let source = "final", step = 1;
  const setErr = (k, t) => { const p = $(`[data-err="${k}"]`, form); p.textContent = t; p.closest(".field")?.classList.toggle("bad", !!t); };
  const go = (n, focus = true) => {
    step = n;
    steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
    bars.forEach((b, i) => b.classList.toggle("on", i < n));
    stepNo.textContent = `Step ${n} of 2`;
    if (focus) setTimeout(() => $(n === 2 ? "#pf-name" : "input[name=needs]", form)?.focus({ preventScroll: true }), 30);
    announce({ event: "form_step", step: n, where: source });
  };
  $("[data-next]", form).addEventListener("click", () => {
    if (!$("input[name=needs]:checked", form)) { setErr("needs", "Pick at least one, or the closest match."); return; }
    setErr("needs", ""); go(2);
  });
  $("[data-back]", form).addEventListener("click", () => go(1));
  $$("input[name=needs]", form).forEach((c) => c.addEventListener("change", () => setErr("needs", "")));
  $("#pf-name").addEventListener("input", () => setErr("name", ""));
  $("#pf-phone").addEventListener("input", () => setErr("phone", ""));
  form.addEventListener("keydown", (e) => { if (e.key === "Enter" && step === 1 && e.target.tagName !== "BUTTON") { e.preventDefault(); $("[data-next]", form).click(); } });

  // Same lead shape as the landing page, so it lands in the same inbox and the same /leads/ list
  const FORM_ID = "a566b2b102e559919d6cba261587a8e0";
  async function sendLead(d) {
    const q = new URLSearchParams(location.search), page = `${location.origin}${location.pathname}#${source}`;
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
    btn.disabled = true; fail.hidden = true;
    const sent = bot || await sendLead(d);
    btn.disabled = false;
    if (!sent) { fail.hidden = false; announce({ event: "lead_send_failed", where: source }); return; }
    pf.classList.add("done");
    $(".ok", pf).hidden = false;
    const h = $("[data-ok-h]", pf); h.textContent = `Thanks, ${d.name.split(/\s+/)[0]}. You're in.`; h.focus({ preventScroll: true });
    if (!bot) announce({ event: "form_submit", where: source, lead_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) });
  });

  function openPlan(where, plan = "") {
    source = where;
    $("input[name=plan]", form).value = plan;
    announce({ event: "cta_click", where }); announce({ event: "form_open", where });
    if (typeof dialog.showModal !== "function") { home.scrollIntoView({ block: "center" }); return; }
    slot.append(pf);
    openDialog(dialog);
    if (!pf.classList.contains("done")) go(step);
  }
  onDialogClose(dialog, () => home.append(pf));
  $("[data-close]", dialog).addEventListener("click", () => dialog.close());
  $$("[data-plan]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openPlan(b.dataset.plan, b.dataset.planPick || ""); }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { announce({ event: "form_view", where: "final" }); o.disconnect(); } }, { threshold: 0.5 }).observe(home);
  // The phone bar steps aside while the page's own form is on screen
  new IntersectionObserver(([e]) => { if (!dialog.open) root.classList.toggle("dock-hide", e.isIntersecting); }, { threshold: 0.1 }).observe(home);
}

// ---------- Results viewer: tabs with arrow-key support ----------
const tablist = $("[data-tabs]");
if (tablist) {
  const tabs = $$('[role="tab"]', tablist), shots = $$("[data-shots] img"), cap = $("[data-cap]");
  const pick = (i, focus) => {
    tabs.forEach((t, k) => { const on = k === i; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute("aria-controls")).hidden = !on; });
    shots.forEach((s, k) => { if (k === i) s.loading = "eager"; s.classList.toggle("on", k === i); });
    cap.textContent = document.getElementById(tabs[i].getAttribute("aria-controls")).dataset.capText;
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => pick(i)));
  tablist.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
    if (n === null) return; e.preventDefault(); pick((n + tabs.length) % tabs.length, true);
  });
}

// ---------- All nine results ----------
const allBtn = $("[data-toggle-all]");
if (allBtn) {
  const box = document.getElementById(allBtn.getAttribute("aria-controls"));
  box.hidden = true;
  allBtn.addEventListener("click", () => {
    const open = allBtn.getAttribute("aria-expanded") !== "true";
    allBtn.setAttribute("aria-expanded", open); box.hidden = !open;
    allBtn.firstChild.textContent = open ? "Hide all nine results " : "Show all nine results ";
  });
  $$(".view", box).forEach((b) => b.addEventListener("click", () => {
    const row = document.getElementById(b.getAttribute("aria-controls")), open = b.getAttribute("aria-expanded") !== "true";
    $$(".view[aria-expanded=true]", box).forEach((o) => { if (o !== b) { o.setAttribute("aria-expanded", "false"); o.textContent = "View"; document.getElementById(o.getAttribute("aria-controls")).hidden = true; } });
    b.setAttribute("aria-expanded", open); b.textContent = open ? "Hide" : "View"; row.hidden = !open;
  }));
}

// ---------- Reels: preview on hover (mouse only), full reel in the player ----------
const reelList = $("[data-reels]");
if (reelList) {
  const btns = $$(".reel-btn", reelList);
  if (canHover && !still) btns.forEach((b) => {
    let v = null;
    b.addEventListener("mouseenter", () => {
      if (!v) { v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.src = `/media/reels/${b.dataset.reel}.mp4`; $(".reel-media", b).prepend(v); }
      v.play().then(() => b.classList.add("playing")).catch(() => {});
    });
    b.addEventListener("mouseleave", () => { if (v) { v.pause(); b.classList.remove("playing"); } });
  });
  const player = $("#player"), pv = $("[data-player-video]", player);
  let pi = 0;
  const load = (i) => {
    pi = (i + btns.length) % btns.length; const b = btns[pi];
    $("[data-player-title]", player).textContent = b.dataset.label;
    pv.poster = `/media/webp/reel-${b.dataset.reel}.webp`; pv.src = b.dataset.src; pv.play().catch(() => {});
    announce({ event: "reel_play", reel: b.dataset.reel });
  };
  btns.forEach((b, i) => b.addEventListener("click", () => {
    btns.forEach((x) => { $("video", x)?.pause(); x.classList.remove("playing"); });
    openDialog(player); load(i);
  }));
  onDialogClose(player, () => { pv.pause(); pv.removeAttribute("src"); pv.load(); });
  $("[data-player-close]", player).addEventListener("click", () => player.close());
  $("[data-player-prev]", player).addEventListener("click", () => load(pi - 1));
  $("[data-player-next]", player).addEventListener("click", () => load(pi + 1));
}

// =====================================================================
// v7.1 motion layer. Small, physical, and off under reduced motion.
// =====================================================================
const io = (fn, opts) => new IntersectionObserver((es, o) => es.forEach((e) => fn(e, o)), opts);

// ---------- Reveal: one short rise per block, children staggered ----------
$$("[data-stagger]").forEach((el) => [...el.children].forEach((c, i) => c.style.setProperty("--i", i)));
const revealObs = io((e, o) => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }, { rootMargin: "0px 0px -10% 0px" });
$$("[data-reveal]").forEach((el) => (still ? el.classList.add("in") : revealObs.observe(el)));

// ---------- Count-up for figures marked data-count (once, when first seen) ----------
const fmt = (n) => n.toLocaleString("en-US");
const countObs = io((e, o) => {
  if (!e.isIntersecting) return; o.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now(), dur = 1100;
  const step = (t) => { const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(to * k)); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}, { threshold: 0.6 });
if (!still) $$("[data-count]").forEach((el) => { el.style.minWidth = el.offsetWidth ? `${el.offsetWidth}px` : ""; countObs.observe(el); });

// ---------- Hero: the middle reel starts playing once the page has loaded ----------
const heroVid = $("[data-hero-video]");
if (heroVid && !still) {
  const start = () => { heroVid.src = heroVid.dataset.src; heroVid.play().then(() => heroVid.classList.add("on")).catch(() => {}); };
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 600));
  addEventListener("load", () => idle(start, { timeout: 1500 }), { once: true });
  io((e) => { if (heroVid.src) e.isIntersecting ? heroVid.play().catch(() => {}) : heroVid.pause(); }).observe(heroVid);
}
// The fan leans gently toward the pointer (mouse only)
const stage = $("[data-stage]");
if (stage && canHover && !still) {
  const fan = $("[data-fan]", stage), hero = stage.closest(".hero");
  let raf = 0;
  hero.addEventListener("pointermove", (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { const r = stage.getBoundingClientRect(); fan.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); fan.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); });
  });
  hero.addEventListener("pointerleave", () => { fan.style.setProperty("--px", 0); fan.style.setProperty("--py", 0); });
}

// ---------- Platform marquee: duplicate the list so it loops seamlessly ----------
const mq = $("[data-marquee]");
if (mq && !still) { const ul = $("ul", mq); ul.innerHTML += ul.innerHTML.replace(/<li>/g, '<li aria-hidden="true">'); mq.classList.add("run"); }

// ---------- Statement: words light up as the paragraph scrolls past the middle ----------
const st = $("[data-words]");
if (st) {
  const wrap = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement("span"); s.className = "wd"; s.textContent = w; f.append(s); } }); n.replaceWith(f); }
    else if (n.nodeType === 1) wrap(n);
  });
  wrap(st);
  const words = $$(".wd", st);
  if (still) words.forEach((w) => w.classList.add("lit"));
  else {
    let near = false, q = false;
    const paint = () => { q = false; const r = st.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * 0.78 - r.top) / (r.height + innerHeight * 0.3))), n = Math.round(p * words.length); words.forEach((w, i) => w.classList.toggle("lit", i < n)); };
    io((e) => { near = e.isIntersecting; paint(); }, { rootMargin: "20% 0px" }).observe(st);
    addEventListener("scroll", () => { if (near && !q) { q = true; requestAnimationFrame(paint); } }, { passive: true });
  }
}

// ---------- Header: a soft highlight glides between links ----------
const nav = $(".head .nav");
if (nav && canHover) {
  const hl = document.createElement("span"); hl.className = "nav-hl"; hl.setAttribute("aria-hidden", "true"); nav.prepend(hl);
  $$("a", nav).forEach((a) => a.addEventListener("mouseenter", () => { hl.style.setProperty("--x", a.offsetLeft + "px"); hl.style.setProperty("--w", a.offsetWidth + "px"); }));
}

// ---------- Results tabs: the underline slides to the chosen tab ----------
if (tablist) {
  const ind = $(".tab-ind", tablist);
  const place = () => { const t = $('[aria-selected="true"]', tablist); ind.style.setProperty("--x", t.offsetLeft + "px"); ind.style.setProperty("--w", t.offsetWidth + "px"); };
  new MutationObserver(place).observe(tablist, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
  document.fonts.ready.then(place); addEventListener("resize", place); place();
}

// ---------- Reels tilt toward the pointer ----------
if (canHover && !still) $$(".reel-btn").forEach((b) => {
  b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.setProperty("--rx", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`); b.style.setProperty("--ry", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`); });
  b.addEventListener("pointerleave", () => { b.style.setProperty("--rx", "0deg"); b.style.setProperty("--ry", "0deg"); });
});

// ---------- Team: on touch screens, photos turn to colour when fully in view ----------
if (!canHover) { const tObs = io((e) => e.target.classList.toggle("lit", e.intersectionRatio > 0.9), { threshold: [0, 0.9] }); $$(".person").forEach((p) => tObs.observe(p)); }
