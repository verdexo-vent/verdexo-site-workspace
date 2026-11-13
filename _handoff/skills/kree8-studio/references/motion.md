# Motion

kree8 motion is **quiet by default, physical on contact**. Most UI transitions are Tailwind defaults (150–200ms,
`cubic-bezier(.4,0,.2,1)`); 1–3 signature moves per page carry the personality. Engines seen: Framer Motion
(`motion/react`) for in-view fades, springs and presence; lottie-web for icon animations; Three.js `ShaderMaterial`
for the liquid gradient; CSS keyframes for marquees and loops. No smooth-scroll library, no scroll-jacking.
`assets/kree8-motion.js` implements the studio pieces without dependencies.

## 1. Timing table (studio, measured)
| Move | Trigger | Spec |
|---|---|---|
| Sidebar/logo entrance | load | `opacity 0→1`, `filter blur(→0)` ≈150–300ms; layout already in place (no slide) |
| Default hover | hover | `opacity .7` on links/pills (200ms); `active:scale-95` |
| Icon hop | hover | `translateY(-6px) rotate(-8.8deg)` 200ms ease-in-out (letter tiles rotate +8.8deg) |
| Polaroid straighten | hover | `rotate(3deg) → 0`, origin top-left, 200ms |
| Team photo | hover | `scale(1.05) → 1`, `blur(1px)`, 200ms |
| Round arrow | hover | navy fill + `translateY(-2px)` 180ms |
| Annotation fade | in view (once, 50%) | `opacity 0→1` |
| Ring draw | in view (once, 50%) | SVG `pathLength 0→1`, **2s, `cubic-bezier(.25,.1,.25,1)`, delay .5s** |
| Carousel | click/drag | `translateX`, **500ms `cubic-bezier(.76,0,.24,1)`** |
| Type toolbar | focus | from `translate3d(0, calc(-100% - 24px), 0)` + `opacity 0`, **320ms `cubic-bezier(.22,1,.36,1)`** |
| Accordion/tab body | change | `height 0→auto` + `opacity`, ~400ms `(.4,0,.2,1)` |
| Price card tilt | pointer | spring **stiffness 150, damping 20, mass .5**, `useTransform([-.5,.5],[±12deg])`, `perspective 1000px`, `transform-style preserve-3d`; glare = `radial-gradient(circle at pointer, rgba(255,255,255,.18), transparent 60%)` |
| Testimonial fan | arrow/drag/keys | re-deal ≈450ms; see §3 |
| Team marquee | loop | `translateX(0 → -50%)` **50s linear infinite**, doubled track, `gap 24px` |
| Liquid gradient | loop + pointer | shader time ×1.2, pointer pushes colours, reveal grows from entry point |
| Lottie icons | hover / click | hero app tile plays once on hover (`loop:false`); play↔pause, mute↔unmute morphs |
| Playground tiles | enter viewport while panning | from `opacity 0, scale(.75) rotate(±1–2°)` |
| Contact scene | load | background slides up into place, **1.5s `cubic-bezier(.16,1,.3,1)`** |
| Progress bar | step | width 250ms |

## 2. Client-site moves (measured; details in `sites/`)
- **Hero load stagger** (tl;dv): `opacity 0, translateY(20px)` → rest, **0.4s `cubic-bezier(.25,.46,.45,.94)`**, delays 0 / .1 / .2 / .4s.
- **Scroll reveal with blur** (tl;dv cards): from `opacity 0; filter blur(8px); scale(.95) translateY(36px)`, 350–400ms ease-out, 150ms stagger.
- **Word blur-in** (Apptics hero): each word from `blur(10px), opacity 0`, staggered; a typewriter swaps one word inside coloured braces.
- **Preloader wipe** (Apptics): white overlay slides up over 1s `cubic-bezier(.65,.01,.05,.99)` with a 4px brand progress bar.
- **Typewriter in a prompt box** with gradient text and a blinking caret (tl;dv), glow-pulse on the box twice after load.
- **Swinging lanyard badge** (Terac): gentle pendulum loop; every ~5.3s the name text scrambles to a new value with a light sheen pass. Blueprint lines draw in on load.
- **Header morph** (Terac): full-width bar shrinks into a floating pill on scroll; (tl;dv) transparent → white, 200ms.
- **Marquees**: 30s linear (tl;dv, 3 copies, −33.333%), ≈80px/s tickers (Apptics).
- **Float loops** for scattered cards: translate 6–18px, rotate ±0.6–1.2°, 6–10s ease-in-out infinite.
- **Card hover flip** to a summary backside (fade 200ms).
- **Pipe/funnel morph** (Apptics): placeholder cards travel through a glowing line and come out filled.
- **Word rise** (Cluely serif hero): each word from below, 0.55s, 0.1s stagger; sections fade up 20px in view; product demos loop.
- **Heading shine** (Anything): light-grey headings (`#ACADAE`) with a green→blue highlight band sweeping across every ~5s (`background-clip:text` gradient, `background-position` animated).
- **Delayed glass nav** (Anything): pill nav slides in after 0.8s; prompt placeholder types itself.
- **Pinned feature stepper** (Anything): a sticky stage ~5,700px of scroll with a dot pager; frames swap as you scroll.
- **Photo-filled wordmark** (Anything footer): giant wordmark whose first letters are filled with photos swapping every ~1.5s.

