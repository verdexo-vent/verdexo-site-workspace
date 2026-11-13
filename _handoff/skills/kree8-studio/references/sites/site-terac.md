# Terac (terac.com): design-language dissection

Pages captured: `https://terac.com/` (desktop 1440×900 and phone 390×844) and `https://terac.com/researchers` (desktop). Evidence is in `tools/out/terac-home`, `terac-home-m`, `terac-probe`, `terac-probe2`, `terac-load` (load frames L0000 to L3000), `terac-loadt` (load timing samples), `terac-scroll`, `terac-researchers` and `terac-probe6`.

**Is this kree8's work?** kree8.studio lists "terac" among its brands. Its testimonial, from Zac (co-founder of Terac), says the studio "understood what we were trying to build with Terac and shared some thoughtful design ideas… implemented feedback quickly". That points to hands-on design and build, probably the marketing site. Several things look like kree8's hand: the hero lanyard badge, the scramble/decode text, the stamped "ID-card" visual system, the scroll-morphing pill nav, and the founders' letter set as stacked paper. Two things are probably not theirs: the product app and docs (`.app-shell` cream theme, fumadocs `fd-*` tokens, sonner toasts) ship in the same CSS bundle. **Uncertain**: the testimonial does not say which pages kree8 touched. `/researchers` uses the same system, so whoever built home probably built it too.

---

## 1. Stack, motion, fonts
- **Next.js** (App Router, Turbopack chunks `/_next/static/immutable/...`), **Tailwind v4** (oklab/lab colour output, `@layer` rules, `--tw-*` vars), **shadcn/Radix** navigation menu (`group/navigation-menu`, `rounded-md h-9 px-4` triggers).
- Motion: **no GSAP, Lenis, Lottie, Three or Rive.** All motion is CSS @keyframes plus a small JS layer:
  - a motion lib or IntersectionObserver writes inline `style="opacity:0;transform:translateY(20px)"`, which is a Framer-Motion-style `whileInView`;
  - JS writes CSS custom props on `<header>` for the nav morph (`--nav-p`, `--nav-fill`).
- Fonts (self-hosted woff2 via `next/font`):
  - **GeistSans** variable 100–900 (all UI and headings);
  - **GeistMono** variable (eyebrows, chips, IDs, numbers, tab labels);
  - **Caveat** 500/600/700, used once for the founders' signature.
  - Fallbacks with metric overrides (`GeistSans Fallback`: Arial, size-adjust 107.19%).
- Display weight is the custom `--font-weight-display` = **450**: headings compute to `font-weight: 450`.

## 2. Colour (with roles)
Marketing tokens are declared on `:root` as `--color-marketing-*`. Exact values follow.

