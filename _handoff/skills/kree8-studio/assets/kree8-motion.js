// kree8-motion.js: the kree8.studio interactions in plain JS (original code, no dependencies).
// Import once; each piece wires itself to its data attribute. Everything respects prefers-reduced-motion.
//   [data-k8-reveal]        fade/unblur in once when 50% visible (adds .in)
//   .k8-ring                hand-drawn ring draws when in view (adds .in; CSS does the stroke)
//   [data-k8-tilt]          price card: spring tilt toward the pointer (±12°) + glare (.glare child)
//   [data-k8-fan]           testimonial fan stack: arrows, drag, keyboard
//   [data-k8-slider]        full-width slides, 500ms cubic-bezier(.76,0,.24,1), arrows + drag
//   [data-k8-canvas]        infinite pannable dot-grid canvas; children with [data-tile] pop in
//   canvas[data-k8-liquid]  animated liquid gradient (WebGL), colours in data-colors="#hex,#hex,…"

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------- Reveal + ring draw ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.5 });
$$("[data-k8-reveal], .k8-ring").forEach((el) => (reduce ? el.classList.add("in") : io.observe(el)));
const css = document.createElement("style");
css.textContent = "[data-k8-reveal]{opacity:0;filter:blur(6px);transition:opacity .6s cubic-bezier(.4,0,.2,1),filter .6s cubic-bezier(.4,0,.2,1)}[data-k8-reveal].in{opacity:1;filter:none}";
document.head.append(css);

// Ring path helper: put <span class="k8-ring">word<svg viewBox="0 0 121 66"><path pathLength="1" d="…"/></svg></span>.
export const RING_PATH = "M112.6 5.9C83.6-9.3 3.5 5.9.1 39.8c-3.5 33.9 105.1 37 120.4-3.2 2.8-7.3-4.9-23.4-28.5-29.2"; // a loose, overshooting ellipse

// ---------- Spring helper (stiffness/damping/mass like Framer Motion) ----------
function spring(onUpdate, { stiffness = 150, damping = 20, mass = 0.5 } = {}) {
  let x = 0, v = 0, target = 0, raf = 0, last = 0;
  const step = (t) => {
    const dt = Math.min(0.032, (t - (last || t)) / 1000); last = t;
    const a = (-stiffness * (x - target) - damping * v) / mass;
    v += a * dt; x += v * dt; onUpdate(x);
    if (Math.abs(v) > 0.0005 || Math.abs(x - target) > 0.0005) raf = requestAnimationFrame(step); else { raf = 0; last = 0; }
  };
  return (to) => { target = to; if (!raf) raf = requestAnimationFrame(step); };
}

