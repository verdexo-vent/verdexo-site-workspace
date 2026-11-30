// Verdexo v4: menu, growth-plan form (inline and as a dialog), results carousel, reel wall,
// How it works rail, plan card tilt, reveals and click tracking.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
// Only the live site sends leads or tracking. Previews show the success step and log the lead instead.
const LIVE = /(^|\.)verdexoventures\.com$/.test(location.hostname);

requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));
if (!still && window.Lenis) new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: true, allowNestedScroll: true, anchors: true });

let arcVisible = false, scrollShift = 0;

// ---------- Hero switch: reel wall (default) or the 3D loop at ?hero=loop ----------
// three.js only loads for the loop: in the hero for ?hero=loop, otherwise once the final section is near.
const loopHost = $("[data-infinity]");
const loadLoop = () => import("/hero3d.js?v=16").catch(() => loopHost?.classList.add("no-3d"));
if (loopHost) {
  if (root.classList.contains("hero-loop")) {
    $("[data-loop-stage]").hidden = false;
    const band = $("#work .head"), wall = $("[data-arc-stage]");
    if (band && wall) band.after(wall);
    loadLoop();
  } else {
    const slot = $("[data-loop-slot]");
    if (slot) {
      slot.append(loopHost);
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); loadLoop(); } }, { rootMargin: "600px 0px" }).observe(slot);
    }
  }
}

// ---------- Tracking: the page announces moments, Google Tag Manager decides what to send ----------
const announce = (data) => { (window.dataLayer = window.dataLayer || []).push(data); if (!LIVE) console.debug("[dataLayer]", data); };
$$("[data-wa]").forEach((a) => a.addEventListener("click", () => announce({ event: "whatsapp_click", where: a.dataset.wa })));
$$("[data-call]").forEach((a) => a.addEventListener("click", () => announce({ event: "call_click", where: a.dataset.call })));
$$("[data-track]").forEach((a) => a.addEventListener("click", () => announce({ event: "cta_click", where: a.dataset.track })));

// ---------- Menu on tablets and phones ----------
const menuBtn = $(".menu-btn"), menu = $("#menu");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (open) { menu.hidden = false; requestAnimationFrame(() => root.classList.add("menu-open")); }
  else { root.classList.remove("menu-open"); setTimeout(() => { if (!root.classList.contains("menu-open")) menu.hidden = true; }, 250); }
}
menuBtn.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("resize", () => { if (innerWidth > 760 && root.classList.contains("menu-open")) setMenu(false); });

// ---------- Growth-plan form: one form, shown in the final section or moved into a dialog ----------
const pf = $("[data-pf]"), form = $("[data-pf-form]", pf);
const home = $("[data-form-home]"), dialog = $("#pf-dialog"), dialogSlot = $("[data-form-dialog]", dialog);
const steps = $$(".pf-step-body", form), bars = $$(".pf-bar span", pf), stepNo = $("[data-pf-stepno]", pf);
let source = "final", step = 1;

const setErr = (key, text) => {
  const p = $(`[data-err="${key}"]`, form); if (p) p.textContent = text;
  p?.closest(".pf-field")?.classList.toggle("bad", !!text);
};
const digits = (v) => v.replace(/\D/g, "").length;
function goStep(n, focus = true) {
  step = n;
  steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
  bars.forEach((b, i) => b.classList.toggle("on", i < n));
  stepNo.textContent = `Step ${n} of 2`;
  if (focus) setTimeout(() => $(n === 2 ? "#pf-name" : "input[name=needs]", form)?.focus({ preventScroll: true }), 60);
  announce({ event: "form_step", step: n, where: source });
}
$("[data-pf-next]", form).addEventListener("click", () => {
  if (!$("input[name=needs]:checked", form)) { setErr("needs", "Pick at least one, or the closest match."); return; }
  setErr("needs", ""); goStep(2);
});
$("[data-pf-back]", form).addEventListener("click", () => goStep(1));
$$("input[name=needs]", form).forEach((c) => c.addEventListener("change", () => setErr("needs", "")));
form.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && step === 1 && e.target.tagName !== "BUTTON") { e.preventDefault(); $("[data-pf-next]", form).click(); }
});
$("#pf-name").addEventListener("input", () => setErr("name", ""));
$("#pf-phone").addEventListener("input", () => setErr("phone", ""));

