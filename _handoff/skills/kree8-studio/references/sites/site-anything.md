# anything.com (kree8.studio): design-language dissection

Source: live site, 28 Oct 2026. Headless Chrome at 1440×900 and 390×844. Values come from computed styles, stylesheet rules and time- or scroll-sampled frames. Raw data is in `tools/out/anything-*` (`anything-d`, `anything-scroll` (55 frames every 300px), `anything-time` (time series), `anything-tree`, `anything-rules`, `anything-hover`, `anything-load`, `anything-bb`, `anything-mob2`, `anything-pricing-d`).

**One-line read:** a dreamy photographic hero (pastel flower field, blue sky, a retro beige CRT monitor, softly blurred) with a glass pill nav and a big prompt box. Below it is a crisp, monochrome, Apple-ish product page: greyscale headings with a **looping green-to-blue "shine" sweep**, flat `#F9F9F9` cards with a 1px `#C4C4C4` border and 20px radius, one near-black bento section, and a long pinned feature stepper. It closes with a sky CTA and a giant photo-filled "*Any*thing" wordmark. Brand typography mixes an **italic Instrument Serif** with **Instrument Sans** and Inter.

---

## 1. Stack and loading
- **Framework:** Next.js (App Router chunks), Tailwind v3 (`--tw-*-opacity` syntax), shadcn tokens (`--primary:#18191B`, `--radius:.5rem`), CSS modules (`style_*`, `styles_*`), Font Awesome 6 Pro (brands and duotone loaded), Sonner. A custom design-token namespace, **`comeback-*`**, covers colours and type scale.
- **Motion:** no GSAP, Lenis, Framer or Lottie libraries detected. Motion is CSS keyframes plus small JS loops that write inline styles (shine sweep, app-zoom, typewriter). The sticky stepper is driven by scroll position (React state toggling opacity).
- **Smooth scroll:** none (native).
- **Fonts** (next/font self-hosted unless noted):
  - **Instrument Serif** 400 *italic* (and normal), used for maker names, app names and the "Any" in the wordmark.
  - **Instrument Sans** 400/500/600, used for display headings, hero sub and nav.
  - **Inter** 300/400/500/600, used for body, cards and footer.
  - iA Writer Mono (jsdelivr fontsource) for code.
  - Fallback metrics are tuned (`size-adjust` for Times and Arial).
- **Breakpoints:** `--tablet-screen-min: 640px`, `--desktop-screen-min: 1232px`.
- **Images:** hero `anything-bg.jpg` (flowers, CRT, sky); the sky texture `background.png` is reused in the bento card, final CTA and footer; the footer wordmark ships as PNG variants (`Property 1=Variant1…9.png`); the logo is SVG (`Anything_Logo_White.svg`).
- **Favicon:** `favicon-anything.ico`. `theme-color: #ffffff`. **Selection colour `#E9EBFD`** (pale periwinkle).

## 2. Colour system
Strictly greyscale "comeback" ramp plus nature photography for colour. Accent colours appear only as the thin shine band and small chips.

| Token | Hex | Role |
|---|---|---|
| gray-900 / `--foreground` / `--primary` | `#18191B` | ink, CTA button fill, **dark section bg** |
| gray-700 | `#414243` | button hover, "eyebrow" chip bg |
| ~ | `#555658` | "Thinking" dot |
| gray-500 / `--muted-foreground` | `#6A6A6C` | body/subcopy |
| gray-400 | `#7D7F80` | placeholder, timestamps, active stepper dot (`#7E7F80`) |
| gray-300 | `#959697` | hover text |
| gray-200 | `#ACADAE` | **display headings (deliberately light grey)** |
| ~ | `#BBBBBB` | input/screenshot border |
| gray-100 | `#C4C4C4` | **card border** |
| gray-75 / `--border` | `#DBDBDB` | inactive dots, toggle thumb border |
| gray-50 / `--secondary` | `#F2F2F2` | toggle track, chat bubble, nav glass base |
| gray-25 / `--muted` | `#F9F9F9` | **card & input surface** |
| white | `#FFFFFF` | page bg, card media wells |
| green chip | bg `#DBEDDF`, text `#448F52` | "Web App / Mobile App" tags |
| shine band | `#6DC078` → `#99B7FA` (on dark: `#3B82F6` → `#10B981`) | heading sweep |
| accent | `#EAF2FF` / `#4180EB` | shadcn accent (app UI) |
| destructive | `#C62126` | — |

