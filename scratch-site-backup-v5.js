// Verdexo site motion: entrance, rotating word, hero flow, service switcher, scroll scenes and the reel wall.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phone = () => innerWidth <= 600;
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

// If the 3D logo can't load (offline, blocked CDN), show the flat logo instead
setTimeout(() => { const h = $("[data-infinity]"); if (h && !h.classList.contains("is-3d")) h.classList.add("no-3d"); }, 6000);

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
}), { rootMargin: "0px 0px -12% 0px" });
$$(".rv").forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("rv"));
  el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 0.07 + "s");
  seen.observe(el);
});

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
new IntersectionObserver(([e]) => { arcVisible = e.isIntersecting; }).observe(arc);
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

// ---------- Scroll scenes ----------
const panelWrap = $("[data-tilt-in]");
const proc = $("[data-process]");
const vlist = $(".vsteps", proc);
const vsteps = $$(".vstep", proc);
const pinSec = $("[data-pin]");
const track = $("[data-track]");
function sizePin() {
  if (phone()) { pinSec.style.height = ""; return; }
  const extra = Math.max(0, track.scrollWidth - track.clientWidth);
  pinSec.style.height = $(".pin", pinSec).offsetHeight + extra + "px";
}
addEventListener("resize", sizePin); addEventListener("load", sizePin); sizePin();

// The process rail stops at the last step's dot instead of running past it
const rail = $(".rail", proc);
function sizeRail() { const last = vsteps[vsteps.length - 1]; rail.style.bottom = vlist.offsetHeight - last.offsetTop - 48 + "px"; }
addEventListener("resize", sizeRail); addEventListener("load", sizeRail); document.fonts.ready.then(sizeRail); sizeRail();

function progress(el, start = 1, end = 0.35) {           // 0 when the top reaches start×viewport, 1 at end×viewport
  const r = el.getBoundingClientRect();
  return clamp((innerHeight * start - r.top) / (innerHeight * (start - end)));
}
function onFrame() {
  if (!still) {
    panelWrap.style.setProperty("--p", progress(panelWrap, 1, 0.45).toFixed(3));
    if (!phone()) {
      const r = pinSec.getBoundingClientRect(), span = pinSec.offsetHeight - innerHeight;
      const p = clamp(-r.top / Math.max(1, span));
      track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - track.clientWidth)}px,0,0)`;
      pinSec.style.setProperty("--p", p.toFixed(3));
    }
    if (arcVisible) scrollShift = -progress($("[data-arc-stage]"), 1.2, -0.2) * 700;
  }
  // How it works: the rail fills toward the middle of the screen and each step lights as the line reaches it
  const mid = innerHeight * 0.55, list = vlist.getBoundingClientRect();
  proc.style.setProperty("--p", clamp((mid - list.top) / list.height).toFixed(3));
  vsteps.forEach((s) => s.classList.toggle("lit", still || s.getBoundingClientRect().top + 40 < mid));

  if (arcVisible) { if (!drag) { vel *= 0.94; offset += (still ? 0 : -0.55) + vel; } placeArc(); }
  requestAnimationFrame(onFrame);
}
requestAnimationFrame(onFrame);

// Header shadow, and dark glass while the header sits over the Results section
const onScroll = () => {
  root.classList.toggle("scrolled", scrollY > 8);
  const r = pinSec.getBoundingClientRect();
  root.classList.toggle("on-dark", r.top < 50 && r.bottom > 50);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