## 3. Recipes

### Fan stack deal (vanilla; also in kree8-motion.js)
For card offset `n` from the active one (wrap around): `k = |n|`
```
transform: translateX(n·48%) translateY(min(k,3)·22px) scale(max(.5, 1 − k·.145)) rotate(n·8deg)
z-index: 100 − k·20;  opacity: k > 2 ? 0 : 1
filter: k=1 grayscale(.35) brightness(.88) · k=2 grayscale(.7) brightness(.76) · k≥3 grayscale(.8) brightness(.66)
transform-origin: 50% 80%;  only the active card shows its label
```

### Ring draw (Framer Motion)
```tsx
<motion.svg viewBox="0 0 121 66" className="absolute -top-3 -left-2 w-[calc(100%+24px)] overflow-visible">
  <motion.path d={RING} fill="none" stroke="#6FCB00" strokeWidth={3} strokeLinecap="round"
    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: .5 }}
    transition={{ duration: 2, ease: [.25, .1, .25, 1], delay: .5 }} />
</motion.svg>
```

### Spring tilt card (Framer Motion)
```tsx
const x = useMotionValue(0), y = useMotionValue(0);
const sx = useSpring(x, { stiffness: 150, damping: 20, mass: .5 }), sy = useSpring(y, { stiffness: 150, damping: 20, mass: .5 });
const rotateX = useTransform(sy, [-.5, .5], [12, -12]), rotateY = useTransform(sx, [-.5, .5], [-12, 12]);
const glare = useTransform([sx, sy], ([a, b]) => `radial-gradient(circle at ${(a + .5) * 100}% ${(b + .5) * 100}%, rgba(255,255,255,.18) 0%, transparent 60%)`);
<div style={{ perspective: 1000 }}>
  <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
    onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width - .5); y.set((e.clientY - r.top) / r.height - .5); }}
    onPointerLeave={() => { x.set(0); y.set(0); }}>
    <motion.div className="absolute inset-0 rounded-[20px]" style={{ background: glare }} />
  </motion.div>
</div>
```

### Load stagger (CSS)
```css
@keyframes k8-up { from { opacity: 0; transform: translateY(20px); } }
.hero > * { animation: k8-up .4s cubic-bezier(.25,.46,.45,.94) both; }
.hero > :nth-child(2) { animation-delay: .1s } .hero > :nth-child(3) { animation-delay: .2s } .hero > :nth-child(4) { animation-delay: .4s }
```

### Blur-scale reveal (CSS + IntersectionObserver adds .in)
```css
.reveal { opacity: 0; filter: blur(8px); transform: scale(.95) translateY(36px); transition: all .4s cubic-bezier(0,0,.2,1); transition-delay: calc(var(--i, 0) * 150ms); }
.reveal.in { opacity: 1; filter: none; transform: none; }
```

### Marquee
```css
.marquee { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.marquee .track { display: flex; gap: 24px; width: max-content; animation: k8-marquee 50s linear infinite; }
@keyframes k8-marquee { to { transform: translateX(-50%); } } /* duplicate the items once */
```

### Text scramble (Terac-style)
Every 5–6s pick the next string; for ~600ms replace unresolved characters with random glyphs from `A–Z0–9#%&`,
resolving left to right at ~30ms per character; run a diagonal white sheen across the badge (`linear-gradient(105deg,
transparent 40%, rgba(255,255,255,.5) 50%, transparent 60%)` sliding `-100% → 100%` over 700ms).

### Swinging badge
```css
.badge { transform-origin: 50% -120px; animation: swing 6s ease-in-out infinite; }
@keyframes swing { 0%,100% { rotate: -2.5deg } 50% { rotate: 2.5deg } }
```

### Liquid gradient
Use `canvas[data-k8-liquid]` from `kree8-motion.js` (WebGL, 6 colours + background, pointer push, optional
reveal-from-entry with `data-reveal`). kree8's tuning: speed 1.2, intensity 1.9, blob size .55; a lively variant
uses speed 3.9, intensity 3. Palettes seen: lime/sky (`#9EFA1E,#0095FF,#D9ECFA` + pale yellow) behind pricing;
navy/grey inside the logo wordmark (mask the canvas with the logo SVG: `mask-image: url(logo.svg)`).

## 4. Restraint rules
- One looping thing per viewport (marquee or gradient or swing), never three.
- Durations: hovers 150–200ms, reveals 350–600ms, signature draws 1.5–2s, scenes 1–1.5s.
- Springs are critically damped-ish (damping 20 on stiffness 150): no visible wobble.
- Always provide `prefers-reduced-motion`: stop loops, show final states, keep hovers as instant colour changes.
