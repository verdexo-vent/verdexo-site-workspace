// Hero: the reel arc, the entrance, and the numbers.
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const REELS = ["billboard", "verdexo", "get-found", "same", "prachi", "immunitywize"];

// Arc: reels laid along a shallow cylinder that turns slowly. Cards near the front play; the rest show a still.
const arc = document.querySelector("[data-arc]");
const cards = [...REELS, ...REELS, ...REELS].map((name) => {
  const el = document.createElement("div"); el.className = "card";
  el.innerHTML = `<div class="m"><img src="/media/reels/${name}.jpg" alt="" draggable="false"><video muted loop playsinline preload="none" poster="/media/reels/${name}.jpg"><source src="/media/reels/${name}.mp4" type="video/mp4"></video></div>`;
  arc.append(el);
  return { el, video: el.querySelector("video"), live: false };
});

// Cards sit on a strip that wraps; each card's place on the strip maps to an angle on a wide, shallow arc.
let cw, gap, radius, len;
function measure() {
  const w = arc.clientWidth;
  cw = w < 600 ? 128 : w < 1000 ? 156 : 176;
  gap = w < 600 ? 14 : 22;
  arc.style.setProperty("--cw", cw + "px");
  radius = Math.max(w * 0.62, 520);
  len = cards.length * (cw + gap);
}
measure();
addEventListener("resize", measure);

let offset = 0, speed = still ? 0 : -0.35, drag = null, vel = 0;
function place() {
  cards.forEach((c, i) => {
    const p = ((i * (cw + gap) + offset) % len + len * 1.5) % len - len / 2;  // -len/2..len/2, 0 = front
    const a = p / radius, deg = a * 180 / Math.PI, front = Math.cos(a);
    const x = Math.sin(a) * radius, z = (front - 1) * radius;
    c.el.style.transform = `translate3d(${x}px, ${(1 - front) * 40}px, ${z}px) rotateY(${deg}deg)`;
    c.el.style.opacity = Math.max(0, Math.min(1, (front - 0.2) * 3));
    c.el.style.zIndex = Math.round(front * 100) + 100;
    const live = Math.abs(p) < (cw + gap) * 1.6;            // at most 3 videos play
    if (live !== c.live) {
      c.live = live; c.el.classList.toggle("live", live);
      if (live && !still) c.video.play().catch(() => {}); else c.video.pause();
    }
  });
}
function tick() {
  if (!drag) { vel *= 0.94; offset += speed + vel; }
  place();
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Drag to spin
arc.addEventListener("pointerdown", (e) => {
  drag = { x: e.clientX, t: performance.now() };
  arc.setPointerCapture(e.pointerId); arc.classList.add("dragging");
});
arc.addEventListener("pointermove", (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x, now = performance.now();
  vel = dx / Math.max(1, (now - drag.t) / 16);
  offset += dx; drag.t = now; drag.x = e.clientX;
});
const end = () => { drag = null; arc.classList.remove("dragging"); vel = Math.max(-24, Math.min(24, vel)); };
arc.addEventListener("pointerup", end); arc.addEventListener("pointercancel", end);

// Entrance
requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("ready")));

// Numbers count up after the entrance reaches them
const fmt = (v, dec) => v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
document.querySelectorAll("[data-to]").forEach((el) => {
  if (still) return;
  const to = Number(el.dataset.to), dec = Number(el.dataset.dec || 0), suf = el.dataset.suf || "";
  el.textContent = fmt(0, dec) + suf;
  setTimeout(() => {
    const t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(to * e, dec) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, 800);
});
