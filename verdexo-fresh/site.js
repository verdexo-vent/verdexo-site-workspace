// Verdexo site motion: entrance, rotating word, hero flow, service switcher, scroll scenes and the reel wall.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

// Smooth, weighted wheel scrolling (touch stays native). Anchor links glide to their section below the header.
if (!still && window.Lenis) new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: true, allowNestedScroll: true, anchors: true });

// If the 3D logo can't load (offline, blocked CDN), show the flat logo instead
setTimeout(() => { const h = $("[data-infinity]"); if (h && !h.classList.contains("is-3d")) h.classList.add("no-3d"); }, 6000);

// Menu on tablets and phones
const menuBtn = $(".menu-btn"), menu = $("#menu");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", open); menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (open) { menu.hidden = false; requestAnimationFrame(() => root.classList.add("menu-open")); }
  else { root.classList.remove("menu-open"); setTimeout(() => { if (!root.classList.contains("menu-open")) menu.hidden = true; }, 250); }
}
menuBtn.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
$$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); menuBtn.focus(); } });
addEventListener("resize", () => { if (innerWidth > 900 && root.classList.contains("menu-open")) setMenu(false); });

// Rotating word in the headline: calls → chats → bookings
const rot = $("[data-rotate]");
if (rot) {
  const items = $$(".rot-item", rot);
  let i = 0;
  const fit = () => { rot.style.width = items[i].offsetWidth + "px"; };
  document.fonts.ready.then(fit); addEventListener("resize", fit);
  if (!still) setInterval(() => {
    const prev = items[i]; i = (i + 1) % items.length;
    prev.classList.remove("on"); prev.classList.add("out");
    setTimeout(() => prev.classList.remove("out"), 600);
    items[i].classList.add("on"); fit();
  }, 2600);
}

// Hero flow: what we run lights up, then what it brings in, one pair at a time
const ins = $$("[data-flow=in] .note"), outs = $$("[data-flow=out] .note");
let fi = 0;
function flow() {
  ins.forEach((n, k) => n.classList.toggle("hl", k === fi));
  outs.forEach((n) => n.classList.remove("hl"));
  setTimeout(() => outs[fi]?.classList.add("hl"), still ? 0 : 700);
}
flow();
if (!still) setInterval(() => { fi = (fi + 1) % ins.length; flow(); }, 2800);

// Service switcher (Ads / Content / AI receptionist)
const switcher = $(".switcher");
const sws = $$(".sw", switcher);
let swAuto = !still, swi = 0;
function movePill() {
  const b = sws[swi];
  switcher.style.setProperty("--sx", b.offsetLeft + "px");
  switcher.style.setProperty("--sw", b.offsetWidth + "px");
}
function pick(k) {
  swi = k;
  sws.forEach((b, j) => {
    const on = j === k, panel = document.getElementById(b.getAttribute("aria-controls"));
    b.classList.toggle("on", on); b.setAttribute("aria-selected", on);
    panel.hidden = !on; panel.classList.toggle("on", on);
  });
  movePill();
}
sws.forEach((b, k) => b.addEventListener("click", () => { swAuto = false; pick(k); }));
document.fonts.ready.then(movePill); addEventListener("resize", movePill);
pick(0);
let swInView = false;
new IntersectionObserver(([e]) => { swInView = e.isIntersecting; }, { threshold: 0.4 }).observe($(".panel"));
setInterval(() => { if (swAuto && swInView) pick((swi + 1) % sws.length); }, 7000);

// Reveal on scroll, staggered within each group
const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
  if (!isIntersecting) return; target.classList.add("seen"); seen.unobserve(target);
}), { rootMargin: "0px 0px -6% 0px" });
$$(".rv").forEach((el) => seen.observe(el));

// ---------- Reel wall: spins on its own, follows the scroll, can be dragged ----------
const REELS = JSON.parse($("#reel-list").textContent);
const arc = $("[data-arc]");
const copies = Math.max(2, Math.ceil(18 / REELS.length));
const acards = Array.from({ length: copies }, () => REELS).flat().map(({ file, label }) => {
  const el = document.createElement("div"); el.className = "acard";
  el.innerHTML = `<div class="m"><img src="/media/reels/${file}.jpg" alt="" draggable="false" loading="lazy"><video muted loop playsinline preload="none" poster="/media/reels/${file}.jpg"><source src="/media/reels/${file}.mp4" type="video/mp4"></video><span class="lbl">${label}</span></div>`;
  arc.append(el); return { el, video: $("video", el), live: false };
});
let cw, gap, radius, len;
function measureArc() {
  const w = arc.clientWidth;
  cw = w < 600 ? 140 : w < 1000 ? 170 : 196; gap = w < 600 ? 14 : 24;
  arc.style.setProperty("--cw", cw + "px");
  radius = Math.max(w * 0.6, 520); len = acards.length * (cw + gap);
}
measureArc(); addEventListener("resize", measureArc);
let offset = 0, vel = 0, drag = null, arcVisible = false, scrollShift = 0;
// Videos only play while the wall is on screen; off screen they stop decoding so the rest of the page scrolls smoothly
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
    if (live !== c.live) { c.live = live; c.el.classList.toggle("on-air", live); live && !still ? c.video.play().catch(() => {}) : c.video.pause(); }
  });
}
arc.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, t: performance.now() }; arc.setPointerCapture(e.pointerId); arc.classList.add("dragging"); });
arc.addEventListener("pointermove", (e) => {
  if (!drag) return; const dx = e.clientX - drag.x, now = performance.now();
  vel = dx / Math.max(1, (now - drag.t) / 16); offset += dx; drag.t = now; drag.x = e.clientX;
});
const endDrag = () => { drag = null; arc.classList.remove("dragging"); vel = clamp(vel, -24, 24); };
arc.addEventListener("pointerup", endDrag); arc.addEventListener("pointercancel", endDrag);