| Token / value | Role |
|---|---|
| `--color-marketing-blue` **#0A06F7** (rgb 10,6,247) | Signature electric blue. Hero panel, "How it works" panel, footer panel, scrolled nav pill, header bars of ID cards, the "EARNED" plate, active carousel dot, link text, quote rule |
| `--color-marketing-blue-dark` **#0006B7** | Shadow tint (`rgba(0,6,183,.1)` and similar), the SVG mask rect |
| `--color-marketing-blue-medium` **#3561FF** | Stroke colour of the line-art "trace" SVG on the blue panels (shown at 40% opacity) |
| `--color-marketing-blue-light` #4D6FFF | Inactive folder-tabs on `/researchers` |
| `--brand-blue` fallback **#0040FF** | Small status labels on opportunity cards ("Ongoing intake", "Recently added") |
| `--color-marketing-text` **#1A1A1A** | Body/headline ink on light |
| `--color-marketing-text-muted` **#606060** | Secondary copy, chip text |
| `--color-marketing-text-secondary` **#A19D92** | Warm grey for mono IDs (`TR-KG26-FIN1`), tiny meta |
| `--color-marketing-cream` **#F0F0EE** | Section background (testimonials, letter, FAQ), badge body |
| `--color-marketing-cream-light` **#FBFBF9** | Card surface on cream (letter sheet, testimonial card, chips, floating cards) |
| `--color-marketing-border` **#DEDEDA** | 1px hairlines everywhere on light |
| `#FFFFFF` | Page bg (body), opportunity cards, CTA pill on blue |
| `#000000` | "Trusted by" plus ratings band |
| White alphas on blue: `/.8` (sub copy), `/.7` (secondary link), `/.6` (footer column heads), `/.4` (mono eyebrows on black), `/.3` (outline-button border), `/.15` (dividers, chip border), `/.1` (chip fill), `/.02` (rating card fill), `/.1` and `/.2` (rating card border, hover) | Tonal layering on blue/black |
| Badge greens: bg #E4FBE7, border #9FF1D2, text `#008C57`; `rgb(0,182,122)` dot; "All systems normal" dot green | Status ("MATCHED", "Active matching") |
| Badge red: bg #FFE3DD, border #FDB3BF, text #A5001B; `#EF4343` "High demand" | Negative/hot tags |
| Badge lime: bg #E8FAD2, border #BFF19C | Positive tags (/researchers) |
| Accent extras: pink #ED008C, red #EB1700, green #1ED760, purple #6E10B1, navy #1A1A3E, card-blue #DFE6FD | Token set, rarely visible |
| Trustpilot green / Google star yellow | Third-party marks, kept native |

**Gradients (exact):**
- Badge shimmer sweep: `linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(255,255,255,.28) 50%, rgba(0,0,0,0) 100%)`. The band is 40% wide and skewed −22°.
- Secondary sheen: `linear-gradient(105deg, transparent 0%, rgba(53,97,255,0) 30%, rgba(53,97,255,.22) 50%, rgba(255,255,255,.38) 55%, rgba(53,97,255,.22) 60%, rgba(53,97,255,0) 80%, transparent 100%)`.
- Progress bar (utility in CSS): `linear-gradient(to right, var(--color-marketing-blue) 0 var(--progress), #ffffff47 var(--progress) 100%)`.
- Logo marquee edge mask: `mask-image: linear-gradient(90deg, transparent 0%, #000 15%, #000 85%, transparent 100%)`.

No noise textures were seen on home, although a `white-texture.jpg` is preloaded (hero/marketing background asset). Flat colour dominates.

## 3. Typography
A utility scale is defined as classes. Headline tracking runs about **−0.06em at ≥40px** and about −0.04em at 24–32px.

| Class | size / line-height / tracking / weight | Used for |
|---|---|---|
| `text-heading-72` | 72/72, −4.32px, 450 | (defined) |
| `text-heading-64` | 64/64, **−3.84px**, 450 | Hero H1 desktop (`max-w-[820px] text-balance`, centred, white) |
| `text-heading-56` | 56/56, −3.36px, 450 | "How it works" H2 on blue (left-aligned, max-w 600) |
| `text-heading-48` | 48/56, −2.88px, 450 | Section H2 ("Real experts…", "FAQs") |
| `text-heading-40` | 40/48, −2.4px, 450 | Hero H1 phone; /researchers sticky H3 at lg |
| `text-heading-32` | 32/40, −1.28px, 450 | H2 phone, sticky H3 md |
| `text-heading-24` | 24/32, −0.96px, 450 | Testimonial name |
| `text-heading-20` | 20/26, −0.4px, 450 (500 in steps) | Step titles, card titles |
| `text-heading-16` / `-14` | 16/24 −0.32 · 14/20 −0.28 | Small headings |
| `text-copy-20` / `-18` / `-16` / `-14` / `-13` | 20/36 · 18/28 · 16/24 · 14/20 · 13/18, weight 400 | Body sizes |
| `text-label-16` / `-14` / `-12` (+ `-12-mono`) | 16/20 · 14/20 · 12/16 | Stats strip, UI labels |
| `text-button-16` | 16/20, weight 500 | Primary CTA label |