**Photography and painted backdrops:**
- **Hero:** a full-bleed photo with `object-fit: cover; filter: blur(2px); transform: scale(1.01)` (the scale hides blurred edges). It fades in with `opacity 0 → 1` over .7s once loaded.
- **Final CTA:** the sky texture `background.png` covers 1127px, with a **white mask overlay** `mask-image: linear-gradient(#000 0%, #000 10%, transparent 40%, transparent 45%, #000 90%, #000 100%)` on a white layer. The sky shows only through a soft horizontal band in the middle and dissolves into white above and below.
- **Footer:** the same sky (saturated blue) as background, cover. **On hover the background-position shifts `center → center bottom` over 0.8s ease-in-out**, so the sky drifts.
- Feature media wells use bespoke gradient SVG backdrops (orange/red/peach waves, deep red/orange "AI", blue/navy "Integrations"). These are macOS-wallpaper-like colour fields behind white app icons.

**Light/dark:** the page is white except **one near-black (`#18191B`) section** (the "codes for you" bento and the "Build Beautiful" gallery), which contains light cards. The nav text colour flips white/dark according to the section beneath.

## 3. Typography
Type scale tokens (from `.comeback-text-*`): body xs 10, sm 12, md 14, lg 16, xl 18 (all line-height 140%); display xs 22, sm 26, md 30, **lg 42**, xl 54, xxl 70 (Instrument Sans, 140%).

| Role | Desktop | Phone |
|---|---|---|
| Hero wordmark | SVG logo 300×80: "*Any*" italic serif plus "thing" sans, white | about 160px wide |
| Hero sub | Instrument Sans **24px / 33.6px w400, white, opacity .8**, max about 826, 2 lines | 16px / 22.4px |
| Section display H | **Instrument Sans 42px / 58.8px w600, colour `#ACADAE`** (light grey, not black) plus shine | 42px, wraps to 2–3 lines |
| Final CTA H | 42px w400, `#F2F2F2` on sky | Inter 32px / 44.8px w600 |
| Section sub | Inter 16px / 22.4px w400 `#6A6A6C`, centered | 16–18px |
| "Thinking" demo | Instrument Sans 54px / 75.6px w400 plus Inter 64px dots | |
| Card title | Inter 18px / 28px **w600** `#18191B` | 16px |
| Card body | Inter 16px / 24px w400 `#6A6A6C` | 14px |
| Eyebrow chip | Inter 14px / 20px `#F9F9F9` on `#414243`, radius 4, padding 2px 8px | |
| App / maker name | **Instrument Serif italic 24px / 33.6px w500** | 18px |
| Testimonial quote | Inter 18px / 25.2px `#18191B`; name in Instrument Serif italic 24px; "Building **X**" Inter 18px grey with the product name in w700 black | |
| Nav links | Instrument Sans 16px / 24px w400 (14px tablet, 13px phone) | burger |
| Button | Instrument Sans 16px / 19.2px w400 | |
| Prompt bubble | Inter 18px / 28px w400 | 14px |
| Footer heads | Inter 13px / 19.5px w600, ls .26px (0.02em), white | |
| Footer links | Inter 14px / 19.6px, white 70% to white on hover | |
| Input placeholder | Inter 14px / 21px `#7D7F80` | |

**Tricks:**
- **Serif-italic accent inside a sans wordmark:** "*Any*" (Instrument Serif italic) joined to "thing" (Instrument Sans). The same pairing repeats at small sizes: every person or app name is serif italic and every description is sans. That is the brand's "accent-word" system.
- **Grey display headings:** headings are `#ACADAE` (lighter than body text), and they become legible and "alive" only through the shine sweep. This is the reverse of the usual hierarchy and feels quiet and premium.
- Two-colour pairs inside headings appear when the shine passes ("Build" in green/blue while the rest is grey).

## 4. Layout
- Widths: nav pill and prompt box **826px**; sections **max-w 1182px** with 40px side padding (1102 content); showcase grid 1340 (50px gutters); web/mobile grid max 1400 with 2×646 columns and a 48px gap.
- **Bento grid:** `grid-template-columns: repeat(4, 259px); gap: 22px` (1102). Big cards span 2 columns (540 wide); small ones span 1.
- Section vertical padding about **150px** (dark bento `padding:150px 40px`); heading block to content gap 60–64px; heading to sub gap 8–16px.
- Showcase (Join): 3 columns (513 / 283 / 513, gap 16) of cards with media 280px tall; meta row 64px avatar plus name plus chip.
- **Phone:** gutter 20px; nav pill full width (logo plus burger); prompt box 330 wide; bento is a single column; stepper cards become tall (media about 290) with a ▼ chevron below; showcase stacks; headings stay 42px and wrap; footer link columns stack.