// ---------- Price card tilt + glare ----------
$$("[data-k8-tilt]").forEach((card) => {
  if (reduce) return;
  const max = Number(card.dataset.k8Tilt) || 12;
  card.parentElement.style.perspective = "1000px";
  let rx = 0, ry = 0;
  const apply = () => (card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`);
  const sx = spring((v) => { rx = v; apply(); }), sy = spring((v) => { ry = v; apply(); });
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    sx(-py * 2 * max); sy(px * 2 * max);
    card.style.setProperty("--gx", `${(px + 0.5) * 100}%`); card.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
  });
  card.addEventListener("pointerleave", () => { sx(0); sy(0); });
});

// ---------- Testimonial fan stack ----------
// Markup: <div class="k8-fan" data-k8-fan tabindex="0"><div class="card">…</div>×N</div> + buttons [data-fan="-1"|"1"] anywhere with aria-controls=<fan id>.
$$("[data-k8-fan]").forEach((fan) => {
  const cards = $$(".card", fan); let at = 0;
  const place = () => cards.forEach((c, i) => {
    let n = i - at; const len = cards.length;
    if (n > len / 2) n -= len; if (n < -len / 2) n += len;          // wrap around so the deck is circular
    const k = Math.abs(n), s = Math.max(0.5, 1 - k * 0.145), y = Math.min(k, 3) * 22;
    c.style.transform = n === 0 ? "none" : `translateX(${n * 48}%) translateY(${y}px) scale(${s}) rotate(${n * 8}deg)`;
    c.style.zIndex = String(100 - k * 20);
    c.style.opacity = k > 2 ? "0" : "1";
    c.style.filter = ["none", "grayscale(.35) brightness(.88)", "grayscale(.7) brightness(.76)"][k] ?? "grayscale(.8) brightness(.66)";
    c.querySelector(".label")?.style.setProperty("opacity", n === 0 ? "1" : "0");
  });
  const go = (d) => { at = (at + d + cards.length) % cards.length; place(); };
  place();
  $$(`[data-fan][aria-controls="${fan.id}"]`).forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.fan))));
  fan.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  let x0 = null;
  fan.addEventListener("pointerdown", (e) => { x0 = e.clientX; fan.style.cursor = "grabbing"; });
  addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; fan.style.cursor = ""; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
});

// ---------- Slider ----------
$$("[data-k8-slider]").forEach((wrap) => {
  const track = wrap.querySelector(".track"); const n = track.children.length; let at = 0;
  track.style.cssText += ";display:flex;transition:transform .5s cubic-bezier(.76,0,.24,1);will-change:transform";
  [...track.children].forEach((c) => (c.style.flex = "0 0 100%"));
  const go = (d) => { at = (at + d + n) % n; track.style.transform = `translateX(${-at * 100}%)`; };
  wrap.querySelectorAll("[data-slide]").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.slide))));
  let x0 = null;
  wrap.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  wrap.addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) go(e.clientX < x0 ? 1 : -1); x0 = null; });
});

// ---------- Infinite canvas (playground) ----------
$$("[data-k8-canvas]").forEach((stage) => {
  const world = stage.firstElementChild; let x = 0, y = 0, drag = null;
  stage.style.cssText += ";overflow:hidden;cursor:crosshair;touch-action:none";
  world.style.cssText += ";position:absolute;inset:0;will-change:transform";
  const set = () => (world.style.transform = `translate(${x}px, ${y}px)`);
  const tiles = $$("[data-tile]", world);
  const pop = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { root: stage, rootMargin: "120px" });
  tiles.forEach((t, i) => { t.style.setProperty("--r", `${[1, -2, 2, -1][i % 4]}deg`); pop.observe(t); });
  const s = document.createElement("style");
  s.textContent = "[data-tile]{opacity:0;transform:scale(.75) rotate(var(--r));transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1)}[data-tile].in{opacity:1;transform:rotate(calc(var(--r)*.5))}";
  document.head.append(s);
  stage.addEventListener("pointerdown", (e) => { drag = { px: e.clientX - x, py: e.clientY - y }; stage.style.cursor = "move"; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => { if (!drag) return; x = e.clientX - drag.px; y = e.clientY - drag.py; set(); });
  stage.addEventListener("pointerup", () => { drag = null; stage.style.cursor = "crosshair"; });
  stage.addEventListener("wheel", (e) => { e.preventDefault(); x -= e.deltaX; y -= e.deltaY; set(); }, { passive: false });
});

// ---------- Liquid gradient (WebGL) ----------
// A full-screen quad; colours drift as soft domain-warped blobs, the pointer pushes them, and the effect "reveals"
// outward from where the pointer entered. Tuned to the feel of kree8's pricing/logo backgrounds.
const FRAG = `precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uPtr; uniform float uPush; uniform float uReveal;
uniform vec3 uC[6]; uniform vec3 uBg; uniform float uSize; uniform float uIntensity;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec2 p=uv*vec2(uRes.x/uRes.y,1.);
  float t=uTime*.08;
  vec2 w=vec2(fbm(p*1.3+t),fbm(p*1.3-t+5.2));
  vec2 d=uv-uPtr; float push=uPush*exp(-dot(d,d)*18.);
  p+= (w-.5)*1.2 + d*push*.6;
  vec3 col=uBg; float tot=0.;
  for(int i=0;i<6;i++){
    float fi=float(i);
    vec2 c=vec2(.5+.42*sin(t*1.7+fi*1.9),.5+.42*cos(t*1.3+fi*2.7))*vec2(uRes.x/uRes.y,1.);
    float k=exp(-distance(p,c)*distance(p,c)/(uSize*uSize));
    col=mix(col,uC[i],k*.85); tot+=k;
  }
  col=mix(uBg,col,clamp(tot*uIntensity,0.,1.));
  float r=smoothstep(uReveal,uReveal-.12,length(uv-uPtr));
  col=mix(uBg,col,max(r,step(1.5,uReveal)));
  col=col/(1.+max(col-.92,0.)*2.);              /* soft knee: keeps highlights from clipping */
  gl_FragColor=vec4(col,1.);
}`;
const hex = (h) => { const v = parseInt(h.replace("#", ""), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
$$("canvas[data-k8-liquid]").forEach((cv) => {
  const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false }); if (!gl) return;
  const cols = (cv.dataset.colors || "#9EFA1E,#0095FF,#D9ECFA,#F7F25A,#82CCFF,#C9F8A0").split(",").map(hex);
  while (cols.length < 6) cols.push(cols[cols.length - 1]);
  const bg = hex(cv.dataset.bg || "#EFEFEF"), size = Number(cv.dataset.size || 0.55), intensity = Number(cv.dataset.intensity || 1.9), speed = Number(cv.dataset.speed || 1.2);
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(pr, n);
  gl.uniform3fv(U("uC"), cols.flat()); gl.uniform3fv(U("uBg"), bg); gl.uniform1f(U("uSize"), size); gl.uniform1f(U("uIntensity"), intensity);
  let ptr = [0.5, 0.5], push = 0, reveal = cv.hasAttribute("data-reveal") ? 0 : 2, revealTo = reveal;
  const host = cv.parentElement;
  host.addEventListener("pointerenter", (e) => { const r = cv.getBoundingClientRect(); ptr = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]; revealTo = 1.55; });
  host.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); ptr = [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height]; push = 1; });
  host.addEventListener("pointerleave", () => { if (cv.hasAttribute("data-reveal")) revealTo = 0; });
  const fit = () => { const dpr = Math.min(devicePixelRatio, 1.5); cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(U("uRes"), cv.width, cv.height); };
  fit(); new ResizeObserver(fit).observe(cv);
  let t0 = performance.now(), on = true, last = t0;
  new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(cv);
  const frame = (t) => {
    const dt = (t - last) / 1000; last = t;
    if (on) {
      push *= 0.92; reveal += (revealTo - reveal) * Math.min(1, dt * (revealTo > reveal ? 10 : 6) * 0.25);
      gl.uniform1f(U("uTime"), reduce ? 0 : ((t - t0) / 1000) * speed); gl.uniform2f(U("uPtr"), ptr[0], ptr[1]);
      gl.uniform1f(U("uPush"), push); gl.uniform1f(U("uReveal"), reveal); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
});