**Mono micro-type (GeistMono)** is the second voice and the signature:
- Section eyebrow on black: 11px/16.5, **tracking 0.28em (3.08px)**, uppercase, white/40 (e.g. "TRUSTED BY TOP RESEARCH COMPANIES").
- Chip eyebrow: mono 14px, tracking −0.28px, sentence case ("Voices from the panel", "How it works").
- ID-card labels: 9–12px uppercase, tracking 0.22em ("VERIFIED EXPERT", "EXPERT", "EARNED").
- Meta labels: 10px uppercase, tracking 0.1em ("FIELD", "CADENCE").
- Serial numbers: 10px, tracking 0.12em, #A19D92 ("TR-…").
- Step numbers: mono "01–04" in white/50 at 18px weight 500.
- Folder-tab labels: mono 13px, tracking −0.26px.

Numbers: rating "4.5" is 42/42, 600, tracking −0.03em, `tabular-nums`. The stats strip uses semibold `tabular-nums`.

Phone: H1 is 40/48 (−2.4px), H2 32/40, body 16/24. The mono sizes are unchanged. The H1 copy drops its first sentence on phone (`hidden sm:inline` span).

## 4. Layout
- Container: `mx-auto max-w-2xl lg:max-w-7xl px-6 lg:px-8`, giving **1280px with 32px gutters** (content 1216px at 1440). Narrow variants: hero copy column `max-w-[914px]`, ratings `max-w-[760px]`, FAQ `max-w-[775px]`, letter `max-w-[820px]`.
- **Inset panels:** the blue hero, the blue "How it works" and the blue footer are full-bleed minus **16px** (`mx-4`) with **radius 20px** (`rounded-[1.25rem]`). The white page shows as a 16px frame around them. This is the defining layout gesture.
- Hero panel: `pt-22 pb-20` inside, with the section padded `80px 56px 128px`. Opportunity cards then **overlap the bottom of the blue panel** (`-mt-32 md:-mt-44`, which is −176px) on white.
- Grids:
  - opportunity cards: `grid-cols-1 sm:2 lg:3`, gap 14px;
  - rating cards: 2 cols, gap 20px;
  - footer: 5 auto columns, gap 40/24;
  - How-it-works: two columns, list left (584px) and illustration right.
- Section vertical rhythm:
  - cream sections `py-16 lg:py-24` (96px);
  - letter `pt-28 pb-14`;
  - FAQ `py-24 md:py-28` (112px);
  - black band `py-10 pb-16`;
  - heading-group to content gap 48–64px (`gap-16` in FAQ).
- Section backgrounds alternate: white, blue panel, white, black band, cream, blue panel, cream, cream, blue footer panel, white copyright line.
- Phone: the panels keep 16px inset and 20px radius. Opportunity grid goes to 1 col and steps stack. The illustration (floating cards) is hidden. The nav becomes logo plus a hamburger in a blue pill.