## 5. Sections in order (home)
1. **Nav (fixed):** wrapper `position:fixed; top:-150px; padding:40px 40px 0`, which **slides down on load** (`style_slideDown`: `translateY(0 → 150px)`, **0.5s ease-out, delay 0.8s**, forwards). The pill is 826×67: `background: rgba(242,242,242,.4); border: 1px solid rgba(249,249,249,.2); border-radius: 9999px; backdrop-filter: blur(16px); padding: 12px 14px`. Logo (SVG, max 74×26) on the left, 5 text links centered (gap 24), black "Get started" pill on the right. **Link and logo colour flips** white ↔ `#18191B` depending on what's beneath (white over the hero, dark section and sky; dark over white), with a 150ms colour transition.
2. **Hero:** about 1127px tall, full-bleed blurred photo (flower meadow, pastel pinks, a beige retro CRT whose screen reflects the meadow; the "computer in nature" motif). Centered: white SVG wordmark, white-80% subline, then the **prompt box**: an 826×120 form, `background:#F9F9F9; border:1px solid #BBBBBB; border-radius:8px`, a textarea with 16px padding, and a 32px round send button (`#F9F9F9`, 1px `#F2F2F2`, radius 20, outline up-arrow icon `#ACADAE`). The placeholder is a **typewriter cycle** ("Describe your next big idea…", "Share your vision with us…", "Tell us about your project…", "What are you working on?"). The hero content enters with `fadeSlideUp` (`translateY(100px)`, opacity 0 → 1, 0.5s ease-out).
3. **"Join 1.5 million builders":** shine heading plus sub, then a 3-up showcase of user-built apps. Cards are screenshots (radius 20, 1px `#BBBBBB`) with a maker row: 64px avatar (radius 8), app name in serif italic and a green type chip. The middle tile is a phone app whose screenshot **auto-zooms and scrolls** (loop, §7).
4. **"Anything codes for you" (dark `#18191B`):** a 4-column bento of light cards (`#F9F9F9`, radius 20, 1px `#C4C4C4`, gap 22). Each card has a white media well (top radii 20 20 0 0, 219px tall or 498px for the tall card) and a text block (`padding: 0 30px 22px`, title 18/600 and body 16 grey). Media: a sky photo with a white chat bubble ("Make a playful habit tracker app", radius about 20); a web-search mock (svg scaled 1.7); a tall card showing a live "● Thinking..." animation and scrolling code; an asset-gen image (scale 1.5 breathing); and two text-only small cards. The H uses the dark shine variant (`#6B7280` base, `#3B82F6`/`#10B981` band).
5. **"All-In-One" pinned stepper:** heading plus sub, then a **sticky (`top:0; height:100vh`) stage**, about 5,700px of scroll at 1440×900. Eight feature cards stack in the same spot (Design, Database, Payments, Authentication, AI, Integrations, Storage, …). Each is 857×470, `#F9F9F9`, radius 20, 1px `#C4C4C4`, with a 354px media well and a title/body block. The active one cross-fades with `opacity` **1s `cubic-bezier(.23,1,.32,1)`**. A vertical **dot pager** on the right (12px dots, gap about 12; active `#7E7F80`, inactive `#DBDBDB`, hover `scale(1.1)`, 300ms) tracks progress. Media wells are wallpaper-gradient SVGs with large white rounded app icons (radius 12–20, about 100px), product mocks (SQL table, Stripe notification stack with frosted iOS-style notifications), a sign-up form beside an astronaut photo, and a storage grid of object photos in white tiles.
6. **"Build Beautiful by default" (dark):** eyebrow chip "Look Human", shine heading and sub, then a horizontal **gallery strip** of AI-generated app screenshots (dark luxury website, phone apps, dashboard) in a row, radius about 12–20, thin light borders, cropped at the section bottom.
7. **"Web & Mobile":** eyebrow "Launch everywhere" plus heading. Then two alternating rows (grid 646/646): a grey chat bubble prompt (`#F2F2F2`, radius 20, padding 15, **rendered at scale(1.6)** and settling) on one side and a grey heading ("Anything on your phone/web", 42px `#ACADAE`) with grey sub on the other. Between them a "● Thinking..." beat animates. Then **"Anything Anywhere"** with a **segmented toggle** (Mobile | Web: track `#F2F2F2` radius 8; sliding thumb white with 1px `#DBDBDB`, radius 8, `transform .1s linear`; inactive label `#C4C4C4`) and an iPhone mock showing the generated app.
8. **Testimonials marquee:** a horizontal row of cards (400×308, `#F9F9F9`, 1px `#C4C4C4`, radius 20, **padding 40**, gap 20) bleeding off both edges and moving (positions shift between frames). Each card has the quote, an 80px square photo (radius 8), the serif-italic name and "Building **Product**".
9. **Final CTA:** the sky band (masked fade top and bottom) with a light H ("Use Anything to create everything"), a white w500 sub and the same prompt box (typewriter placeholder).
10. **Footer:** a **giant wordmark image** 1440×390 ("*Any*" italic serif plus "thing" sans, edge to edge). "thing" is filled with sky blue and "Any" with a **photo fill that swaps about every 1.5s** (meadows, lavender, forest, sunset: Variant1–9 PNGs). Below is the blue sky footer (400px, `padding:56px 64px 24px`, max 1200): 3 link columns right-aligned (gap 120), copyright `rgba(255,255,255,.8)` 13px left and social icons 14px right (gap 16).

