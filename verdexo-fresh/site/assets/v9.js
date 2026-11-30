// Verdexo v9: the stack that unravels, the thread, settle-in panes, film strip, story, results, form.
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fx = root.classList.contains("fx");
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
// Only the live site sends leads or tracking. Everywhere else the form shows success and logs the lead.
const LIVE = /(^|\.)verdexoventures\.com$/.test(location.hostname);
const announce = (d) => { (window.dataLayer = window.dataLayer || []).push(d); if (!LIVE) console.debug("[dataLayer]", d); };
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href^='tel:'],a[href*='wa.me']");
  if (a) announce({ event: a.href.startsWith("tel:") ? "call_click" : "whatsapp_click", where: a.closest(".dock") ? "dock" : a.closest("footer") ? "footer" : a.closest(".final") ? "final" : "page" });
});
// Google Tag Manager on the live domain only
if (LIVE) (function (w, d, s, l, i) { w[l] = w[l] || []; w[l].push({ "gtm.start": Date.now(), event: "gtm.js" }); const f = d.getElementsByTagName(s)[0], j = d.createElement(s); j.async = true; j.src = "https://www.googletagmanager.com/gtm.js?id=" + i; f.parentNode.insertBefore(j, f); })(window, document, "script", "dataLayer", "GTM-KXVP5ZFP");

// ---------- Header shrinks a little once the page moves ----------
const onScrollBar = () => root.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScrollBar, { passive: true }); onScrollBar();

// ---------- Menu drawer ----------
const menuBtn = $("[data-menu]"), drawer = $("#drawer");
if (menuBtn && drawer) {
  const set = (o) => { drawer.hidden = !o; menuBtn.setAttribute("aria-expanded", o); $("use", menuBtn).setAttribute("href", o ? "#i-x" : "#i-menu"); };
  menuBtn.addEventListener("click", () => set(drawer.hidden));
  $$("a", drawer).forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) { set(false); menuBtn.focus(); } });
  addEventListener("resize", () => { if (innerWidth > 900 && !drawer.hidden) set(false); });
}

// ---------- Entrance: blocks rise once ----------
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
$$("[data-in]").forEach((el) => seen.observe(el));

// ---------- Count-up for figures marked data-count (once, when first seen) ----------
const countObs = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; countObs.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, t0 = performance.now(), full = el.textContent;
  const step = (t) => { const p = Math.min(1, (t - t0) / 1100), k = 1 - Math.pow(1 - p, 3); el.textContent = p < 1 ? Math.round(to * k).toLocaleString("en-US") : full; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: 0.6 });
if (fx) $$("[data-count]").forEach((el) => { el.style.minWidth = el.offsetWidth + "px"; countObs.observe(el); });

// ---------- Platform marquee: doubled so it loops seamlessly ----------
const mq = $("[data-marq]");
if (mq && fx) mq.innerHTML += mq.innerHTML.replace(/<li>/g, '<li aria-hidden="true">');

// ---------- Hero reel starts after the page has loaded ----------
const hv = $("[data-hero-video]");
if (hv && fx) {
  addEventListener("load", () => setTimeout(() => { hv.style.transition = "opacity .6s"; hv.src = "/media/reels/verdexo.mp4"; hv.play().then(() => (hv.style.opacity = 1)).catch(() => {}); }, 500), { once: true });
  new IntersectionObserver(([e]) => { if (hv.src) e.isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }).observe(hv);
}

// ---------- One scroll loop drives the stack, settle panes, film strip, story and thread ----------
let arcOn = false, arcScroll = () => {};
const stage = $("[data-stage]"), stack = $("[data-stack]");
const settles = $$("[data-settle]"), tale = $$("[data-tale] li");
const track = $("[data-track]"), pin = $("[data-pin]"), copy = $("[data-copy]"), tray = $(".tabs3"), stageIn = $(".stage-in");
const ease = (t) => t * t * (3 - 2 * t);
let openE = 0, pinned = false, sy0 = innerHeight * 0.41;
function setMode() {
  const want = false; // the scroll-pinned scene was removed; the hero opens once on load instead
  pinned = want; root.classList.toggle("pinned", want);
  if (!want && copy) { copy.style.opacity = ""; copy.style.transform = ""; copy.style.pointerEvents = ""; }
  if (!want && stageIn) { ["--sy", "--ss"].forEach((v) => stageIn.style.removeProperty(v)); }
  if (!want && tray) { tray.style.removeProperty("--sy"); tray.style.removeProperty("--to"); tray.style.pointerEvents = ""; }
  if (stage && fx) stage.style.setProperty("--e", (innerWidth > 900 ? openE : 0).toFixed(4));
  else if (stage) stage.style.removeProperty("--e");
}
const thread = $("[data-thread]");
const rail = thread && $(".rail", thread), draw = thread && $(".draw", thread), dot = thread && $(".dot", thread);
const nodes = [];
let lean = { x: 0, y: 0, tx: 0, ty: 0 }, rafLean = 0, geo = null, queued = false;

