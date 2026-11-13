// Verdexo site: entrance, showcase tabs, scroll reveals, counters, results carousel, reels.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;

// Entrance
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));

// Header shadow once the page moves
const onScroll = () => root.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Videos play only while on screen
const playing = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !still && !target.closest("[hidden]")) target.play().catch(() => {});
    else target.pause();
  });
}, { threshold: 0.25 });

// Showcase: three tabs that advance on their own until the visitor picks one
const show = document.querySelector("[data-show]");
const tabs = [...show.querySelectorAll(".tab")];
let auto = !still;
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab, panel = document.getElementById(t.getAttribute("aria-controls"));
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    panel.hidden = !on; panel.classList.toggle("on", on);
    panel.querySelectorAll("video").forEach((v) => on ? playing.observe(v) : (playing.unobserve(v), v.pause()));
  });
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => { auto = false; root.classList.remove("auto"); select(t); });
  t.addEventListener("keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); n.click(); }
  });
  t.querySelector("i").addEventListener("animationend", () => { if (auto) select(tabs[(i + 1) % tabs.length]); });
});
if (auto) root.classList.add("auto");
select(tabs[0]);

// Scroll reveals, staggered within each group
const seen = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.classList.add("seen"); seen.unobserve(target);
  });
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".rv").forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("rv"));
  el.style.setProperty("--d", Math.min(sibs.indexOf(el), 5) * 0.08 + "s");
  seen.observe(el);
});

// Numbers count up when they come into view
const fmt = (v, dec) => v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const counter = new IntersectionObserver((entries) => {
  entries.forEach(({ target: el, isIntersecting }) => {
    if (!isIntersecting) return;
    counter.unobserve(el);
    const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + fmt(to * e, dec) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
if (!still) document.querySelectorAll("[data-to]").forEach((el) => counter.observe(el));

// Results carousel arrows
const track = document.querySelector("[data-track]");
document.querySelectorAll(".ar").forEach((b) => b.addEventListener("click", () => {
  const card = track.querySelector(".res");
  track.scrollBy({ left: Number(b.dataset.dir) * (card.offsetWidth + 20), behavior: still ? "auto" : "smooth" });
}));

// Reels: play in view; tap to play or pause
document.querySelectorAll("[data-reels] video, .svc video").forEach((v) => playing.observe(v));
document.querySelectorAll(".reel").forEach((r) => r.addEventListener("click", () => {
  const v = r.querySelector("video"); v.paused ? v.play().catch(() => {}) : v.pause();
}));