// Same lead shape as the landing page, so it lands in the same inbox and the same /leads/ list
const LEAD_FORM_ID = "a566b2b102e559919d6cba261587a8e0";
async function sendLead(d) {
  const q = new URLSearchParams(location.search);
  const ist = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  const page = `${location.origin}${location.pathname}#${source}`;
  const mail = {
    _subject: `New lead: ${d.name}${d.business ? ` (${d.business})` : ""} - free growth plan (website)`,
    _template: "table", _captcha: "false",
    "Name": d.name, "Phone / WhatsApp": d.phone,
    ...(d.business && { "Business or website": d.business }),
    ...(d.needs && { "Wants help with": d.needs }),
    ...(d.plan && { "Plan they asked about": d.plan }),
    "Form": `Free growth plan (main site, ${source})`, "Submitted (IST)": ist, "Page": page,
  };
  const rec = { name: d.name, phone: d.phone, business: d.business || "", needs: [d.needs, d.plan && `Plan: ${d.plan}`].filter(Boolean).join(", "), form: "lead-form", page };
  for (const k of ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) if (q.get(k)) mail[k] = rec[k] = q.get(k);
  if (!LIVE) { console.info("[preview] lead not sent:", rec); return true; }
  const post = async (url, body, ok) => {
    try {
      const r = await fetch(url, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
      return ok(r, await r.json().catch(() => ({})));
    } catch { return false; }
  };
  const [mailed, stored] = await Promise.all([
    post(`https://formsubmit.co/ajax/${LEAD_FORM_ID}`, mail, (r, j) => r.ok && String(j.success) !== "false"),
    post("/lead.php", rec, (r, j) => r.ok && j.ok === true),
  ]);
  return mailed || stored;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const d = { name: String(fd.get("name") || "").trim(), phone: String(fd.get("phone") || "").trim(), business: String(fd.get("business") || "").trim(), needs: fd.getAll("needs").join(", "), plan: String(fd.get("plan") || "") };
  let bad = null;
  if (!d.name) { setErr("name", "Please add your name."); bad ||= $("#pf-name"); }
  if (digits(d.phone) < 8) { setErr("phone", "Please add a phone or WhatsApp number we can reach."); bad ||= $("#pf-phone"); }
  if (bad) { bad.focus(); return; }
  const bot = !!fd.get("company_website");
  const btn = $("[type=submit]", form), fail = $(".pf-fail", form);
  if (btn.disabled) return;
  btn.disabled = true; btn.classList.add("busy"); fail.hidden = true;
  const sent = bot || await sendLead(d);
  btn.disabled = false; btn.classList.remove("busy");
  if (!sent) { fail.hidden = false; announce({ event: "lead_send_failed", where: source }); return; }
  pf.classList.add("done");
  const ok = $(".pf-ok", pf); ok.hidden = false;
  $("[data-pf-ok-h]", pf).textContent = `Thanks, ${d.name.split(/\s+/)[0]}. You're in.`;
  if (!bot) announce({ event: "form_submit", where: source, lead_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) });
});

function openPlan(where, plan = "") {
  source = where;
  $("input[name=plan]", form).value = plan;
  announce({ event: "cta_click", where });
  announce({ event: "form_open", where });
  if (typeof dialog.showModal !== "function") { home.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" }); return; }
  dialogSlot.append($(".plan-form", home) || $(".plan-form", dialogSlot));
  root.classList.add("dialog-open");
  dialog.showModal();
  if (!pf.classList.contains("done")) goStep(step);
}
function closePlan() { dialog.close(); }
dialog.addEventListener("close", () => { root.classList.remove("dialog-open"); home.append($(".plan-form", dialogSlot) || $(".plan-form", home)); });
dialog.addEventListener("click", (e) => { if (e.target === dialog) closePlan(); });
$("[data-pf-close]", dialog).addEventListener("click", closePlan);
$$("[data-plan]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openPlan(b.dataset.plan, b.dataset.planPick || ""); }));
// The form at the bottom counts as opened once people reach it
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { announce({ event: "form_view", where: "final" }); o.disconnect(); } }, { threshold: 0.5 }).observe(home);

// ---------- Service tabs ----------
if ($(".switcher")) {
const switcher = $(".switcher"), sws = $$(".sw", switcher);
let swi = 0;
function movePill() { const b = sws[swi]; switcher.style.setProperty("--sx", b.offsetLeft + "px"); switcher.style.setProperty("--sw", b.offsetWidth + "px"); }
function pick(k) {
  swi = k;
  sws.forEach((b, j) => {
    const on = j === k, panel = document.getElementById(b.getAttribute("aria-controls"));
    b.classList.toggle("on", on); b.setAttribute("aria-selected", on);
    panel.hidden = !on; panel.classList.toggle("on", on);
  });
  movePill();
}
sws.forEach((b, k) => b.addEventListener("click", () => pick(k)));
document.fonts.ready.then(movePill); addEventListener("resize", movePill);
pick(0);
}