if (stage && fx && fine) {
  addEventListener("pointermove", (e) => { lean.tx = (e.clientX / innerWidth - 0.5) * 2; lean.ty = (e.clientY / innerHeight - 0.5) * 2; if (!rafLean) rafLean = requestAnimationFrame(springLean); }, { passive: true });
}
function springLean() {
  lean.x += (lean.tx - lean.x) * 0.08; lean.y += (lean.ty - lean.y) * 0.08;
  frame();
  rafLean = (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > 0.002) ? requestAnimationFrame(springLean) : 0;
}
const offsetIn = (el, stop) => { let y = el.offsetHeight / 2, o = el; while (o && o !== stop) { y += o.offsetTop; o = o.offsetParent; } return y; };

function measure() {
  setMode();
  if (pinned && copy) { const w = copy.closest(".wrap"), cb = w.offsetTop + copy.offsetTop + copy.offsetHeight; sy0 = Math.max(innerHeight * 0.3, cb + 230 - innerHeight * 0.5); }
  if (!thread) return;
  const main = $("main"), top0 = main.getBoundingClientRect().top + scrollY, vh = innerHeight;
  const w = main.clientWidth, tx = w < 700 ? 16 : Math.max(18, (w - 1180) / 2 - 18), cx = w / 2;
  let y0;
  if (pinned) y0 = track.offsetTop + track.offsetHeight - vh * 0.5 + 290; // under the board when the scene releases
  else if (stage && innerWidth > 900 && fx) y0 = stage.getBoundingClientRect().bottom + scrollY - top0 - 20;
  else { const fc = $("[data-faces]"); y0 = fc.getBoundingClientRect().bottom + scrollY - top0 + 14; }
  const marks = $$("[data-node]"), lastY = offsetIn(marks[marks.length - 1], main);
  const d = `M${cx},${y0} C${cx},${y0 + 150} ${tx},${y0 + 150} ${tx},${y0 + 360} L${tx},${lastY}`;
  rail.setAttribute("d", d); draw.setAttribute("d", d);
  const len = draw.getTotalLength(); draw.style.strokeDasharray = len; geo = { len, y0, end: lastY, top0 };
  $$(".node").forEach((n) => n.remove()); nodes.length = 0;
  marks.forEach((el) => { const y = offsetIn(el, main), n = document.createElement("span"); n.className = "node"; n.style.left = tx + "px"; n.style.top = y + "px"; main.append(n); nodes.push({ n, y }); });
}