**Pricing page (/pricing):** white, compact. Black nav pill (solid light version). H1 "Plans and Pricing" about 30px black, Monthly/Yearly segmented pill (active black). Two plan cards (radius 12–20, 1px light border, `#FFFFFF`/`#F9F9F9`), "MAX" set in serif italic, prices about 20px w600 with a blue "Save $" chip (`#EAF2FF`/`#4180EB`), full-width black buttons, check lists. Then a minimal comparison table (no borders, check marks, small caps-like group labels), FAQ rows in light bordered boxes (radius 8, chevron), and on this page a white footer with a black serif/sans wordmark (the sky footer is home-only).

## 6. Components
- **Nav pill:** see §5.1. On phone it is 350 wide with logo and burger (24px stroke-2 icon).
- **Primary button "Get started":** `background:#18191B; color:#fff; border:1px solid transparent; border-radius:9999px; padding:10px 16px; font:400 16px/19.2px "Instrument Sans"; transition: transform .15s cubic-bezier(.23,1,.32,1)`. **Hover bg → `#414243`.** Focus `ring-2 ring-offset`.
- **Prompt input:** see §5.2. The form is `position: sticky; bottom:0` inside its block. Send button 32px with `transform` transition 150ms.
- **Card (house style):** `background:#F9F9F9; border:1px solid #C4C4C4; border-radius:20px; overflow:hidden`. Media well `#FFF` (or wallpaper SVG), radius `20px 20px 0 0`. Text block `padding:0 30px 22px; gap:18px`. **No shadows anywhere on the home page** (the dissect found zero box-shadows in use). Depth comes only from borders and photography.
- **Chips:** eyebrow `#414243`/`#F9F9F9` radius 4; type chip `#DBEDDF`/`#448F52` radius 4, 12px.
- **Segmented toggle:** see §5.7.
- **Dot pager:** see §5.5.
- **Chat bubble:** `#F2F2F2`, radius 20, padding 15, Inter 18px. In the bento it is white on the sky.
- **Testimonial card:** see §5.8.
- **Icons:** outline, stroke 2, `currentColor`, 18–24px (Lucide-like); filled 14px brand icons in the footer; Font Awesome available.
- **Media framing:** screenshots in cards with a 1px `#BBBBBB` border and radius 20; app icons as large white rounded squares on vivid gradient wallpapers; iPhone frame mock for mobile.
- **Avatars:** square with radius 8 (64px showcase, 80px testimonials), not circles.