// ---------- Reveal on scroll ----------
const seen = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
  if (isIntersecting) { target.classList.add("seen"); seen.unobserve(target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$(".rv").forEach((el) => seen.observe(el));

// ---------- Results: a row you move through with arrows, a swipe or a drag ----------
if ($("[data-results]")) {
const results = $("[data-results]"), track = $("[data-track]", results), shots = $$(".res", track);
const prevBtn = $("[data-prev]", results), nextBtn = $("[data-next]", results), curEl = $("[data-cur]", results);
const pad2 = (n) => String(n).padStart(2, "0");
$("[data-total]", results).textContent = pad2(shots.length);
const stepX = () => shots[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 16);
function syncResults() {
  const max = track.scrollWidth - track.clientWidth, x = track.scrollLeft;
  curEl.textContent = pad2(x >= max - 4 ? shots.length : Math.min(shots.length - 1, Math.round(x / stepX())) + 1);
  prevBtn.disabled = x <= 4; nextBtn.disabled = x >= max - 4;
}
const go = (dir) => { track.scrollBy({ left: dir * stepX(), behavior: still ? "auto" : "smooth" }); announce({ event: "results_arrow", dir }); };
prevBtn.addEventListener("click", () => go(-1)); nextBtn.addEventListener("click", () => go(1));
track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } });
let resTick = false;
track.addEventListener("scroll", () => { if (!resTick) { resTick = true; requestAnimationFrame(() => { resTick = false; syncResults(); }); } }, { passive: true });
addEventListener("resize", syncResults); syncResults();
let tDrag = null;
track.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 0 && !e.target.closest("a, button")) tDrag = { x: e.clientX, left: track.scrollLeft, moved: false }; });
addEventListener("pointermove", (e) => {
  if (!tDrag) return; const dx = e.clientX - tDrag.x;
  if (!tDrag.moved && Math.abs(dx) > 4) { tDrag.moved = true; track.classList.add("dragging"); }
  if (tDrag.moved) track.scrollLeft = tDrag.left - dx;
});
addEventListener("pointerup", () => {
  if (!tDrag) return; const moved = tDrag.moved; tDrag = null; if (!moved) return;
  const x = track.scrollLeft; track.classList.remove("dragging"); track.scrollLeft = x;
  track.scrollTo({ left: Math.round(x / stepX()) * stepX(), behavior: still ? "auto" : "smooth" });
});
}

// ---------- Reel wall: spins on its own, follows the scroll, can be dragged ----------
if ($("[data-arc]")) {
const REELS = JSON.parse($("#reel-list").textContent);
const arc = $("[data-arc]");
const copies = Math.max(2, Math.ceil(18 / REELS.length));
const acards = Array.from({ length: copies }, () => REELS).flat().map(({ file, label }) => {
  const el = document.createElement("div"); el.className = "acard";
  el.innerHTML = `<div class="m"><img src="/media/reels/${file}.jpg" alt="" draggable="false" loading="lazy"><video muted loop playsinline preload="none" poster="/media/reels/${file}.jpg"><source src="/media/reels/${file}.mp4" type="video/mp4"></video><span class="lbl">${label}</span></div>`;
  arc.append(el); return { el, video: $("video", el), live: false, file };
});
let cw, gap, radius, len;
function measureArc() {
  const w = arc.clientWidth;
  cw = w < 600 ? 140 : w < 1000 ? 170 : 196; gap = w < 600 ? 14 : 24;
  arc.style.setProperty("--cw", cw + "px");
  radius = Math.max(w * 0.6, 520); len = acards.length * (cw + gap);
}
measureArc(); addEventListener("resize", measureArc);
let offset = 0, vel = 0, drag = null, reelPlayed = false;
// Videos only play while the wall is on screen; off screen they stop decoding so the rest of the page stays smooth
new IntersectionObserver(([e]) => {
  arcVisible = e.isIntersecting;
  if (!arcVisible) acards.forEach((c) => { if (c.live) { c.live = false; c.el.classList.remove("on-air"); c.video.pause(); } });
}).observe(arc);
function placeArc() {
  acards.forEach((c, i) => {
    const p = ((i * (cw + gap) + offset + scrollShift) % len + len * 1.5) % len - len / 2;
    const a = p / radius, front = Math.cos(a);
    c.el.style.transform = `translate3d(${Math.sin(a) * radius}px, ${(1 - front) * 50}px, ${(front - 1) * radius}px) rotateY(${a * 57.3}deg)`;
    c.el.style.opacity = clamp((front - 0.2) * 3);
    c.el.style.zIndex = Math.round(front * 100) + 100;
    const live = Math.abs(p) < (cw + gap) * 1.6;
    if (live !== c.live) {
      c.live = live; c.el.classList.toggle("on-air", live);
      if (live && !still) { c.video.play().catch(() => {}); if (!reelPlayed) { reelPlayed = true; announce({ event: "reel_play", reel: c.file }); } }
      else c.video.pause();
    }
  });
}
arc.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, t: performance.now() }; arc.setPointerCapture(e.pointerId); arc.classList.add("dragging"); });
arc.addEventListener("pointermove", (e) => {
  if (!drag) return; const dx = e.clientX - drag.x, now = performance.now();
  vel = dx / Math.max(1, (now - drag.t) / 16); offset += dx; drag.t = now; drag.x = e.clientX;
});
const endDrag = () => { drag = null; arc.classList.remove("dragging"); vel = clamp(vel, -24, 24); };
arc.addEventListener("pointerup", endDrag); arc.addEventListener("pointercancel", endDrag);
(function arcFrame() {
  if (arcVisible) { if (!drag) { vel *= 0.94; offset += (still ? 0 : -0.55) + vel; } placeArc(); }
  requestAnimationFrame(arcFrame);
})();
}