function frame() {
  const y = scrollY, vh = innerHeight, vw = innerWidth;
  if (stage && fx) {
    if (pinned) {
      // a short pinned scene: p runs 0 to 1 over the extra scroll distance of the hero track
      const travel = Math.max(1, track.offsetHeight - vh), p = clamp((y - track.offsetTop) / travel);
      const q = ease(clamp(p / 0.5)), e = ease(clamp((p - 0.1) / 0.7));
      const fit = Math.min(1, (vh - 170) / 610, (vw - 60) / 980);
      stage.style.setProperty("--e", e.toFixed(4));
      stageIn.style.setProperty("--sy", ((1 - q) * sy0).toFixed(1) + "px");
      stageIn.style.setProperty("--ss", (1 + (fit - 1) * e).toFixed(4));
      stack.style.transform = `rotateX(${(54 * (1 - e) - lean.y * 4 * (1 - e)).toFixed(2)}deg) rotateZ(${(-22 * (1 - e) + lean.x * 4 * (1 - e)).toFixed(2)}deg)`;
      const fade = clamp(p / 0.3);
      copy.style.opacity = (1 - fade).toFixed(3); copy.style.transform = `translateY(${(-p * 140).toFixed(1)}px)`; copy.style.pointerEvents = fade > 0.5 ? "none" : "";
      tray.style.setProperty("--sy", ((1 - q) * sy0).toFixed(1) + "px"); tray.style.setProperty("--to", (1 - clamp(p / 0.35)).toFixed(3)); tray.style.pointerEvents = p > 0.2 ? "none" : "";
    } else {
      const e = innerWidth > 900 ? openE : 0;
      stage.style.setProperty("--e", e.toFixed(4));
      stack.style.transform = `rotateX(${(54 * (1 - e) - lean.y * 4 * (1 - e)).toFixed(2)}deg) rotateZ(${(-22 * (1 - e) + lean.x * 4 * (1 - e)).toFixed(2)}deg)`;
    }
  }
  if (!fx) return;
  settles.forEach((el) => {
    const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return;
    const c = r.top + r.height / 2, p = clamp(1 - (c - vh * 0.5) / (vh * 0.55));
    el.style.setProperty("--p", p.toFixed(3));
  });
  // the 9:42 story: each line lights up as it passes 62% of the screen
  tale.forEach((li) => li.classList.toggle("lit", li.getBoundingClientRect().top < vh * 0.62));
  if (arcOn) arcScroll();
  if (geo) {
    const reach = y + vh * 0.62 - geo.top0, prog = clamp((reach - geo.y0) / (geo.end - geo.y0));
    const dl = geo.len * prog; draw.style.strokeDashoffset = geo.len - dl;
    const pt = draw.getPointAtLength(Math.max(0.1, dl)); dot.setAttribute("cx", pt.x); dot.setAttribute("cy", pt.y);
    dot.style.opacity = prog > 0.002 ? 1 : 0;
    nodes.forEach(({ n, y: ny }) => n.classList.toggle("on", reach >= ny));
  }
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; frame(); }); } };

if (fx && (thread || tale.length || settles.length || track)) {
  const go = () => { measure(); frame(); };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", () => { clearTimeout(go.t); go.t = setTimeout(go, 150); });
  document.fonts.ready.then(go); addEventListener("load", () => setTimeout(go, 300));
  go();
} else { setMode(); if (thread) thread.style.display = "none"; }

// the journey tray lifts the matching layer of the stack
const layers = $$(".layer");
$$("[data-layer]").forEach((a) => {
  const l = layers[+a.dataset.layer]; if (!l) return;
  const on = () => { layers.forEach((x) => { x.style.setProperty("--lift", x === l ? 1 : 0); x.classList.toggle("hot", x === l); }); };
  const off = () => { l.style.setProperty("--lift", 0); l.classList.remove("hot"); };
  a.addEventListener("mouseenter", on); a.addEventListener("focus", on); a.addEventListener("mouseleave", off); a.addEventListener("blur", off);
  a.addEventListener("click", () => announce({ event: "journey_tab", where: a.getAttribute("href") }));
});

// pane highlight follows the pointer
$$(".pane").forEach((p) => p.addEventListener("pointermove", (e) => { const r = p.getBoundingClientRect(), pi = $(".pane-in", p); if (!pi) return; pi.style.setProperty("--hx", `${e.clientX - r.left}px`); pi.style.setProperty("--hy", `${e.clientY - r.top}px`); }));

// ---------- Reel roller: a 3D wall of real reels. Drag it, or let it turn on its own. ----------
const reelBox = $("#reelbox") || document.createElement("dialog");
const reelVid = $("[data-rb-v]", reelBox) || document.createElement("video");
let reelFocus = null;
function openReel(title, src, file) {
  reelFocus = document.activeElement; $("[data-rb-t]", reelBox).textContent = title;
  $$(".acard video").forEach((v) => v.pause());
  root.classList.add("locked", "dock-hide"); reelBox.showModal(); reelVid.src = src; reelVid.play().catch(() => {});
  announce({ event: "reel_play", reel: file });
}
reelBox.addEventListener("close", () => { reelVid.pause(); reelVid.removeAttribute("src"); reelVid.load(); root.classList.remove("locked", "dock-hide"); reelFocus?.focus?.({ preventScroll: true }); });
reelBox.addEventListener("click", (e) => { if (e.target === reelBox) reelBox.close(); });
($("[data-rb-x]", reelBox) || document.createElement("button")).addEventListener("click", () => reelBox.close());