## 7. Motion (measured)
| What | Trigger | Spec |
|---|---|---|
| Nav | load | slides from −150px: `translateY(150px)` **0.5s ease-out, delay 0.8s**, forwards |
| Hero content | load | `fadeSlideUp`: from `opacity:0; translateY(100px)`, 0.5s ease-out (preload-animate) |
| Hero bg image | image load | opacity 0 → 1 over .7s |
| Placeholder typewriter | loop | types at about 65ms/char, holds about 4–5s, deletes at about 45ms/char, then the next phrase (4 phrases) |
| **Heading shine** | loop (all display H's, staggered) | inline `background: linear-gradient(90deg, base 0 30%, #6DC078 35%, #99B7FA 40%, base 45% 100%) / 200% 100%; -webkit-text-fill-color: transparent`. JS moves `background-position-x` **from 100% to −60% over about 3s linearly, rests about 2s, repeats (period about 5s)**. Different headings run out of phase. A keyframe `shine` exists too (0 → 100% → hold). |
| Showcase phone tile | loop, about 5.3s | `scale(1) → scale(2.1)` (about .5s), then **translateY +160 → −160px at 2.1×** (about 3.2s, eased) like auto-scrolling the app, then back to scale(1) (about .5s), hold about 1s |
| Asset-gen image | loop | scale breathes 1.0 ↔ 1.5 |
| Stepper cards | scroll position (pinned) | the active card swaps via opacity transition **1s cubic-bezier(.23,1,.32,1)** |
| "Thinking..." | loop | 34px grey dot pulsing `scale(1 → 1.15)` (`pulsing-dot` 1.5s ease-in-out); three trailing dots fade in sequence (opacity .2 → .8) |
| Prompt bubbles (web/mobile) | in view | enter large (`scale(1.6)`) and settle |
| Testimonials | loop | horizontal marquee (continuous translate) |
| Footer wordmark fill | loop | image variant swap about every 1.5s |
| Footer sky | hover | `background-position` center → bottom, 0.8s ease-in-out |
| Nav colour | scroll (section beneath) | colour 150ms `cubic-bezier(.23,1,.32,1)` |
| Toggle thumb | click | transform .1s linear |
| Hovers | | button bg 150ms; dot `scale(1.1)` 300ms; footer links white-70% → white 150ms |
| Generic | | `stagger-enter` children: opacity 0 / `translateY(8px)` → 0, **.32s cubic-bezier(.23,1,.32,1)**, delays 0, 40, 80 … 280ms; `templateCardFadeIn` (12px rise); `heroCardSpring` (`translateY(40px) scale(.92)` → 1); `hero-stack-cycle` (20s 3D card carousel: cards fly out with `translateZ(100px) translate(-60px,30px)` and re-enter from `translateZ(-180px) translate(195px,-90px)`, four cards offset by −5s each); `modalFadeIn` scale .97 → 1 |
| **House easing** | | **`cubic-bezier(0.23, 1, 0.32, 1)`** (easeOutQuint-like) on almost every transition |

## 8. Nooks and crannies
- Zero box-shadows on the home page; borders (`#C4C4C4`) and photos carry all the depth. Radius 20 is the signature everywhere (cards, media, testimonials), with 8 on inputs and avatars and 4 on chips.
- The CRT-in-a-flower-field image tells the story "technology plus nature/softness". The meadow repeats inside the CRT screen and later fills the footer "Any".
- The hero image is blurred 2px with a 1.01 scale to hide soft edges, giving a dreamy depth-of-field look behind sharp UI.
- The `::selection` colour `#E9EBFD` matches the periwinkle shine band.
- The nav uses an SVG logo with `-webkit-touch-callout:none` (no long-press save).
- On mobile, a pinned "card + chevron ▼" pattern signals "keep scrolling" in the stepper.
- Copy tone is casual and confident, in short declaratives: "Anything codes for you", "All-In-One", "Build Beautiful by default", "Yes, AI. No, not slop.", "What errors?", "Build large". Eyebrow chips are 2-word labels ("Look Human", "Launch everywhere"). Headings play on the brand name ("Anything on your phone", "Anything Anywhere", "Use Anything to create everything"). Social proof is a number ("Join 1.5 million builders").
- Testimonials name what the person is "Building **X**", not their job title.
- The dark section gets its own shine palette (blue/emerald on grey-500) instead of reusing the light one.

## 9. Copyable recipes
```css
/* Glass pill nav that slides in */
.nav-wrap{position:fixed;left:0;right:0;top:-150px;padding:40px 40px 0;display:flex;justify-content:center;
  animation:navIn .5s ease-out .8s forwards}
@keyframes navIn{to{transform:translateY(150px)}}
.nav{width:100%;max-width:826px;display:flex;align-items:center;justify-content:space-between;padding:12px 14px;
  border-radius:9999px;background:rgba(242,242,242,.4);border:1px solid rgba(249,249,249,.2);backdrop-filter:blur(16px)}
.nav a{font:400 16px/24px "Instrument Sans";transition:color .15s cubic-bezier(.23,1,.32,1)}
.nav.on-light a{color:#18191B}.nav.on-dark a{color:#fff}
.btn-dark{background:#18191B;color:#fff;border-radius:9999px;padding:10px 16px;transition:background-color .15s cubic-bezier(.23,1,.32,1)}
.btn-dark:hover{background:#414243}

/* Dreamy photo hero */
.hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(2px);transform:scale(1.01)}
.hero .sub{font:400 24px/1.4 "Instrument Sans";color:#fff;opacity:.8}

/* Prompt box */
.prompt{max-width:826px;min-height:120px;background:#F9F9F9;border:1px solid #BBB;border-radius:8px;display:flex;flex-direction:column;justify-content:space-between}
.prompt textarea{padding:16px;font:400 14px/1.5 Inter;background:none;border:0;resize:none}
.prompt .send{width:32px;height:32px;border-radius:20px;background:#F9F9F9;border:1px solid #F2F2F2;color:#ACADAE}

/* Grey display heading with looping shine */
.display{font:600 42px/1.4 "Instrument Sans";color:#ACADAE;
  background:linear-gradient(90deg,#ACADAE 0 30%,#6DC078 35%,#99B7FA 40%,#ACADAE 45% 100%) 100% 0/200% 100%;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;animation:shine 5s linear infinite}
@keyframes shine{0%{background-position:100% 0}60%{background-position:-60% 0}100%{background-position:-60% 0}}
.dark .display{background-image:linear-gradient(90deg,#6B7280 0 30%,#3B82F6 35%,#10B981 40%,#6B7280 45% 100%)}

/* Serif-italic accent word */
.accent{font:italic 400 1em/1 "Instrument Serif",serif}

/* House card */
.card{background:#F9F9F9;border:1px solid #C4C4C4;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;gap:22px}
.card .media{background:#fff;border-radius:20px 20px 0 0;overflow:hidden}
.card .text{padding:0 30px 22px;display:flex;flex-direction:column;gap:18px}
.card h4{font:600 18px/28px Inter;color:#18191B}.card p{font:400 16px/24px Inter;color:#6A6A6C}

/* Bento */
.bento{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;max-width:1102px}
.bento .wide{grid-column:span 2}

/* Pinned stepper */
.stepper{height:calc(100vh * 7)}            /* about 1 viewport per feature */
.stage{position:sticky;top:0;height:100vh;display:grid;place-items:center}
.stage .slide{grid-area:1/1;opacity:0;transition:opacity 1s cubic-bezier(.23,1,.32,1)}
.stage .slide.active{opacity:1}
.dots button{width:12px;height:12px;border-radius:50%;background:#DBDBDB;transition:all .3s cubic-bezier(.23,1,.32,1)}
.dots button.active{background:#7E7F80}.dots button:hover{transform:scale(1.1)}

/* Sky band that dissolves into white */
.sky{position:relative;background:url(sky.png) center/cover}
.sky::before{content:"";position:absolute;inset:0;background:#fff;pointer-events:none;
  mask-image:linear-gradient(#000 0,#000 10%,transparent 40%,transparent 45%,#000 90%,#000 100%)}
/* Footer sky drift */
.footer-bg{background:url(sky.png) 50% center/cover;transition:background-position .8s ease-in-out}
.footer:hover .footer-bg{background-position:center bottom}

/* Eyebrow + type chips */
.eyebrow{background:#414243;color:#F9F9F9;font:400 14px/20px Inter;padding:2px 8px;border-radius:4px}
.tag{background:#DBEDDF;color:#448F52;font:400 12px/16px Inter;padding:2px 8px;border-radius:4px}

/* Stagger enter */
.stagger>*{opacity:0;animation:stg .32s cubic-bezier(.23,1,.32,1) forwards}
.stagger>:nth-child(2){animation-delay:40ms}.stagger>:nth-child(3){animation-delay:80ms}
@keyframes stg{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
```

**Photo-filled wordmark** (the site uses pre-rendered PNGs; a CSS equivalent):
```css
.wordmark{font-size:22vw;line-height:.9;white-space:nowrap}
.wordmark .any{font:italic 400 1em "Instrument Serif";background:url(meadow.jpg) center/cover;-webkit-background-clip:text;color:transparent}
.wordmark .thing{font:400 1em "Instrument Sans";background:linear-gradient(#DCE9FB,#3E7CC9);-webkit-background-clip:text;color:transparent}
```
