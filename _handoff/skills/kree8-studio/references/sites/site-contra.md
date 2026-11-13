# Contra (contra.com): design-language dissection

Pages captured:
- `https://contra.com/`, which redirects logged-out visitors to `/?view=projects`, a discovery feed (desktop 1440×900 and phone 390×844);
- `https://contra.com/features/payments`, the "Payments" marketing page reached from the nav, built in Framer (desktop and phone).

Evidence is in `tools/out/contra-home`, `contra-home-m`, `contra-probe3`, `contra-probe4`, `contra-payments`, `contra-payments-m`, `contra-probe` and `contra-probe2`. Orb keyframes come from Contra's public stylesheet `builds.contra.com/.../shared_core.*.css`.

**Is this kree8's work? Mostly no, so treat it as weak evidence for the kree8 style.** The kree8 testimonial (Ben Huffman, founder of Contra) credits "Jay from Kree8" with "thoughtful wireframes and ideas on how **payment links** could work inside Contra", which helped them "ship the feature faster". That is **product UX consulting on the in-app payment-links flow**, not the brand or website. Contra's home is its own long-standing in-house product UI (styled-components, GT Standard, "Contra" visual system). The `/features/payments` page is a Framer marketing page whose "Payment links, subscriptions, and invoices" section describes the feature kree8 advised on. Its visual design matches the rest of Contra's Framer pages, so it is **probably in-house** too. Nothing in the CSS, markup or credits ties kree8 to it. Use this file as "what a client of kree8 ships", not as kree8's own hand. The flow logic behind payment links (send link → client pays by card/ACH/SEPA → creative pays out locally) is the only part plausibly shaped by kree8. It is not visible here as an in-app UI, because doing so would require logging in, which was not done.

---

## 1. Stack, motion, fonts
- **Home/app**:
  - custom SSR React app (Vike/`entry-client-routing` from `builds.contra.com`) with **styled-components** (hashed classes like `bdyPav jqeBPd`);
  - one global stylesheet (~494 KB).
  - No GSAP, Lenis, Lottie, Three or Rive.
  - 8 `<video>` elements (looping challenge-card backgrounds), 222 SVGs.
- **/features/payments**: **Framer** site (`framer-*` classes, `data-framer-name`). Motion is Framer appear effects plus scroll-speed parallax. No GSAP or Lenis.
- **Fonts**:
  - Home: **GT Standard M** (body/UI, 448 nodes) and **GT Standard L** (display and wide labels, 36 nodes), both variable 100–900, fallback Arial.
  - Framer page: **GT Standard 6 L** Light/Regular/Medium (display and body), **GT Standard L Light** (buttons), **Inter** 400/500/600 (uppercase micro-labels), **IBM Plex Mono** 400 (one mock number), and **Source Serif 4** italic loaded via Google Fonts (italic serif accents inside imagery, e.g. "For a *glow* that tells *your story*").

## 2. Colour (with roles)
**App/home (cool slate neutrals):**