// ---------- Scroll scenes: the How it works rail and the reel wall's scroll drift ----------
if ($("[data-process]") && $("[data-arc-stage]")) {
const proc = $("[data-process]"), vlist = $(".vsteps", proc), vsteps = $$(".vstep", proc), railFill = $(".rail i", proc), rail = $(".rail", proc);
const stage = $("[data-arc-stage]");
let procNear = false;
new IntersectionObserver(([e]) => { procNear = e.isIntersecting; queueScroll(); }, { rootMargin: "200px 0px" }).observe(proc);
function sizeRail() { const last = vsteps[vsteps.length - 1]; rail.style.bottom = vlist.offsetHeight - last.offsetTop - 48 + "px"; }
addEventListener("resize", sizeRail); addEventListener("load", sizeRail); document.fonts.ready.then(sizeRail); sizeRail();
let railP = -1;
function onScrollFrame() {
  if (procNear || railP < 0) {
    const mid = innerHeight * 0.55, list = vlist.getBoundingClientRect();
    const p = Math.round(clamp((mid - list.top) / list.height) * 1000) / 1000;
    if (p !== railP) {
      railP = p; railFill.style.transform = `scaleY(${p})`;
      vsteps.forEach((s) => { const on = still || s.getBoundingClientRect().top + 40 < mid; if (on !== s.classList.contains("lit")) s.classList.toggle("lit", on); });
    }
  }
  if (arcVisible && !still) {
    const r = stage.getBoundingClientRect();
    scrollShift = -clamp((innerHeight * 1.2 - r.top) / (innerHeight * 1.4)) * 700;
  }
}
let scrollQueued = false;
function queueScroll() { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScrollFrame(); }); } }
addEventListener("scroll", queueScroll, { passive: true }); addEventListener("resize", queueScroll); onScrollFrame();
}

// ---------- Ongoing plan card: a gentle spring tilt with glare (mouse only) ----------
const tiltCard = $("[data-tilt]");
if (tiltCard && finePointer && !still) {
  let tx = 0, ty = 0, rx = 0, ry = 0, vx = 0, vy = 0, running = false;
  const k = 150, damp = 20, mass = 0.5, dt = 1 / 60;
  const tick = () => {
    const ax = (-k * (rx - tx) - damp * vx) / mass, ay = (-k * (ry - ty) - damp * vy) / mass;
    vx += ax * dt; vy += ay * dt; rx += vx * dt; ry += vy * dt;
    tiltCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (Math.abs(rx - tx) + Math.abs(ry - ty) + Math.abs(vx) + Math.abs(vy) > 0.01) requestAnimationFrame(tick); else running = false;
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
  tiltCard.addEventListener("pointermove", (e) => {
    const r = tiltCard.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    tx = -py * 12; ty = px * 12;
    tiltCard.style.setProperty("--gx", `${(px + 0.5) * 100}%`); tiltCard.style.setProperty("--gy", `${(py + 0.5) * 100}%`); tiltCard.style.setProperty("--glare", 1);
    kick();
  });
  tiltCard.addEventListener("pointerleave", () => { tx = ty = 0; tiltCard.style.setProperty("--glare", 0); kick(); });
}

// ---------- Header: hairline once the page moves, dark over the Results section ----------
let darkNav = false, scrolledNav = false;
const onScroll = () => {
  const sc = scrollY > 8; if (sc !== scrolledNav) { scrolledNav = sc; root.classList.toggle("scrolled", sc); }
  const res = $("[data-results]"); if (!res) return;
  const r = res.getBoundingClientRect(), d = r.top < 40 && r.bottom > 40;
  if (d !== darkNav) { darkNav = d; root.classList.toggle("on-dark", d); }
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