// ---------- Results: dashboards in a row you move through with the arrows, a swipe or a drag ----------
const results = $("[data-results]");
const track = $("[data-track]", results);
const shots = $$(".res", track);
const prevBtn = $("[data-prev]", results), nextBtn = $("[data-next]", results);
const curEl = $("[data-cur]", results), progEl = $(".res-prog i", results);
const pad2 = (n) => String(n).padStart(2, "0");
$("[data-total]", results).textContent = pad2(shots.length);
const stepX = () => shots[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap || 20);
function syncResults() {
  const max = track.scrollWidth - track.clientWidth, x = track.scrollLeft;
  const k = Math.min(shots.length - 1, Math.round(x / stepX()));
  const cur = x >= max - 4 ? shots.length : k + 1;
  curEl.textContent = pad2(cur);
  progEl.style.transform = `scaleX(${cur / shots.length})`;
  prevBtn.disabled = x <= 4; nextBtn.disabled = x >= max - 4;
}
const go = (dir) => track.scrollBy({ left: dir * stepX(), behavior: still ? "auto" : "smooth" });
prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));
track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } });
let resTick = false;
track.addEventListener("scroll", () => { if (!resTick) { resTick = true; requestAnimationFrame(() => { resTick = false; syncResults(); }); } }, { passive: true });
addEventListener("resize", syncResults); syncResults();
// Drag with a mouse; touch and trackpads scroll natively
let tDrag = null;
track.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a, button")) return;
  tDrag = { x: e.clientX, left: track.scrollLeft, moved: false };
});
addEventListener("pointermove", (e) => {
  if (!tDrag) return; const dx = e.clientX - tDrag.x;
  if (!tDrag.moved && Math.abs(dx) > 4) { tDrag.moved = true; track.classList.add("dragging"); }
  if (tDrag.moved) track.scrollLeft = tDrag.left - dx;
});
addEventListener("pointerup", () => {
  if (!tDrag) return; const moved = tDrag.moved; tDrag = null;
  if (!moved) return;
  // land on the nearest card once snapping is back on
  const x = track.scrollLeft; track.classList.remove("dragging"); track.scrollLeft = x;
  const k = Math.round(x / stepX()); track.scrollTo({ left: k * stepX(), behavior: still ? "auto" : "smooth" });
});

// ---------- Scroll scenes: only touch what's on screen, and only when a value changes ----------
const panelWrap = $("[data-tilt-in]");
const proc = $("[data-process]");
const vlist = $(".vsteps", proc);
const vsteps = $$(".vstep", proc);
const railFill = $(".rail i", proc);
const near = new Map();
const watchNear = (el) => { near.set(el, false); nearIO.observe(el); };
const nearIO = new IntersectionObserver((es) => { es.forEach((e) => near.set(e.target, e.isIntersecting)); queueScroll(); }, { rootMargin: "200px 0px" });
watchNear(panelWrap); watchNear(proc);

// The process rail stops at the last step's dot instead of running past it
const rail = $(".rail", proc);
function sizeRail() { const last = vsteps[vsteps.length - 1]; rail.style.bottom = vlist.offsetHeight - last.offsetTop - 48 + "px"; }
addEventListener("resize", sizeRail); addEventListener("load", sizeRail); document.fonts.ready.then(sizeRail); sizeRail();

function progress(el, start = 1, end = 0.35) {           // 0 when the top reaches start×viewport, 1 at end×viewport
  const r = el.getBoundingClientRect();
  return clamp((innerHeight * start - r.top) / (innerHeight * (start - end)));
}
let tiltP = -1, railP = -1;
function onScrollFrame() {
  if (!still && near.get(panelWrap)) {
    const p = Math.round(progress(panelWrap, 1, 0.45) * 500) / 500;
    if (p !== tiltP) { tiltP = p; panelWrap.style.transform = `perspective(1800px) rotateX(${((1 - p) * 12).toFixed(2)}deg) scale(${(0.96 + p * 0.04).toFixed(4)})`; }
  }
  if (near.get(proc) || railP < 0) {
    // How it works: the rail fills toward the middle of the screen and each step lights as the line reaches it
    const mid = innerHeight * 0.55, list = vlist.getBoundingClientRect();
    const p = Math.round(clamp((mid - list.top) / list.height) * 1000) / 1000;
    if (p !== railP) {
      railP = p; railFill.style.transform = `scaleY(${p})`;
      vsteps.forEach((s) => { const on = still || s.getBoundingClientRect().top + 40 < mid; if (on !== s.classList.contains("lit")) s.classList.toggle("lit", on); });
    }
  }
  if (arcVisible && !still) scrollShift = -progress($("[data-arc-stage]"), 1.2, -0.2) * 700;
}
let scrollQueued = false;
const queueScroll = () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScrollFrame(); }); } };
addEventListener("scroll", queueScroll, { passive: true }); addEventListener("resize", queueScroll); onScrollFrame();

// The reel wall animates on its own, only while it's on screen
function arcFrame() {
  if (arcVisible) { if (!drag) { vel *= 0.94; offset += (still ? 0 : -0.55) + vel; } placeArc(); }
  requestAnimationFrame(arcFrame);
}
requestAnimationFrame(arcFrame);

// Header shadow, and dark glass while the header sits over the Results section
let darkNav = false, scrolledNav = false;
const onScroll = () => {
  const sc = scrollY > 8; if (sc !== scrolledNav) { scrolledNav = sc; root.classList.toggle("scrolled", sc); }
  const r = results.getBoundingClientRect(), d = r.top < 50 && r.bottom > 50;
  if (d !== darkNav) { darkNav = d; root.classList.toggle("on-dark", d); }
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