| Value | Role |
|---|---|
| `#14171F` rgb(20,23,31) | Primary ink (H1, titles) |
| `#222834` rgb(34,40,52) | Dark buttons (Sign up, Get started), inputs' text |
| `#1C212B` | "Let's go" submit button bg |
| `#373F51` rgb(55,63,81) | Secondary ink (nav links, "View more", outline-button border/text) |
| `#4A5264` | Inactive segmented tab text |
| `#677084` rgb(103,112,132) | Muted copy (subtitles, eyebrows, suggestion chips) |
| `#81899A`, `#9BA2B0` | Placeholder (`How can I help you?` = #9BA2B0) and inactive pill tabs |
| `#F2F4F7` | Segmented-control track; prize label on dark |
| `#F5F6F9` | Active pill tab, CTA strip background, Framer final-CTA card |
| `#E5E7EB` | 1px chip/tab borders |
| `#D0D4DC` | Prompt box border |
| `#FFFFFF` | Page |
| `#3AB266` | Verified tick (green, 35 instances) |
| Category tints: `#CD74DD`, `#FF5A5E`, `#F0FB96`, `#DDD8FF`, `#D6E9EB` | Small avatar/badge fills |
| `::selection { background:#FEDF89 }` | Warm yellow selection |

**Framer payments page:**
- ink `#131313` / `#14171F` / `#222834`;
- warm display ink `#262320` (rgb 38,35,32) on H2s;
- muted `#677083`;
- surface `#F5F6F9`;
- glass `rgba(255,255,255,.2)` plus blur;
- pastel chips: pink `#FACBF1`, blue `#C5D8FF`, lime `#B4FF6A`, mint `#E8F6EB`/`#CFEFD7`;
- success text `#089E3F`.

**Gradients (exact):**
- **AI orb** (the "Let's go" button icon). The colour stops are animated through `@property` percentages:
  ```
  background:
    linear-gradient(90deg,#686a78,#686a78),
    radial-gradient(circle at var(--orb-aqua-x) var(--orb-aqua-y),#00f0ff 0%,transparent var(--orb-aqua-r)),
    radial-gradient(circle at var(--orb-yellow-x) var(--orb-yellow-y),#faff00 0%,transparent var(--orb-yellow-r)),
    radial-gradient(circle at var(--orb-green-x) var(--orb-green-y),#ff00d4 0%,transparent var(--orb-green-r)),
    radial-gradient(circle at var(--orb-red-x) var(--orb-red-y),#00ff85 0%,transparent var(--orb-red-r)),
    radial-gradient(circle at var(--orb-blue-x) var(--orb-blue-y),#5b6bff 0%,transparent var(--orb-blue-r)),
    radial-gradient(circle at var(--orb-purple-x) var(--orb-purple-y),#ff5400 0%,transparent var(--orb-purple-r)),
    radial-gradient(85% 40% at 50% 86%,#eedfdfa1,#eedfdf52,transparent 40%);
  ```
  The overlays are `radial-gradient(circle, transparent, rgba(0,0,0,.22))` with `mix-blend-mode:soft-light` and inset hairline shadows, and a highlight `radial-gradient(circle at 50% 80%, transparent 52%, rgba(255,255,255,.5) 75%, rgba(255,255,255,.8) 80%, transparent 100%)` at opacity .78, blur .3px, `mix-blend: screen`. There is also `filter: saturate(1.1) contrast(1.05)`.
- Challenge-card scrim: `linear-gradient(360deg, rgba(20,23,31,.8) 12%, rgba(255,255,255,0) 50%)` and `linear-gradient(rgba(20,23,31,0) 22%, rgba(20,23,31,.7) 62%, rgba(20,23,31,.95) 100%)`.
- Pastel sky: `linear-gradient(90deg, #CDF3FD 0%, #9DDEF9 42.88%, #979DF1 94.62%)`.
- Carousel edge fades: `linear-gradient(to right/left, #fff, rgba(255,255,255,0))`.
- Framer "0% Commission" text: `linear-gradient(90deg, #F3CA4D 0%, #FF979A 45.31%, #CBABFF 100%)` (clipped to text).

## 3. Typography
**Home (GT Standard):**

| Role | Desktop | Phone |
|---|---|---|
| H1 "Get more creative" | GT Standard L 58/60.9, weight 500, −0.58px (−0.01em), centred | ~34px (frame) |
| Section title ("Verified studios", "Projects we love") | GT Standard L 23/32, 500, **+0.46px** (positive tracking) | same family, smaller |
| Segmented tab | GT Standard L 19/28, 500, +0.38px | — |
| Body / sub | GT Standard M 16/24, 400–500, −0.16px | — |
| UI small | GT Standard M 14/20, 500, −0.14px | — |
| Meta | GT Standard M 12/16, 500, −0.12px | — |
| Eyebrow | 12/16, 500, uppercase, +0.6px to +1.2px, #677084 (e.g. "TRENDING TOPICS", footer heads) | — |
| Badge micro | 8/10, 600, +0.5px; 8/7 uppercase +1.2px | — |

The pattern: **negative 1% tracking on body and positive 2% tracking on mid-size titles**.

**Framer payments page (GT Standard 6 L, regular weight display):**

| Role | Desktop | Phone |
|---|---|---|
| H1 / H2 display | 80/73.6–75.2, **400**, −1.6px (−0.02em) | 48/44.16, −0.96px (H1); 36/33.84 (H2) |
| Big stats "1.5M+" | 80/73.6, 400 | ~48 |
| Section H (compare) | 48/55.2, −0.8px | 36 |
| Feature H6 | 32/36, −0.3px | 26/36 |
| Lead | 24/33.6, 400, #677083 | 18/25.2 |
| Bullet body | 19.2/26.88 | — |
| Body | 18/26, +0.18px; 16/24, +0.16px | 16/24 +0.48px |
| Button | GT Standard L Light 16/22.4, +0.64px (+0.04em) | — |
| Nav | GT Standard 6 L Medium 16/24, 500, +0.16px | — |
| Micro-label | Inter 12/16, 500, uppercase, +1.2px | — |

## 4. Layout
- **Home**:
  - full-width app canvas with `max-width:1584px` and 36px side padding (content 1368px at 1440);
  - fixed top nav 74px (`position:fixed; z-index:500`);
  - hero block `padding:48px 0 52px; gap:40px`, centred, `max-width:680px` text.
  - The prompt box is 680px wide.
  - Faint decorative cross-grid images (opacity .4) sit in the top-right and left of the hero (432px tall).
  - Feed sections stack with ~40–48px gaps.
  - Project grids: **4 columns × 340.5px with a 2px gap**, edge-to-edge thumbnails with no radius; horizontally scrollable (`overflow:auto hidden`).
  - Studio row: 3 wide cards.
  - Trending row: horizontal scroller of 320×168 cards, gap 24px, `cursor:grab`.
  - **Sticky filter bar** (segmented control plus pill tabs) re-pins under the nav as you scroll (visible in every frame).
- **Payments (Framer)**:
  - 1440 canvas, content inset **80px** (1280 wide);
  - alternating 2-column feature rows (image collage one side, text max-w 588px the other);
  - stats row of 3;
  - 3-column feature trio (320px columns, 120px inset);
  - comparison table 1160px with a **sticky header row**;
  - final CTA card 1280×500 with radius 40px on #F5F6F9;
  - footer 4 link columns plus the logo mark.
  - Section gaps are roughly 150–250px. Nav is 74px.
- **Phone**:
  - home keeps the prompt box full-width with 12px margins, and the chips scroll horizontally;
  - the nav becomes mark plus "Sign up" pill plus hamburger;
  - Framer stacks image-over-text and keeps the collage with corner brackets.

## 5. Sections in order
**Home (/?view=projects):**
1. Fixed nav:
   - left: wordmark (four-point star plus serif-ish "contra"), then text links Payments / Partnerships / Contra Labs (16px weight 600, mega-menu on hover);
   - right: outline pill "Post a job", dark pill "Sign up", text "Log in".
2. Hero:
   - H1, then sub 16px muted;
   - **AI prompt box**: textarea in a 20px-radius white card with a 1px #D0D4DC border, shadow `0 4px 32px rgba(34,40,52,.07)`, padding `20px 16px 16px 24px`, and a dark "Let's go" pill containing the animated orb;
   - a row of 3 outline suggestion chips (radius 100px).
   - A very soft lavender glow sits behind the box (shadow `rgba(228,232,247,.8) 0 0 24px` family).
3. "TRENDING TOPICS ↗" eyebrow plus "View community" link, then horizontally scrolling **challenge cards**. Each card is 320×168 with radius 16px, a black base and a looping video background under a dark scrim. Contents:
   - "# title" with a → arrow;
   - "Join to submit!";
   - a prize/time duo (value 14px, label 12px at .6 opacity);
   - an overlapping avatar stack.

   A round next-arrow button floats over the edge.
4. Sticky filter bar:
   - segmented control "Projects | People" (track #F2F4F7, radius 12, 2px padding; active item white with radius 8, 1px #E5E7EB and shadow `0 1px 2px rgba(16,24,40,.08)`);
   - pill tabs "Featured · Web developers · …" (active #F5F6F9 with radius 32, inactive text #9BA2B0).
5. "✓ Verified studios" with sub and "View more", then 3 large media cards with an author row (20px avatar, name 16px weight 500, verified tick).
6. "Projects we love": 4-up gapless thumbnails with author rows.
7. **CTA strip**: #F5F6F9 with radius 20, padding 20/24. Title 23px plus an avatar cluster, sub 16px muted, and a dark pill "Post a job for free" on the right.
8. Category feeds repeat (Web design using Framer, AI projects, Brand design, Video editor, Standout projects); each has a title, sub, "View more" and a 4-up grid.
9. Masonry/gapless grid of mixed projects, then a "Explore projects" pill.
10. Footer: large four-point star mark, then 4–5 columns with uppercase 12px eyebrow heads and 14px links, then legal row with social icons.

**/features/payments (Framer):**
1. Nav (same items; "Sign up" dark pill, radius 30px).
2. Hero, 2 columns:
   - left: H1 80px "Everything creatives need to get paid", lead 24px muted, dark pill "Get started" (60px tall, radius 30);
   - right: a **stacked deck of profile photos** (460/380/314/245px squares, radius 30 / 20.47px, offset upward like a fanned stack) framed by **4 black corner brackets**;
   - **frosted glass info cards** float over it ("Aishwarya · Design expert · $50–$75/hr"; "● Available · $100k+ earned · 70x hired · ⚡ Quick responder").
3. Stats: three 80px numerals with 24px muted captions.
4. "Sell digital products": collage left (portrait in an orange block, screenshot tile, glass "Recent Product Sales" card with pastel pills), text right, ghost "Learn more" pill.
5. "Contracts with built-in payments": text left; right shows a floating contract mock with a gradient "0% Commission" pill, amount, a "PAID" mint badge, VISA row and a "✓ Contract signed" chip.
6. "Payment links, subscriptions, and invoices" (the feature kree8 advised on):
   - collage left: portrait, a glass name card, a lime bar plus a gradient artwork tile with italic-serif type, and an "All invoices paid" card with pink and blue pills;
   - text right: H2, lead, bullets using "→" inline.
7. Feature trio: line icon 40px, H6 32px, body 18px. Items: Agent commerce / Merchant of Record / Optimized checkout.
8. "Compare platforms" table:
   - sticky header row (white) with Contra highlighted in a light column;
   - rows 16px, ✓ marks, hairline dividers.
9. Final CTA card (#F5F6F9, radius 40px, 1280×500) with a centred H2 80px, sub and a dark pill. A pastel blurred blob is faintly visible at the bottom.
10. Footer (same as the app).

## 6. Components (exact CSS)
- **Dark pill (app)**: `height:48px; padding:0 24px; border-radius:24px; background:#222834; border:1px solid #222834; color:#fff; font:600 16px/24px "GT Standard M"; letter-spacing:-.16px; transition: background-color,border-color,color,opacity .17s ease-out;`
- **Outline pill (app)**: same metrics with `background:#fff; border:1px solid #373F51; color:#373F51`.
- **"Let's go" submit**: `height:36px; padding:0 16px 0 14px; gap:6px; border-radius:999px; background:#1C212B; font:500 14px/20px; letter-spacing:-.14px;` with an 18px orb icon. When empty it is disabled (`cursor:not-allowed`). Transition: bg/opacity .16s.
- **Suggestion chip**: `padding:8px 14px; border-radius:100px; border:1px solid #E5E7EB; background:#fff; color:#677084; font:400 14px/20px; letter-spacing:-.14px; transition:background-color .16s`.
- **Prompt card**: `display:grid; gap:20px; padding:20px 16px 16px 24px; border:1px solid #D0D4DC; border-radius:20px; background:#fff; box-shadow:0 4px 32px rgba(34,40,52,.07)`. Textarea 16/24, placeholder #9BA2B0.
- **Segmented control**: track `padding:2px; background:#F2F4F7; border-radius:12px`. Item `padding:6px 16px; border-radius:8px; font:500 19px/28px "GT Standard L"; letter-spacing:.38px`. Active `background:#fff; border:1px solid #E5E7EB; box-shadow:0 1px 2px rgba(16,24,40,.08)`.
- **Pill tabs**: `padding:8px 16px; border-radius:32px; font:500 16px/24px; letter-spacing:-.16px`. Active `bg #F5F6F9; color #373F51`. Inactive `color #9BA2B0`. Transition: bg/color .2s ease-in-out. The row is drag-scrollable.
- **Challenge card**: `border-radius:16px; overflow:hidden; background:#000; transition:transform .2s ease-out;` (lift on hover). Content `padding:20px; gap:8px`. Video is absolutely positioned under the scrim gradient.
- **Project thumb**: no radius, 2px grid gap; media bg-colour placeholders (e.g. `#020C04`) while loading.
- **Cards in the app**: shadow `0 4px 10px rgba(34,40,52,.05), -2px 18px 18px rgba(34,40,52,.04)` (36×) and glow `0 0 24px rgba(228,232,247,.8)` (36×). Borders `1px #E5E7EB` / `#F5F6F9`. Radii in use: 50% (avatars, 188×), 24px, 999px, 16px, 32px, 4px, 10px.
- **Framer primary button**: `padding:12px 24px; gap:12px; border-radius:30px; background:#222834; height:60px;` with a label in GT Standard L **Light** 16/22.4, +0.64px.
- **Framer glass card**: `background:rgba(255,255,255,.2); backdrop-filter:blur(8px); border-radius:16px; box-shadow:±3px ±3px 32px rgba(228,232,247,.8); gap:8px`.
- **Corner brackets**: four black L-shaped corner marks around the hero/feature collages (image assets, about 34px arms), giving a "viewfinder" frame.
- **Pastel pills** (mock UI): 11.46px text on `#FACBF1` / `#C5D8FF` / `#B4FF6A` with full radius.
- **Icons**: thin line icons (24–40px) and arrows "→" in body copy and cards; ↗ next to "TRENDING TOPICS".

## 7. Motion
- **AI orb** (home): six `@property` percentage variables animate the orb blobs. Each blob runs its own loop:

  | Keyframe | Duration | Path (x/y/r) |
  |---|---|---|
  | `orbAqua` | 5s | 25/62/32 → 78/26/48 → 42/85/30 |
  | `orbYellow` | 7.5s | four stops |
  | `orbGreen` | 5.5s | — |
  | `orbRed` | 8.5s | — |
  | `orbBlue` | 6s | — |
  | `orbPurple` | 7s | — |

  All use ease-in-out, infinite. The result is a slow, never-repeating liquid "AI" orb.
- **Transitions (app)**:
  - width/height/border .35s ease (75×, likely avatar rings);
  - opacity .2s ease-in-out;
  - SVG `fill .2s ease-out`;
  - buttons .17s ease-out;
  - `all .32s ease` (cards);
  - `transform .2s ease-out` (challenge cards);
  - one `transform, background 1s cubic-bezier(.19,1,.22,1)` (expo-out).
- Other app keyframes present: `marquee`, `marqueeTranslation`, `brandScroll`, `rainbowTextRevealAnimation`, `revealLeftToRightAlternate`, `toolCallShimmer`, `profileImportScannerShimmer`, heart/goat burst reactions. These were not observed on the logged-out home.
- **Framer payments page** (scroll samples every 300px):
  - **parallax**: the inner image layers of each collage scale with scroll (1.3 → 1.06 between y=0 and y=4000, about −0.006 per 100px; 1.4 → 1.08 on the second layer);
  - floating glass cards translate at different speeds: one at −0.04×scroll (−12px per 300px), its sibling at +0.02×scroll (+6px per 300px). This gives a subtle depth split.
  - Appear effects use perspective 1200 (`matrix3d … -0.000833`). Elements slide in from translateX −157px / −122.5px, and one mock tilts in from rotateX ≈32° at scale .96.
  - The hero profile deck cycles via Framer variants. Hidden variant cards sit at `opacity:0; transform:scaleX(.5)` and swap in.
  - Text colour hover is `.3s cubic-bezier(.44,0,.56,1)`.
- No smooth-scroll library on either page; native scroll.

## 8. Small details
- `::selection{background:#FEDF89}` (warm yellow) in the app.
- Positive letter-spacing on mid-size titles and buttons (+0.02 to +0.04em), against tight negative tracking on body and display. This is a distinctive GT Standard pairing.
- The four-point "sparkle/star" mark recurs as the logo and a large footer glyph. Verified ticks are green.
- Faint cross-hatch grid art behind the hero (opacity .4) gives a "canvas" feel.
- Framer imagery mixes real portraits with colour blocks (orange, lime) and italic-serif artwork. Corner brackets frame collages.
- Copy tone:
  - short, benefit-led, creative-industry voice: "Get more creative", "The network for creative intelligence.", "Everything creatives need to get paid", "Payments built for creativity";
  - comparison-table candour (vs Gumroad, LemonSqueezy, Polar);
  - stats as social proof ("1.5M+ creatives trust Contra").
- No custom cursor. Focus styles are default/Framer.

## 9. CSS recipes (signature pieces)
```css
/* Animated AI orb (needs @property for each var) */
@property --ax{syntax:"<percentage>";inherits:false;initial-value:25%}
@property --ay{syntax:"<percentage>";inherits:false;initial-value:62%}
@property --ar{syntax:"<percentage>";inherits:false;initial-value:32%}
.orb{width:18px;height:18px;border-radius:50%;filter:saturate(1.1) contrast(1.05);
  background:radial-gradient(circle at var(--ax) var(--ay),#00f0ff 0%,transparent var(--ar)),
             radial-gradient(circle at 62% 24%,#faff00 0%,transparent 64%),
             radial-gradient(circle at 32% 76%,#5b6bff 0%,transparent 52%),#686a78;
  animation:orbA 5s ease-in-out infinite}
@keyframes orbA{0%,100%{--ax:25%;--ay:62%;--ar:32%}33%{--ax:78%;--ay:26%;--ar:48%}66%{--ax:42%;--ay:85%;--ar:30%}}

/* Prompt card */
.prompt{display:grid;gap:20px;padding:20px 16px 16px 24px;border:1px solid #D0D4DC;border-radius:20px;background:#fff;box-shadow:0 4px 32px rgba(34,40,52,.07)}

/* Segmented control */
.seg{display:flex;padding:2px;border-radius:12px;background:#F2F4F7}
.seg a{padding:6px 16px;border-radius:8px;border:1px solid transparent;font:500 19px/28px "GT Standard L";letter-spacing:.02em;color:#4A5264}
.seg a[aria-current]{background:#fff;border-color:#E5E7EB;box-shadow:0 1px 2px rgba(16,24,40,.08);color:#14171F}

/* Frosted float card (Framer page) */
.glass{background:rgba(255,255,255,.2);backdrop-filter:blur(8px);border-radius:16px;box-shadow:3px 3px 32px rgba(228,232,247,.8)}

/* Media card with bottom scrim */
.scrim::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,23,31,.8) 12%,transparent 50%)}

/* Scroll-speed parallax (JS/scroll-timeline): image scale 1.3→1 over the page; overlay cards move at -0.04 and +0.02 × scrollY */
```
