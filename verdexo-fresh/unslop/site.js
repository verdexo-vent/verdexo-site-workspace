// Verdexo, unslop version: menu, service tabs, reveals, the reel row, the results row and the How it works rail. Nothing loops on its own.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

// Smooth, weighted wheel scrolling (touch stays native). Anchor links glide to their section below the header.
if (!still && window.Lenis) new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, autoRaf: true, allowNestedScroll: true, anchors: true });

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

// Service switcher (Ads / Content / AI receptionist)
const switcher = $(".switcher");
const sws = $$(".sw", switcher);
let swi = 0;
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
sws.forEach((b, k) => b.addEventListener("click", () => pick(k)));
document.fonts.ready.then(movePill); addEventListener("resize", movePill);
pick(0);
// Reveal on scroll: one short fade per block
const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
  if (!isIntersecting) return; target.classList.add("seen"); seen.unobserve(target);
}), { rootMargin: "0px 0px -6% 0px" });
$$(".rv").forEach((el) => seen.observe(el));

// ---------- Work: a row of reels. A reel plays while it is mostly on screen ----------
const REELS = JSON.parse($("#reel-list").textContent);
const reelRow = $("[data-reels]");
REELS.forEach(({ file, label }) => {
  const el = document.createElement("figure"); el.className = "reel";
  el.innerHTML = `<div class="m"><img src="/media/reels/${file}.jpg" alt="" loading="lazy"><video muted loop playsinline preload="none" poster="/media/reels/${file}.jpg"><source src="/media/reels/${file}.mp4" type="video/mp4"></video></div><figcaption>${label}</figcaption>`;
  reelRow.append(el);
});
const reelIO = new IntersectionObserver((es) => es.forEach((e) => {
  const v = $("video", e.target), on = e.isIntersecting && !still;
  e.target.classList.toggle("on-air", on); on ? v.play().catch(() => {}) : v.pause();
}), { threshold: 0.7 });
$$(".reel", reelRow).forEach((r) => reelIO.observe(r));
const reelStep = () => $(".reel", reelRow).offsetWidth + parseFloat(getComputedStyle(reelRow).columnGap || 16);
$("[data-reel-prev]").addEventListener("click", () => reelRow.scrollBy({ left: -reelStep() * 2, behavior: still ? "auto" : "smooth" }));
$("[data-reel-next]").addEventListener("click", () => reelRow.scrollBy({ left: reelStep() * 2, behavior: still ? "auto" : "smooth" }));
function syncReels() { const max = reelRow.scrollWidth - reelRow.clientWidth; $("[data-reel-prev]").disabled = reelRow.scrollLeft <= 4; $("[data-reel-next]").disabled = reelRow.scrollLeft >= max - 4; }
reelRow.addEventListener("scroll", syncReels, { passive: true }); addEventListener("resize", syncReels); syncReels();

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
const proc = $("[data-process]");
const vlist = $(".vsteps", proc);
const vsteps = $$(".vstep", proc);
const railFill = $(".rail i", proc);
const near = new Map();
const watchNear = (el) => { near.set(el, false); nearIO.observe(el); };
const nearIO = new IntersectionObserver((es) => { es.forEach((e) => near.set(e.target, e.isIntersecting)); queueScroll(); }, { rootMargin: "200px 0px" });
watchNear(proc);

// The process rail stops at the last step's dot instead of running past it
const rail = $(".rail", proc);
function sizeRail() { const last = vsteps[vsteps.length - 1]; rail.style.bottom = vlist.offsetHeight - last.offsetTop - 48 + "px"; }
addEventListener("resize", sizeRail); addEventListener("load", sizeRail); document.fonts.ready.then(sizeRail); sizeRail();

let railP = -1;
function onScrollFrame() {
  if (near.get(proc) || railP < 0) {
    // How it works: the rail fills toward the middle of the screen and each step lights as the line reaches it
    const mid = innerHeight * 0.55, list = vlist.getBoundingClientRect();
    const p = Math.round(clamp((mid - list.top) / list.height) * 1000) / 1000;
    if (p !== railP) {
      railP = p; railFill.style.transform = `scaleY(${p})`;
      vsteps.forEach((s) => { const on = still || s.getBoundingClientRect().top + 40 < mid; if (on !== s.classList.contains("lit")) s.classList.toggle("lit", on); });
    }
  }
}
let scrollQueued = false;
const queueScroll = () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; onScrollFrame(); }); } };
addEventListener("scroll", queueScroll, { passive: true }); addEventListener("resize", queueScroll); onScrollFrame();

// Header hairline once the page scrolls, and a dark header over the Results section
let darkNav = false, scrolledNav = false;
const onScroll = () => {
  const sc = scrollY > 8; if (sc !== scrolledNav) { scrolledNav = sc; root.classList.toggle("scrolled", sc); }
  const r = results.getBoundingClientRect(), d = r.top < 50 && r.bottom > 50;
  if (d !== darkNav) { darkNav = d; root.classList.toggle("on-dark", d); }
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