const arcStage = $("[data-arc]");
if (arcStage) {
  const REELS = $$("[data-reel-list] .reel-open").map((b) => ({ file: b.dataset.file, title: b.dataset.title, full: b.dataset.full, preview: b.dataset.preview }));
  // keyboard users and screen readers open reels from the hidden list
  $$("[data-reel-list] .reel-open").forEach((b) => b.addEventListener("click", () => openReel(b.dataset.title, b.dataset.full, b.dataset.file)));
  arcStage.hidden = false; arcOn = true;
  const arc = $("[data-arc-track]", arcStage);
  const copies = Math.max(2, Math.ceil(18 / REELS.length));
  const cards = Array.from({ length: copies }, () => REELS).flat().map((r, i) => {
    const el = document.createElement("button"); el.type = "button"; el.className = "acard"; el.setAttribute("aria-label", `Play ${r.title}`);
    el.innerHTML = `<span class="m"><img src="/media/webp/reel-${r.file}.webp" alt="" draggable="false" loading="lazy" width="360" height="640"><video muted loop playsinline preload="none" data-src="${r.preview}"></video><span class="lbl">${r.title}</span></span>`;
    el.addEventListener("click", () => { if (!moved) openReel(r.title, r.full, r.file); });
    arc.append(el); return { el, r, video: $("video", el), live: false };
  });
  let cw, gap, radius, len, offset = 0, vel = 0, drag = null, moved = false, visible = false, shift = 0, target = null;
  const measureArc = () => { const w = arcStage.clientWidth; cw = w < 600 ? 140 : w < 1000 ? 170 : 196; gap = w < 600 ? 14 : 24; arc.style.setProperty("--cw", cw + "px"); radius = Math.max(w * 0.6, 520); len = cards.length * (cw + gap); };
  measureArc(); addEventListener("resize", measureArc);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (!visible) cards.forEach((c) => { if (c.live) { c.live = false; c.el.classList.remove("on-air"); c.video.pause(); } }); }, { rootMargin: "100px" }).observe(arcStage);
  arcScroll = () => { if (!visible) return; const r = arcStage.getBoundingClientRect(); shift = -clamp((innerHeight * 1.2 - r.top) / (innerHeight * 1.4)) * 520; };
  const place = () => {
    cards.forEach((c, i) => {
      const p = ((i * (cw + gap) + offset + shift) % len + len * 1.5) % len - len / 2;
      const a = p / radius, front = Math.cos(a);
      c.el.style.transform = `translate3d(${Math.sin(a) * radius}px, ${(1 - front) * 50}px, ${(front - 1) * radius}px) rotateY(${a * 57.3}deg)`;
      c.el.style.opacity = clamp((front - 0.2) * 3);
      c.el.style.zIndex = Math.round(front * 100) + 100;
      const live = fx && Math.abs(p) < (cw + gap) * 0.7;
      if (live !== c.live) {
        c.live = live; c.el.classList.toggle("on-air", live);
        if (live) { if (!c.video.src) c.video.src = c.video.dataset.src; c.video.play().catch(() => {}); } else c.video.pause();
      }
    });
  };
  arcStage.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, t: performance.now() }; moved = false; target = null; arcStage.setPointerCapture(e.pointerId); });
  arcStage.addEventListener("pointermove", (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, now = performance.now();
    if (!moved && Math.abs(dx) > 5) { moved = true; arcStage.classList.add("drag"); }
    if (moved) { vel = dx / Math.max(1, (now - drag.t) / 16); offset += dx; drag.t = now; drag.x = e.clientX; }
  });
  const end = () => { drag = null; arcStage.classList.remove("drag"); vel = clamp(vel, -24, 24); setTimeout(() => { moved = false; }, 0); };
  arcStage.addEventListener("pointerup", end); arcStage.addEventListener("pointercancel", end);
  // keyboard focus brings that reel to the middle
  arc.addEventListener("focusin", (e) => { const i = cards.findIndex((c) => c.el === e.target); if (i < 0) return; const p = ((i * (cw + gap) + offset + shift) % len + len * 1.5) % len - len / 2; target = offset - p; });
  (function loop() {
    if (visible) {
      if (target !== null) { offset += (target - offset) * 0.12; if (Math.abs(target - offset) < 0.5) target = null; }
      else if (!drag) { vel *= 0.94; offset += (fx ? -0.55 : 0) + vel; }
      place();
    }
    requestAnimationFrame(loop);
  })();
}