## 5. Sections in order (home)
1. **Announcement bar**: white, 44px tall, centred 14/20 weight-500 blue link with a chevron ("Announcing … inside ChatGPT…"). On phone it shortens to "Terac inside ChatGPT".
2. **Hero (blue inset panel)**:
   - Background: flat #0A06F7. Over it sits a full-size line-art SVG (blue #3561FF strokes, 40% opacity, `-top-32 -inset-x-20`): one huge sweeping organic curve, two vertical rules near the left, a big outer rectangle and horizontal rules every ~200px. The result reads as blueprint guide-lines, drawn in on load (see Motion).
   - **Lanyard ID badge** hangs from the top edge on two thin black cords (SVG paths, `-mt-[520px]`) through a pill clip (36×14, #DEDEDA). The card is 216px wide, radius 16px, cream body #F0F0EE, 1px #DEDEDA border, with the shadow `inset 1.5px -1.5px 3px rgba(96,96,96,.22), 4px 9px 20px rgba(0,6,183,.28)`. Contents, top to bottom:
     - blue header strip with mono "EXPERT" and "TIER 1" plus a pulsing dot;
     - 88px round photo with a 2px border and a 28px blue icon badge (3px cream ring) at bottom-right;
     - name with flag in mono, then role in mono uppercase;
     - a 3-up stat box (YRS / STUDIES / RATE);
     - tiny check chips (ID, LI, EM, IP);
     - a barcode strip;
     - footer with logo and a serial.
   - Centred H1 (64px white, weight 450), then sub 16/24 white/80 (max ~575px).
   - Primary pill CTA (white with blue text, h-48 px-32, arrow icon).
   - Secondary text link 14px white/70 with an arrow ("Hiring experts? …").
   - **Stats strip**: a pill-shaped `ul` with a 1px white/15 outline. It has 3 cells split by `border-r white/15`; each cell is a label at white/80 plus a bold value (`px-4 py-2.5`, 14px).
3. **Opportunity cards (overlapping the hero)**: 3×2 white cards with 8px radius, 1px #DEDEDA border, 16px padding and the shadow `0 4px 20px rgba(0,6,183,.10), 0 2px 6px rgba(0,6,183,.06)`. Each card has:
   - a top row: small logo, brand, "NN spots left" at 12px muted/60;
   - an eyebrow at 11.5px weight 500 muted/80;
   - a title at 16–20px semibold;
   - two bullet lines, 14px weight 300, ellipsised;
   - a footer: "Earn **$150** / hr" (muted with a bold number) plus a coloured status with an icon (blue, green, red) at 11px weight 500.

   Below the grid is a centred outline pill "See all open opportunities →" (white, 1px black/10, shadow `0 2px 8px rgba(0,6,183,.08)`, px-24 py-12).
4. **Black band** with two parts:
   - mono eyebrow, then a **logo marquee**: monochrome logos inverted to white (`filter: brightness(0) invert(1)`), 24px tall, gap 56px, edge mask 15%.
   - second mono eyebrow, then **2 rating cards**: 370px wide, radius 8px, 1px white/10, fill white/2, padding 28px. Each card has the brand mark, a ↗ corner arrow, a big number with "/ 5", a row of stars, and "Based on **54** verified reviews" at 13px white/45.
5. **Testimonials (cream #F0F0EE)**:
   - Heading group: mono chip ("Voices from the panel", pill with cream-light fill and border), H2 48px, sub 16px #606060.
   - **ID-card testimonial**, a carousel of 6. Outer wrapper `rounded-[22px] p-1 bg-cream` with `preserve-3d`, holding an article `rounded-[20px]` with 1px border, cream-light and overflow hidden. The article contains:
     - a blue header bar with "VERIFIED EXPERT ✓" in mono at 0.22em;
     - a left column with check chips over a photo, and an overlapping blue plate ("EARNED" / "$8,500+") at radius 14px offset −8px left and −4px bottom;
     - a right column with the name (24px), mono role, a blockquote with a 2px blue left rule and a blue quotation mark (padding-left 24px), and a 2-up FIELD/CADENCE box (radius 12, white/60, divider);
     - a barcode row and a footer row with the logo plus serial, separated by hairlines.

     Below it are round arrow buttons (40px, cream-light, 1px border) and dots (active one is a 32×8 blue pill, inactive 8px grey).
6. **How it works (blue inset panel)**:
   - Same trace-SVG background.
   - Glass chip (`bg-white/10 border-white/15 backdrop-blur-sm`, mono 14px).
   - H2 56px, sub 18px white/80.
   - Ordered list with a `border-t` and per-row `border-b white/15`, `py-5 gap-6`. Each row is mono "01" (white/50) plus a title (20/26 weight 500 white) and a description (16px white/70).
   - "Apply now →" text link.
   - Right column: an animated mini ID card plus 3 floating cream cards ("MATCHED" green badge, "SUBMISSION", "PAYOUT $420.00"; 160–170px wide, radius 10px, 1px border, `px-3 py-2.5`) that bob up and down.
7. **Founders' letter (cream)**:
   - A cream-light sheet (radius 20px, 1px border, padding `88px 96px 72px`, max-w 820px).
   - **Two "binder clip" tabs** at the top edge.
   - Inline video (radius 8px).
   - Body 16/24 with bold lead-ins.
   - **Caveat** signature (52px weight 600).
   - Mono "FOUNDERS" caption.
   - Behind it, **two stacked paper sheets** offset 14px and 28px down and inset 16px and 32px each side, at opacity .82 and .64. This creates a "stack of pages" effect.
8. **FAQs (cream)**:
   - Centred H2 48px, sub 16px with a blue mailto link.
   - Accordion of 8 items, `divide-y` #DEDEDA. Each trigger is `py-6 gap-8` with question text 20px #1A1A1A and a Lucide plus/minus icon (24px, stroke 2).
   - The open answer is 16/24 #606060. It opens via a `grid-template-rows 0fr→1fr` transition.
9. **Footer (blue inset panel)**:
   - 5 columns: head 14px weight 500 white/60, links 14px white with `hover:text-white/80`, gap 16px.
   - Social icon row (white line icons ~20px) on the left; Trustpilot/Google rating chips on the right.
   - Hairline, then a status row: green dot with "All systems normal" on the left, "Privacy Policy" and "SOC 2 Type II" with a shield on the right.
   - Under the panel on white: centred copyright 14px.

**/researchers** follows the same grammar:
- Blue hero with an audio-wave icon, H1 64px, and two pills (white "Book a call", plus outline "Get paid →").
- **Folder tabs**: mono labels on 195×39 trapezoid tabs; inactive ones are blue-light, the active one is cream, sitting on a cream product-mock window.
- A **sticky scrollytelling** section on a cream-light rounded panel (sticky `h-screen`, radius 20px). It has a vertical rail with mono numbers 1/2/3 that turn from #DEDEDA to blue as you progress. Each step shows an icon plus an H3 40px/500, bullets 20px weight 500 with grey dots, and a blue "→ Talk to our team" link. On the right is a blue phone mock with floating video tiles and coloured tag pills (location, green, red, lime).
- Then: a portrait strip, testimonials, a changelog/blog grid and a FAQ.

## 6. Components (exact CSS)
- **Primary CTA on blue**: `height:48px; padding:0 32px; border-radius:9999px; background:#fff; color:#0A06F7; font:500 16px/20px Geist; gap:8px;` with an arrow icon (`group` arrow nudges on hover via `translate` transition 0.2s). Hover is `bg-white/90`. Transition: colors 150ms `cubic-bezier(.4,0,.2,1)`.
- **Nav buttons**:
  - "Sign in": white pill, blue text, `padding:10px 20px; font 500 14/20; border:1px solid #fff`, with an arrow.
  - "Book a demo": transparent, `border:1px solid rgba(255,255,255,.3)`, white text, `hover:bg-white/10`.
- **Outline pill on white**: `padding:12px 24px; border:1px solid rgba(0,0,0,.1); background:#fff; box-shadow:0 2px 8px rgba(0,6,183,.08); font 500 14/20 #1A1A1A`.
- **Nav menu triggers** (Radix): `h-9 px-4 py-2 rounded-md text-sm font-medium` white, with a chevron that rotates (`rotate` 200ms `cubic-bezier(.23,1,.32,1)`).
- **Eyebrow chip (light)**: `padding:4px 12px; border-radius:9999px; border:1px solid #DEDEDA; background:#FBFBF9;` mono 14px #606060, tracking −0.28px.
- **Eyebrow chip (on blue)**: `background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.15); backdrop-filter:blur(8px);` mono 14px white/90.
- **Opportunity card**: `padding:16px; border:1px solid #DEDEDA; border-radius:8px; background:#fff; box-shadow:0 4px 20px rgba(0,6,183,.1),0 2px 6px rgba(0,6,183,.06); transition:colors .2s cubic-bezier(.23,1,.32,1);` with a border change on hover (`hover:border-for…`). Entry animation `fadeUp .4s both`.
- **Dark rating card**: `padding:28px; border-radius:8px; border:1px solid rgba(255,255,255,.1); background:rgba(255,255,255,.02);` hover sets the border to .2 and the background to .04, over 200ms.
- **Status tags**: `rounded-full border px-2 py-1.5 text-sm font-medium` in badge colour triples (bg / border / text). Example red: `#FFE3DD / #FDB3BF / #A5001B`.
- **Carousel arrows**: 40px round, `#FBFBF9` with 1px #DEDEDA, `hover:bg #F8F4EC`, `focus-visible:ring-marketing-blue/40`. The track uses `transition: transform .3s cubic-bezier(.23,1,.32,1)`.
- **Accordion**: button `display:flex; justify-content:space-between; gap:32px; padding:24px 0;`. Content wrapper `display:grid; grid-template-rows:0fr→1fr; transition:grid-template-rows .2s cubic-bezier(.23,1,.32,1)`. Lucide plus/minus at 24px.
- **Stats strip**: `ul{display:flex;border:1px solid rgba(255,255,255,.15);border-radius:9999px}` with `li{padding:10px 16px;border-right:1px solid rgba(255,255,255,.15)}`; value `padding-left:24px;font-weight:600;font-variant-numeric:tabular-nums`.
- **Icons**: Lucide (stroke 2, round caps) at 14–24px. Arrows (→) follow most link CTAs.
- **Media framing**: the video sits at radius 8px. Photos sit inside ID cards at radius ~10–12px or in a round avatar with a border ring. Logos are monochrome-inverted.
- **Dividers**: 1px #DEDEDA on light and 1px white/15 on blue. Barcodes are built from hundreds of 1px `#606060/70` bars.
- **Footer status dot**: 12px container with a `ping` keyframe halo (Tailwind `animate-ping`, which exists in the sheet) plus a solid green dot.

## 7. Motion (verified with timed samples and frames)
- **Hero load sequence** (`terac-loadt`, page navigation at t≈0; times are performance.now):
  - **≈0–1.5s**: the blue panel shows with no content (frames L0000/L0250). The nav logo appears first.
  - **1.5–2.05s**: the hero copy block fades and rises: opacity 0→1 with translateY 20px→0 over ~500ms, ease-out.
  - **1.85–2.7s**: the badge wrapper drops in: translateY −40px→0 and opacity 0→1 over ~850ms, strongly decelerating (−33→−15→−7→−3→−1). This is consistent with `cubic-bezier(.16,1,.3,1)`.
  - **1.6–3.6s**: the background line-art **draws itself** (`tracePath`: `stroke-dasharray/stroke-dashoffset: var(--path-length) → 0`, 2s ease-out, forwards). Delays are 0 / 0.3s (vertical rules) / 0.6s (frame rect) / 0.9s (horizontal rules).
  - Badge internals use their own keyframes:
    - `hero-badge-photo-in`: .7s `cubic-bezier(.16,1,.3,1)`, scale 1.06→1, blur 6px→0, saturate .4→1, opacity 0→1;
    - `hero-badge-icon-in`: .55s `cubic-bezier(.34,1.56,.64,1)` (overshoot), scale .4/rot −25° → 1.1/8° → 1/0;
    - `hero-badge-flag-in`: .5s, translateY −6px scale .7 → 0/1.
- **Badge idle**:
  - `hero-badge-sway`: rotate −1.4°↔1.4°, 5.4s `cubic-bezier(.45,0,.55,1)` infinite. The pivot is the top of the cords, so the badge swings like it is hanging.
  - `hero-badge-shimmer`: a skewed white band crosses the card, translateX −130%→260%, skewX −22°, 6.5s ease-in-out infinite, 1.2s delay.
  - `hero-badge-tier-pulse`: opacity .92↔1, 2.8s.
  - `hero-badge-stat-flicker`: serial opacity drops to .4 between 93–97% of a 4s `steps(1)` loop. It reads as a "CRT glitch".
- **Badge identity cycle**: every ≈5.3s the badge switches expert (Dr. S. Mitchell, then J. Miller, then D. Park…).
  - `.hero-badge-clear` goes to `filter: blur(2px) saturate(.7) brightness(1.05)` and back over `.35s ease-out`.
  - Name and role text **scramble-decode**: random A–Z and symbols (`#@$%&*`) resolve left-to-right over ~700–1000ms ("J. M#YXFT" → "J. Miller").
- **Nav morph** (scroll-driven, JS):
  - `<header class="sticky">` holds an inner wrapper styled with calc() over `--nav-p` (0→1) and `--nav-fill` (0/1):
    - max-width: `calc(var(--nav-w-from) + (var(--nav-w-to) - var(--nav-w-from)) * var(--nav-p))`, going 80rem→60rem at lg (42rem on smaller screens);
    - padding-inline 2rem→1rem;
    - height 5.5rem→3.5rem;
    - `transform: translateY(calc(1rem * var(--nav-p)))`;
    - `border-radius: calc(1.75rem * max(var(--nav-p), var(--nav-open)))`;
    - `background-color: color-mix(in srgb, var(--color-marketing-blue) calc(max(var(--nav-fill), var(--nav-open)) * 100%), transparent)`.
  - `--nav-p` eases over time once scrolled (sampled 0 at y=0, .14 at y=20, .37 at y=40, .69 after a further 140ms, 1.0 later). `--nav-fill` snaps to 1 after the hero. The result is a transparent full-width bar that **contracts into a floating blue 56px pill** (960px wide, 16px from the top, radius 28px).
- **Scroll reveals**:
  - how-it-works rows start `opacity:0; transform:translateY(20px)` inline and animate to 0 (stagger per row was visible: row 1 started first);
  - opportunity cards `fadeUp .4s ease both`;
  - floating cards in How-it-works bob: `howItWorksFloat1/2/3` (translateY 0→−10/−12/−8px, 3s / 3.5s / 2.8s ease-in-out infinite, delays 0 / .5s / 1s).
- **Marquee**: the logo track is a `flex w-max gap-56px` translated continuously (sampled translateX −1448px). It is linear and seamless, using a duplicated track.
- **Testimonial card**: `transform-style: preserve-3d`; the inner article sits at `translateZ(28px)`. This suggests a pointer-tilt (3D hover) on the card. Slide changes translate the track over 300ms `cubic-bezier(.23,1,.32,1)`.
- **Micro**:
  - colour transitions 150ms `cubic-bezier(.4,0,.2,1)`;
  - transforms 200ms `cubic-bezier(.23,1,.32,1)` (the house "ease-out-quint");
  - chevrons rotate over 200ms.
- **Reduced motion**: only sonner respects it. Marketing keyframes have no `prefers-reduced-motion` override in the sheets read.
- `/researchers` sticky story: the rail numbers recolour #DEDEDA → #0A06F7 as each step passes (verified at +0, +600 and +1800px). Content swaps per step inside a sticky `h-screen` panel.

## 8. Small details
- The **"ID card" fiction runs through the site**: barcodes, serial numbers like `TR-XXXX-XXXX` in warm grey mono, "TIER 1", "VERIFIED", check-chips (ID/LI/EM/IP, ACCT/FP&A), cords and a clip, an "EARNED" plate. Mono uppercase at wide tracking gives it a document/credential feel.
- Physical metaphors: hanging lanyard, paper stack with binder clips, folder tabs (/researchers), a handwritten signature.
- Blue is used **as surface, not accent**: whole panels are blue, and on light sections blue appears only as small hits (quote rule, active dot, link, one plate).
- Shadows are tinted blue (`rgba(0,6,183,…)`), never neutral black.
- Cream/stone warm neutrals (#F0F0EE / #FBFBF9 / #DEDEDA / #A19D92) offset the cold electric blue.
- Copy tone: direct, plural "we", earnest founder voice. Headline patterns:
  - "Get paid for your Expertise" (capitalised noun for emphasis);
  - triads ("Real experts. Real payouts. Real work.");
  - "Four steps to start contributing";
  - friendly FAQ sub ("We love that you are curious").
- Focus: `focus-visible:ring-2 ring-marketing-blue/40`. No custom cursor. No custom `::selection` in the marketing CSS.
- Trust devices: Trustpilot/Google scores, SOC 2 badge, a live status dot.

## 9. CSS recipes (signature pieces)
```css
/* Inset rounded colour panel */
.panel{margin:0 16px;border-radius:20px;background:#0A06F7;overflow:hidden;position:relative;color:#fff}

/* Self-drawing blueprint lines */
.trace{stroke:#3561FF;fill:none;stroke-dasharray:var(--len);stroke-dashoffset:var(--len);animation:trace 2s ease-out forwards}
.trace.d1{animation-delay:.3s}.trace.d2{animation-delay:.6s}.trace.d3{animation-delay:.9s}
@keyframes trace{to{stroke-dashoffset:0}}
.panel-lines{position:absolute;inset:-128px -80px 0;opacity:.4;pointer-events:none}

/* Display heading */
.h-display{font-family:Geist,sans-serif;font-weight:450;font-size:64px;line-height:1;letter-spacing:-.06em;text-wrap:balance}

/* Mono credential label */
.k-label{font-family:"Geist Mono",monospace;font-size:10px;letter-spacing:.22em;text-transform:uppercase}

/* Hanging badge */
.badge-pivot{transform-origin:50% 0;animation:sway 5.4s cubic-bezier(.45,0,.55,1) infinite}
@keyframes sway{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.4deg)}}
.badge{width:216px;border-radius:16px;background:#F0F0EE;border:1px solid #DEDEDA;overflow:hidden;
  box-shadow:inset 1.5px -1.5px 3px rgba(96,96,96,.22),4px 9px 20px rgba(0,6,183,.28)}
.badge .shine{position:absolute;inset-block:0;width:40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);
  animation:shine 6.5s ease-in-out 1.2s infinite}
@keyframes shine{from{transform:translateX(-130%) skewX(-22deg)}to{transform:translateX(260%) skewX(-22deg)}}
.badge-drop{animation:drop .85s cubic-bezier(.16,1,.3,1) both}
@keyframes drop{from{opacity:0;transform:translateY(-40px)}to{opacity:1;transform:none}}

/* Scroll-morphing pill nav (JS sets --p 0→1 eased, --fill 0/1) */
.nav-inner{margin:auto;max-width:calc(80rem + (60rem - 80rem)*var(--p));padding-inline:calc(2rem + (1rem - 2rem)*var(--p));
  transform:translateY(calc(1rem*var(--p)));border-radius:calc(1.75rem*var(--p));
  background:color-mix(in srgb,#0A06F7 calc(var(--fill)*100%),transparent)}
.nav-row{height:calc(5.5rem + (3.5rem - 5.5rem)*var(--p));display:flex;align-items:center;justify-content:space-between}

/* Blue-tinted card */
.k-card{background:#fff;border:1px solid #DEDEDA;border-radius:8px;padding:16px;
  box-shadow:0 4px 20px rgba(0,6,183,.1),0 2px 6px rgba(0,6,183,.06);animation:fadeUp .4s both}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}

/* Paper stack behind a letter */
.sheet{position:relative;z-index:1;background:#FBFBF9;border:1px solid #DEDEDA;border-radius:20px}
.sheet-under{position:absolute;border:1px solid #DEDEDA;border-radius:20px;background:#FBFBF9}
.sheet-under.a{left:16px;right:16px;top:14px;bottom:-14px;opacity:.82}
.sheet-under.b{left:32px;right:32px;top:28px;bottom:-28px;opacity:.64}

/* Glass chip on colour */
.chip-glass{padding:4px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(8px);font:14px/20px "Geist Mono";letter-spacing:-.02em}

/* Gentle float */
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
```
The text-scramble is JS: every ~40ms, replace not-yet-resolved characters with random `A–Z#@$%&*` and resolve them left-to-right over ~800ms. Pair it with a `.35s` blur(2px)/saturate(.7) to clear the swap.