// ---------- Results: pick a row, the pane turns to its real dashboard ----------
const rowsEl = $("[data-rows]");
if (rowsEl) {
  const rows = $$("[data-row]", rowsEl), flipper = $("[data-flipper]"), img = $("[data-r-img]"), about = $("[data-r-about]"), mk = $(".r-what .mk use");
  let cur = 0, busy = false, preloaded = false;
  const preload = () => { if (preloaded) return; preloaded = true; rows.forEach((r) => { const i = new Image(); i.src = r.dataset.img; }); };
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { preload(); o.disconnect(); } }, { rootMargin: "400px" }).observe(rowsEl);
  const show = (i) => {
    if (i === cur || busy) return; preload();
    const r = rows[i]; cur = i; busy = true;
    rows.forEach((x, k) => x.setAttribute("aria-current", k === i ? "true" : "false"));
    const swap = () => { img.src = r.dataset.img; img.alt = r.dataset.alt; img.height = r.dataset.h; about.textContent = r.dataset.about; mk.setAttribute("href", "#" + r.dataset.mk); };
    if (!fx) { swap(); busy = false; return; }
    flipper.classList.add("turn");
    setTimeout(() => { swap(); flipper.classList.remove("turn"); setTimeout(() => { busy = false; }, 260); }, 280);
    announce({ event: "result_view", where: r.dataset.fig });
  };
  rows.forEach((r, i) => { r.addEventListener("click", () => show(i)); r.addEventListener("focus", () => show(i)); if (fine) r.addEventListener("mouseenter", () => show(i)); });
}

// ---------- Growth-plan form: one form, at the bottom of the page or in the sheet ----------
const pf = $("[data-pf]");
if (pf) {
  const form = $("[data-form]", pf), home = $("[data-home]"), sheet = $("#sheet"), slot = $("[data-slot]", sheet);
  const steps = $$(".fstep", form), track = $("[data-track]", pf), count = $("[data-count-label]", pf);
  let source = "final", step = 1, lastFocus = null;
  const setErr = (k, t) => { const p = $(`[data-err="${k}"]`, form); p.textContent = t; p.closest(".field")?.classList.toggle("bad", !!t); };
  const go = (n, focus = true) => {
    step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
    track.classList.toggle("two", n === 2); count.textContent = `Step ${n} of 2`;
    if (focus) setTimeout(() => $(n === 2 ? "#pf-name" : "input[name=needs]", form)?.focus({ preventScroll: true }), 30);
    announce({ event: "form_step", step: n, where: source });
  };
  $("[data-next]", form).addEventListener("click", () => { if (!$("input[name=needs]:checked", form)) { setErr("needs", "Pick at least one, or the closest match."); return; } setErr("needs", ""); go(2); });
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
    const post = async (url, body, ok) => { try { const r = await fetch(url, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) }); return ok(r, await r.json().catch(() => ({}))); } catch { return false; } };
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
    pf.classList.add("done"); $(".done-box", pf).hidden = false;
    const h = $("[data-done-h]", pf); h.textContent = `Thanks, ${d.name.split(/\s+/)[0]}. You're in.`; h.focus({ preventScroll: true });
    if (!bot) announce({ event: "form_submit", where: source, lead_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) });
  });
  const openPlan = (where, plan = "") => {
    source = where; lastFocus = document.activeElement; $("input[name=plan]", form).value = plan;
    announce({ event: "cta_click", where }); announce({ event: "form_open", where });
    if (typeof sheet.showModal !== "function") { home.scrollIntoView({ block: "center" }); return; }
    slot.append(pf); root.classList.add("locked", "dock-hide"); sheet.showModal(); if (!pf.classList.contains("done")) go(step);
  };
  sheet.addEventListener("close", () => { root.classList.remove("locked", "dock-hide"); home.append(pf); lastFocus?.focus?.({ preventScroll: true }); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  $("[data-sheet-x]", sheet).addEventListener("click", () => sheet.close());
  $$("[data-plan]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openPlan(b.dataset.plan, b.dataset.planPick || ""); }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { announce({ event: "form_view", where: "final" }); o.disconnect(); } }, { threshold: 0.5 }).observe(home);
  new IntersectionObserver(([e]) => { if (!sheet.open) root.classList.toggle("dock-hide", e.isIntersecting); }, { threshold: 0.1 }).observe(home);
}

// simple hero motion: the stack rises in, holds for a beat, then opens once into the labelled board
if (stage && fx && innerWidth > 900) {
  const t0 = performance.now() + 1500, dur = 1500;
  const step = (t) => { const k = clamp((t - t0) / dur); openE = ease(k); frame(); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
