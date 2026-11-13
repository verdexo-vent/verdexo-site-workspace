# apptics.ai: kree8 design dissection

Captured 2026-10-28 with headless Chrome at 1440×900 and 390×844. Sources: computed styles, Framer inline styles and CSS rules, `::after` borders, WAAPI animations sampled over time, and viewport frames. Frames and JSON are in `tools/out/apptics-*` (`apptics-home`, `apptics-home-m` scroll frames; `apptics-motion`, `apptics-motion2` load, typewriter, hover, conveyor and preloader frames; `apptics-tree`, `apptics-pseudo`, `apptics-btn` component styles; `apptics-checkout` inner page).

**In one line:** a bright white-and-sky-blue "glossy app icon" aesthetic. It uses slate-grey headings (#444B59) in Inter at weight 600 with tight tracking, one sky-blue accent family (#42ADFC → #188EFA), and glassy, bevelled 3D-ish icons and buttons (raster gradients plus inset highlight shadows). There are lots of floating UI-card illustrations and big soft cyan glows. Motion centres on a preloader, a blur-in headline with a typewriter word in `{braces}`, and a hero "data pipeline" conveyor.

---

## 1. Stack and loading
- **Framework:** **Framer** (`framerusercontent.com/script_main…mjs`, `data-framer-name` layers, `framer-text` rich text, SSR variants `hidden-xxxx` per breakpoint). No GSAP, Lenis, Lottie or Three. Animations are Framer Motion and WAAPI (tickers). There is 1 canvas and 3 `<video>` elements.
- **Fonts:** Inter (Framer-hosted, `"Inter", "Inter Placeholder"` with static 400/500/600/700 plus `Inter-Medium`/`Inter-SemiBold` named faces) for UI and body. **Inter Variable** for display headings, set with `font-variation-settings: "opsz" 32, "wght" 600`. Computed weight reads 400, but the axis makes it 600. Geist 400 (Google Fonts) is used in two places. DM Sans faces are declared but barely used.
- **Smooth scroll:** none (native).
- **Analytics-heavy:** GTM, Clarity, Meta pixel, Search Atlas.
- **Assets:** most decorative depth (blue button fill, glossy app icons, glows, the hero funnel, phone mockups) is **PNG/WebP raster** layered under CSS shadows. Do not expect pure-CSS gradients.

## 2. Colour system (measured)
| Value | Role |
|---|---|
| **#444B59** rgb(68,75,89) | All headings and card titles (slate, not black) |
| rgba(0,0,0,.70) / .60 / .45 | Body copy / secondary body / tertiary |
| #000000 | Testimonial names |
| **#42ADFC** rgb(66,173,252) | Accent text: `{word}` in the hero, "we have answers.", "Scale" in headings, stat numbers, eyebrow |
| #509EF1, **#188EFA**, #2599FF, #38B5FF, **#3BA3FC** (preloader bar) | Accent family (links, pricing add-on price, bars, ellipse glows at 20% opacity) |
| Blue button raster | Vertical gradient approx. #74BDF9 (top) → #3E8CF0 (bottom), sampled 600/700,365: #9CB4CC (glare), #5DA1E2 |
| **#E5EDF5** | 1px card border (rendered via Framer `::after`) |
| rgba(0,0,0,.10) | 1px border on the testimonial video card |
| rgba(68,75,89,.12) | FAQ row divider |
| #FFFFFF | Page and most cards. rgba(255,255,255,.9) for semi-glass bento cards |
| #F8FAFD / #F6FAFF | Section wash (`linear-gradient(#fff 0%, #F8FAFD 10%, #F8FAFD 89%, #fff 100%)`), hero panel `linear-gradient(#fff 53%, #F6FAFF 100%)` |
| **#EDEFF3** | Grey frame behind the testimonial grid (radius 32) |
| Footer / final CTA blue | Gradient sky. Sampled #8BECFF (cyan mist top) → #46AFFF → #3AA1FD, lighter #93CBFC glow bottom-right |
| Greens | "Payment received", ↑ deltas, Processed/Saved chips (green text on a pale green chip with a 1px green border) |
| Product colours | Checkout = blue tile, Pay = green tile (#1BD369-ish), Shield = orange-red tile. Heart tile in a heading = pink-red gradient |

**Light only:** there are no dark sections. The "dark" moments are the saturated sky-blue final CTA and footer with white text.

**Shadows (signature):**
- **Glossy blue button:** `inset 4px 4px 4px rgba(19,26,228,.10), inset -3px -3px 4px rgba(191,229,251,.40), 20px 20px 24px rgba(148,172,243,.40)` over a blue gradient image fill. This gives an offset glow down and right plus a bevel.
- **Secondary white button (neumorphic ring):** `0 5.245px 5.245px rgba(21,30,58,.04), 0 0 0 1.311px rgba(197,204,227,.45), inset 0 -1.311px 1px rgba(242,243,248,.48)`.
- **Stacked soft elevation** (pricing, social cards): `0 2px 4px rgba(0,0,0,.04), 0 7px 7px rgba(0,0,0,.03), 0 16px 9px rgba(0,0,0,.02), 0 28px 11px rgba(0,0,0,.01), 0 44px 12px rgba(0,0,0,0)`.
- **Floating tab tray (hero app switcher):** `0 1.06px 2.17px rgba(0,0,0,.01), 0 2.94px 6.01px rgba(0,0,0,.02), 0 7.08px 14.47px rgba(0,0,0,.03), 0 23.47px 48px rgba(0,0,0,.04), inset 0 .8px 2.4px #fff`.
- **Glossy icon tile:** `inset 0 0 6px 3.8px #fff, 0 2.86px 4.77px -.79px rgba(40,107,214,.08), 0 3.81px 16px -1.58px rgba(37,102,207,.10), 0 7.6px 17px -3.96px rgba(45,104,199,.04), 0 47.66px 10.68px -6.33px rgba(49,110,207,.02)` (radius 44).
- **Tiny label tag:** `0 .8px 2px rgba(0,0,0,.12)`, radius 8, white.
- Coloured drop-shadows on icons via `filter: drop-shadow(...)`, e.g. a 6-layer orange `rgba(191,89,53,.17→.05)` stack under the Shield icon.

## 3. Typography
| Role | Desktop | Phone |
|---|---|---|
| Hero H1 | **Inter Variable 56px, wght 600 opsz 32, ls -0.03em (-1.68px), lh 115% (64.4px)**, #444B59, centred, 2 lines. Line 2 "Platform for " uses lh 100%, ls -1.12px, plus the accent `{Word}` | 44px / 50.6px, ls -1.76px |
| Section H2 | Inter Variable 40px / 48px (or 44px), wght 600, ls -0.55px (-1.12px on "Why Businesses Love") | 32px / 36px |
| Feature H2 (split panel) | 36px / 41.4px, ls -0.72px | 32px |
| Bento card title (large) | 28px / 33.6px, ls -0.52px | 20px |
| Bento card title (small) | 24px / 28.8px, ls -0.52px | 18px |
| Testimonial quote (featured) | 28px / 32px, ls **+0.3px** (positive tracking) | 22px |
| Testimonial card title | 24px, ls +0.3px | — |
| Pricing price | ~48px Inter 700, ls -1.44px ("$750") + small "/month" | 44px |
| Hero sub | Inter 18px / 25.2px, 400, ls -0.36px, black 70% | 14px |
| Body | Inter 16px / 22–24px, 400, ls -0.16/-0.32px, black 70% | 14px |
| Nav link | Inter 15px / 18px, 500, #444B59 | drawer |
| Button | Inter-SemiBold 16px / 24px, 600, ls -0.13px (white on blue / #444B59 on white) | 14px |
| Eyebrow | 14px / 21px, 600, UPPERCASE, accent blue, with a small app-icon glyph ("APPTICS CHECKOUT") | same |
| Pill eyebrow (inner pages) | ~11px, 500, small white pill with a 1px border and a mini icon ("Getting started", "Features", "Calculator") | — |
| Stats | 32px / 36px ("150% ↑"), caption 16px black 70% at **opacity .5** | 28px |
| Footer heading | 16px 500 white. Links 13–14px white 85–90% | — |

**Heading tricks**
- **Typewriter accent word in braces:** "Platform for **{Growth}**". `{`, `}` and the word are accent blue. The word types and deletes in a loop (section 7).
- **Inline icon tiles inside headings:** "**Scale** [blue outlined chart icon] hard without platform risk.", "Why Businesses Love [glossy pink heart tile] Apptics".
- **Two-line two-tone:** "You have questions," in slate, then "we have answers." in blue on its own line.
- **Text-selection highlight (checkout page):** the accent line "Every Single Order" sits in a pale-blue highlight box with **two blue caret handles** (vertical 2px line plus 12px dot, top-left and bottom-right), like a text selection in an editor.
- **Giant watermark words:** "CRM" in faint blue behind the dashboard, "Follow Us" embossed (white text with a soft blue shadow) behind phone mockups, and the "apptics" wordmark at ~240px in the footer at low contrast.

## 4. Layout
- **Container:** 1280px (80px side gutters at 1440). Header `padding 16px 40px`, height 76px. Logo left, links centred, CTA right, all within 1280.
- **Spacing:** generous. Testimonials section `padding 170px 0 140px`. Hero panel inner left padding 90px. Feature strip `padding 40px 90px 90px`. Gaps of 8–12px between bento cards.
- **Bento grid:** row 1 is one full-width card (1280×338). Row 2 has 2 cards (634×400, gap ~12). Row 3 has 3 cards (421×423, gap 8). All radius 20–24 with 1px #E5EDF5 borders.
- **Testimonials:** grey frame #EDEFF3 radius 32 with padding ~6, then 3 columns × 2 rows of 419×398 cards (radius 24, padding 32), gap ~6. The frame-in-frame gives a thin grey gutter.
- **Pricing:** 2 centred cards of 500×819, gap 20.
- **Phone (390):** single column with 16px gutters. Hero H1 44px in 3 lines, with `{Payments}` on its own line. Buttons go full width and stack (primary over secondary). The bento becomes one column. Testimonial cards stack. Stats become a 2×2 grid. The hero conveyor shrinks to the left/centre. The nav becomes logo plus hamburger.

## 5. Sections in order (home)
0. **Preloader:** fixed overlay `z-index:9999` on white. The mascot's two blue "eyes" appear, then morph into the blue app-icon glyph. A **4px #3BA3FC progress bar** runs across the bottom edge (full width). Exit is three parallel WAAPI animations with **`cubic-bezier(.65,.01,.05,.99)`**: overlay `translateY(0 → -101%)` **1000ms**, bar `scaleX(1→0)` **500ms**, opacity `1→0` **500ms**. The page appears at about 2–3s.
1. **Navbar:** transparent, with a separate white "Navbar Scroll Background" layer behind it. Logo is a glossy blue mascot icon plus the "apptics" wordmark in slate. Links have 10px chevrons. The CTA is the glossy blue "Book a Call" with a video-camera icon. **Mega menu on hover** ("Services"): a full-width white panel with a "Services" label, 3 product cards (radius ~20, pastel-tinted bg per product, dot-grid texture in the top-right corner, product icon tile, 600 title, body, and a cropped mini UI preview at the bottom: subscriber list, payment rows, chart), and a "Get in Touch" column of 2 tall **glossy blue cards** (Message / Book a call) with white icon tiles. The page behind dims with a grey overlay.
2. **Hero:** H1 with the typewriter `{word}`, 2-line sub, two buttons (glossy blue "Request Demo" plus white "Contact us" with a paper-plane icon). Below is the **pipeline illustration**: a vertical sky-blue stream drops from under the buttons into a glossy blue app icon (~100px, radius ~22) at the centre and flares into a wide **blue cone/funnel** at the bottom edge (raster). Three **fanned rows of horizontal cards** run through it. The top row is tilted about -9°, the middle is flat and the bottom about +9° (`matrix(.946,∓.161,…)`), like a curved belt. **Left of the pipe the cards are grey skeleton placeholders** (blurred grey bars). **Right of the pipe they become real white cards** (icon tile, 16px/500 title, 13px detail, a green/violet status chip like "Processed" or "Optimized", and a right column). Rows scroll continuously to the right (sampled ≈100px/s) and fade out at both page edges. The metaphor is raw transactions in, results out.
3. **Product panel "Apptics Checkout":** the blue funnel lands on top of a 1280 panel (radius **40px**, `linear-gradient(#fff 53%, #F6FAFF)`), with soft cyan glows bleeding outside its left and right edges. A **floating app-switcher tray** (white, radius 20, multi-layer shadow) sits on its top edge holding 3 glossy app icons (blue selected, with an arrow cursor), and a tiny white label tag "Apptics Checkout" floats above. Left column: eyebrow, 36px H2, body, glossy "Learn More ›". Right: a **perspective-tilted dashboard card** (`matrix3d` with a perspective of about -0.00083, rotated a few degrees) with 4 KPI tiles, a blue line chart with a gradient fill and an end-dot, a floating rotated Shopify notification card, a glossy round blue cart badge, and a giant pale "CRM" watermark behind. Under the panel: a white **3-feature strip** (blue line icons 24px, title 16px/500 slate, 14px body) with 1px vertical dividers.
4. **Integrations ticker:** "Works seamlessly with the tools you already use" (16px, black 70%). Full-colour partner logos. `ul` WAAPI `translateX(0 → -2968px)` over **37.1s linear infinite** (≈80px/s). `mask-image: linear-gradient(to right, transparent 0%, #000 12.5%, #000 87.5%, transparent 100%)`.
5. **Bento "Scale with more control":** section wash gradient. Card 1 (full width): app icon, H2 36–40px with an inline icon, body. Right side: a payment table (amount, USD, green "✓ Payment received", card brand logo, ****49583, timestamp) on a glassy panel with a **diagonal sky-blue wedge** shape cutting in from the bottom-left and top-right (raster). Card 2: "Your customers. Your tokens." with a 3-document illustration (white sheets with a soft violet floor shadow and a glossy blue check badge). Card 3: "Stop chargebacks…" with a stack of 3 notification pills ("Chargeback Detected!" with a red icon) where the middle is sharp and the outer ones faded. Row 3: a cart widget (product thumbs, size chips), a checkout widget (black Apple Pay, outlined G Pay, pink Klarna, card-number field with brand icons), and a conversion chart (7.35% big blue, ↑ 12.65% green, area chart).
6. **CTA "Ready to stop leaving money on the table?":** glossy blue mascot orb (radius 44 tile, inset white glow), H2 40px centred, sub, two buttons. On both sides is a **constellation of integration icon tiles** (white rounded squares 60–90px, 3px white border, stacked soft shadow, varied sizes for depth) linked by **dotted blue curved connector lines** with small blue node dots flowing into the centre. A bottom `mask-image: linear-gradient(#000 91%, transparent)`.
7. **"See what's holding your store back":** a pale blue light-beam/spotlight cone from the top, centred H2 and body, glossy "Book a Call", then a calendar icon (glossy, rotated 45° diamond tile) sliding into a **frosted blue glass pocket** (blue gradient box with a frosted translucent front panel), with a light beam between button and icon.
8. **Video testimonial card:** 1280 white card, radius 20, 1px rgba(0,0,0,.1). Avatar 40px plus name/role, 28px slate quote, 4 stats (number + arrow ↑/↓ 32px slate, caption 50% opacity). A **cyan/sky glow blob** washes across the bottom-left of the card. Right: a 371×405 video poster (radius 24) with a blue tint overlay `rgba(46,158,251,.11)`, a dark round play button, and a dotted-grid decoration peeking out top-right.
9. **Testimonials "Why Businesses Love ♥ Apptics":** grey #EDEFF3 frame. 6 cards. The 2 **featured cards** have a vertical light-blue/cyan **stripe pattern** gradient bg (like blinds), a blue "❞" quote glyph and a bigger 28px quote. Normal cards are white with 24px titles, 18px/24px body (black 60%, ls .3px), and a huge faint quote-mark watermark bottom-right. Author row: 36px round avatar, name 16px/500, role 14px black 70%.
10. **Brand ticker:** "Trusted by 300+ brands", dark brand logos, mask fade `90deg transparent 0 → #000 8.19% … 92.12% → transparent`.
11. **Pricing "Pricing that pays for itself":** cyan glow backdrop. **Starter** card: white, 6px border rgba(255,255,255,.72) (frosted rim), radius 28, stacked shadow. Glossy rocket icon. A fee pill top-right (glass: `rgba(255,255,255,.6)`, `backdrop-filter: blur(20px)`, 1px white/38, `inset 0 0 4px 2px #fff`, radius 1111). Plan name 28px, price 48px/700, list with blue filled check-circles, an **add-on row** (checkbox, title 16px/600, "Optional add-on ⓘ", accent price "+$1,000 per month") in a neumorphic-ring box (radius 16), and a full-width white "Learn More". **Enterprise** card: blue-cyan gradient fill with sparkle dots and a glossy white logo, white text, a **corner ribbon** (orange-red folded triangle with a white star) and a full-width glossy blue "Learn More".
12. **FAQ:** centred two-tone H2 ("You have questions," slate / "we have answers." blue), a small sub, then a 610px-wide list of rows (65px tall, 16px/500 slate question, blue "+" at the right, 1px rgba(68,75,89,.12) bottom divider). Minimal, with no card backgrounds.
13. **"One Ecosystem. More Revenue at Every Step.":** 3 glossy app icons (blue, green, orange-red), tilted ±10°, overlapping. H2 32px on 2 lines, 14px body.
14. **"Follow Us":** giant embossed watermark text, 3 phone mockups (tilted outer ones) each with a floating social header card above (platform icon, name, blue "Follow" pill). The outer cards have a 3px white border and stacked shadow. A cyan wave shape rises at the bottom into the next section.
15. **Final CTA (blue):** full-bleed sky-blue gradient, a white mist cone pouring from the top into a giant glossy white mascot. White H2 40px "Your next revenue milestone starts here.", white 90% body, white pill button "Learn More ›" (slate text).
16. **Footer (blue continues):** white logo, X/Instagram/LinkedIn line icons right, 1px rgba(230,230,230,.2) line. "Reach out to us" with a **glass telegram chip** (`rgba(252,252,252,.1)`, 1px `rgba(184,230,255,.22)`, radius 16, round white icon). 4 columns (Services links carry mini coloured app icons). A huge low-contrast "apptics" watermark wordmark. Bottom row: © text plus legal links, all 12px white.

## 6. Components (exact)
**Glossy blue button ("Blue button" component)**
```
<a> bg #fff (under), radius 12px, filter: brightness(1) → hover brightness(.92), will-change: transform
  <div> padding 10px 20px; radius 12; gap 8; box-shadow:
        inset 4px 4px 4px rgba(19,26,228,.10), inset -3px -3px 4px rgba(191,229,251,.40), 20px 20px 24px rgba(148,172,243,.40)
     background: <img> blue gradient PNG 624×176, object-fit cover, radius inherit
     icon 20–24px (video camera) + label Inter 600 16px/24px ls -.13px white
```
The component has a variable for a green variant: `--1nozh82: 20px 20px 24px rgba(27,211,105,.4), inset -3px -3px 4px rgba(27,211,105,.4), inset 4px 4px 4px rgba(255,255,255,.1)`. The same recipe is recoloured green.
**White secondary button:** bg #fff, padding 10px 20px, radius 12, neumorphic-ring shadow (section 2), Inter 600 16px #444B59, 17×15 paper-plane icon. Hover `brightness(.97)`.
**White pill (on blue):** white, radius ~8–10, slate 600 14px, chevron.
**Card:** white or white/90, radius 20 (bento) / 24 (feature, testimonial) / 28 (pricing), border = `::after` 1px #E5EDF5. Usually no shadow on bento (flat), stacked shadow on pricing and social.
**Glass pill / chip:** `bg rgba(255,255,255,.6); backdrop-filter: blur(20px); border 1px rgba(255,255,255,.38); box-shadow inset 0 0 4px 2px #fff; border-radius 1111px`.
**Status chip (UI illus):** pale tint bg, 1px tinted border, radius 6, 11–12px text with a leading icon (green "Processed/Saved/Connected", violet "Optimized/Improving/Upgraded").
**Label tag:** white, radius 8, padding 4px 8px, `0 .8px 2px rgba(0,0,0,.12)`, 12px.
**Glossy app icon:** rounded square radius ~22–44 (≈27% of the side), saturated gradient with a top-left white glare, inset white rim and coloured outer glow. Shipped as raster. CSS approximation in section 9.
**Icon tiles (integrations):** white, radius 20, 3px solid #fff border, stacked soft shadow, logo centred at about 45% of the tile.
**FAQ row:** no bg, 65px tall, divider rgba(68,75,89,.12), "+" 16px accent blue right.
**Checkbox add-on:** 18px square, radius 4, 1px grey border, inside a neumorphic-ring card radius 16.
**Line icons:** 1.5–2px stroke, accent blue (#42ADFC), 24px (feature strip). UI chevrons 10px slate.
**Avatars:** circles 36–40px, no ring.
**Dividers:** 1px vertical rules in the feature strip. Footer 1px white 20%.
**Mega-menu product card:** radius 20, pastel gradient (blue / mint / peach) with a dot-grid corner, mini UI cropped at the bottom edge.

## 7. Motion (verified)
| What | Trigger | Values |
|---|---|---|
| Preloader exit | load complete | overlay `translateY(0→-101%)` **1000ms `cubic-bezier(.65,.01,.05,.99)`**. Progress bar `scaleX(1→0)` 500ms same ease. Fade `opacity 1→0` 500ms. Before exit, the logo "eyes" animate into the full icon and the 4px blue bar fills along the bottom |
| H1 word reveal | after preloader | Each word is an `inline-block` span from **`opacity:.001; filter: blur(10px); transform: translateY(10px)`** to clear. Settled within ~200–300ms of starting (Framer appear, ease-out, slight per-word stagger) |
| Typewriter `{word}` | loop | Types ≈60–80ms per character, holds the full word ≈2–2.4s, deletes quickly, then the next word. Sequence observed: Growth → Payments → Subscriptions → … The braces stay in place and the width adapts |
| Hero conveyor | loop | 3 fanned rows of cards translate horizontally to the right at ≈100px/s, continuous. Cards switch from skeleton to filled as they pass the central icon/pipe. Edges fade out |
| Logo tickers | loop | WAAPI `translateX(0 → -2968px)` **37,100ms linear infinite** (≈80px/s), mask-faded edges (12.5% or 8.2%) |
| Chargeback stack | loop | 3 stacked notification pills cycle (centre in focus, neighbours faded and smaller) |
| Buttons | hover | Framer variant: **`filter: brightness(.92)`** (blue) / **`brightness(.97)`** (white), `will-change: transform` set on hover. Short (~200ms) |
| Mega menu | hover nav item | Panel drops in under the 76px nav (white, full width) and the page dims. Chevron flips up |
| Navbar | scroll | A white "Navbar Scroll Background" layer behind the transparent bar keeps it solid. No blur or shadow change measured |
| Scroll reveals | — | **None** on bento, testimonials or pricing (no opacity/transform change sampled on scroll). Sections are static once loaded |
| CSS transitions | — | Only `opacity .2s ease` and `all .2s ease` on a couple of elements |

## 8. Nooks and crannies
- **Everything glossy is raster.** Buttons, app icons, funnel, mascot and phones are PNG/WebP with CSS inset shadows on top for the bevel. Recreating the look in CSS needs layered gradients and inset shadows (section 9).
- Framer borders are drawn with `::after` (`data-border=true`), so `border` on the element itself is 0.
- **Blue light/mist motifs repeat**: the stream in the hero, the spotlight cone above "See what's holding…", the mist cone in the final CTA, the cyan glows behind the pricing cards and panel edges, and the twinkle/sparkle dots (tiny white stars) on blue surfaces.
- **Dot-grid textures** (small grey or blue dots) peek out of card corners (mega-menu cards, video card, "Own your subscribers" card).
- Watermark typography ("CRM", "Follow Us", footer wordmark), low-contrast and huge.
- A black arrow cursor in illustrations signals clickability. Tilted cards with perspective (`matrix3d`), rotations of 4–10°.
- Positive letter-spacing (+0.3px) only on testimonial text. Everything else is negative.
- Body copy is semi-transparent black (rgba .7), not a fixed grey, so it tints on coloured surfaces.
- No custom cursor, selection colour or scrollbar styling found. Favicon is the blue mascot.
- **Copy tone:** confident, revenue-centric, short declaratives with periods ("Your customers. Your tokens. Your data", "Stop chargebacks before they happen."). The recurring idiom is "money on the table". Headings are 2-line centred statements, and social proof comes as "8-Fig Ecom Entrepreneur" style role labels.

## 9. Copyable recipes
```css
:root{
  --ink:#444B59; --body:rgb(0 0 0/.7); --accent:#42ADFC; --accent-2:#188EFA; --line:#E5EDF5; --wash:#F8FAFD;
  --sh-stack:0 2px 4px rgb(0 0 0/.04),0 7px 7px rgb(0 0 0/.03),0 16px 9px rgb(0 0 0/.02),0 28px 11px rgb(0 0 0/.01),0 44px 12px rgb(0 0 0/0);
  --ease-curtain:cubic-bezier(.65,.01,.05,.99);
}
h1,h2{font-family:"Inter Variable",Inter,sans-serif;font-variation-settings:"opsz" 32,"wght" 600;color:var(--ink)}
h1{font-size:56px;line-height:1.15;letter-spacing:-.03em}
h2{font-size:40px;line-height:1.2;letter-spacing:-.55px}
.hero-sub{font:400 18px/25.2px Inter;letter-spacing:-.36px;color:var(--body)}

/* glossy blue button (CSS-only approximation of the PNG fill) */
.btn-gloss{display:inline-flex;gap:8px;align-items:center;padding:10px 20px;border-radius:12px;color:#fff;
  font:600 16px/24px Inter;letter-spacing:-.13px;
  background:linear-gradient(180deg,#7CC3FB 0%,#4A9DF4 55%,#3B87EE 100%);
  box-shadow:inset 4px 4px 4px rgb(19 26 228/.10),inset -3px -3px 4px rgb(191 229 251/.40),20px 20px 24px rgb(148 172 243/.40);
  transition:filter .2s}
.btn-gloss:hover{filter:brightness(.92)}
/* white neumorphic-ring button */
.btn-ring{padding:10px 20px;border-radius:12px;background:#fff;color:var(--ink);font:600 16px/16px Inter;letter-spacing:-.32px;
  box-shadow:0 5.25px 5.25px rgb(21 30 58/.04),0 0 0 1.31px rgb(197 204 227/.45),inset 0 -1.31px 1px rgb(242 243 248/.48);transition:filter .2s}
.btn-ring:hover{filter:brightness(.97)}

/* bento card with hairline border, panel with fade */
.card{background:#fff;border-radius:20px;box-shadow:inset 0 0 0 1px var(--line)}
.panel{border-radius:40px;background:linear-gradient(#fff 53%,#F6FAFF 100%)}
.section-wash{background:linear-gradient(#fff 0%,var(--wash) 10%,var(--wash) 89%,#fff 100%)}

/* glass pill */
.glass-pill{padding:6px 12px;border-radius:1111px;background:rgb(255 255 255/.6);border:1px solid rgb(255 255 255/.38);
  backdrop-filter:blur(20px);box-shadow:inset 0 0 4px 2px #fff}

/* glossy app-icon tile (CSS approximation) */
.app-icon{width:96px;aspect-ratio:1;border-radius:26px;
  background:radial-gradient(120% 90% at 25% 15%,#BFE6FF 0%,#4FB2FF 40%,#1E7BF0 100%);
  box-shadow:inset 0 0 6px 3.8px rgb(255 255 255/.85),0 3.8px 16px -1.6px rgb(37 102 207/.10),0 47.7px 10.7px -6.3px rgb(49 110 207/.02),0 18px 40px rgb(66 173 252/.35)}

/* testimonial grey frame + stripe featured card */
.t-frame{background:#EDEFF3;border-radius:32px;padding:6px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.t-card{background:#fff;border-radius:24px;padding:32px}
.t-card--feat{background:repeating-linear-gradient(90deg,#CDEFFF 0 44px,#E9F8FF 44px 88px),#E9F8FF}

/* pricing card with frosted rim */
.price-card{border-radius:28px;border:6px solid rgb(255 255 255/.72);background:#fff;box-shadow:var(--sh-stack)}

/* text-selection highlight with caret handles (checkout hero) */
.sel{position:relative;color:var(--accent);background:rgb(66 173 252/.10);padding:0 .15em}
.sel::before,.sel::after{content:"";position:absolute;width:2px;height:1.1em;background:var(--accent-2)}
.sel::before{left:-6px;top:.05em} .sel::after{right:-6px;bottom:.05em}
/* dots via radial-gradient on the same pseudo or extra spans: 12px circles at the top of ::before and the bottom of ::after */

/* word blur-in + curtain preloader */
.word{display:inline-block;opacity:0;filter:blur(10px);transform:translateY(10px);
  animation:wordIn .5s cubic-bezier(.2,.7,.2,1) forwards}
.word:nth-child(2){animation-delay:.06s}
@keyframes wordIn{to{opacity:1;filter:blur(0);transform:none}}
.preloader{position:fixed;inset:0;z-index:9999;background:#fff;animation:curtain 1s var(--ease-curtain) forwards;animation-delay:var(--ready,2s)}
@keyframes curtain{to{transform:translateY(-101%)}}
.preloader__bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:#3BA3FC;transform-origin:left}

/* ticker */
.ticker{overflow:hidden;mask-image:linear-gradient(to right,transparent,#000 12.5%,#000 87.5%,transparent)}
.ticker ul{display:flex;width:max-content;animation:tick 37.1s linear infinite}
@keyframes tick{to{transform:translateX(-2968px)}}  /* = width of one logo set; ~80px/s */

/* braces typewriter accent */
.brace{color:var(--accent)} .brace .typed{border-right:2px solid transparent}
```

## Inner page checked: `/checkout` (product page, distinctly designed)
- The nav logo swaps to "apptics **checkout**" (product sub-brand).
- **Hero:** H1 line 2 uses the **selection-highlight** trick with caret handles. A big analytics dashboard card (white, radius ~20, sidebar of line icons, 6 KPI tiles, line and bar charts in sky blue with gradient fills) sits on an **aurora of cyan/sky blurred blobs** with sparkle dots. Floating frosted Shopify notification cards are tilted and partly blurred (depth of field), with big faint 3D "$" glyphs.
- **Pill eyebrows** above each H2 ("Getting started", "Features", "Winning Brands", "Calculator"). The H2 pattern is a slate line plus a blue line ("Transform Your eCom Store Into a / **Subscription Powerhouse**").
- **Bento of glass cards:** a mix of white cards and **saturated cyan→blue gradient cards with white text and sparkles** (e.g. "Checkout Without Limits", "Own Your Subscribers"). Mini UIs inside: express-checkout button, "+ Add item" with a cursor, a subscriber profile card with a "$49.99/month" active-subscription chip, a browser-chrome analytics card.
- **Feature tabs:** a left list (active item blue with ✓ bullets, others plain slate rows) with a right preview (checkout form mock: payment method radios, Shop Pay, PayPal, Apple Pay, glossy "Pay $79.00").
- **Brand carousel:** an arc/fan of tilted product-photo cards rotating around a centre, "$500M" stat with caption, round arrow buttons and a glossy CTA.
- **3-step onboarding:** 3 glossy illustrated tiles linked by dashed connectors, numbered titles "1. Connect your Business".
- **Comparison table:** the "apptics" column is a highlighted pale-blue vertical band with blue check-circle icons. The "Others" column has plain ✓/✕.
- **ROI calculator:** input cards (radius 12, labels 12px, values, coloured icon chips at the right), a blue slider/progress, "With Apptics" vs "Without Apptics" year tiles in a lavender-tinted frame, and a CTA strip with a glossy "Request Demo".
- Pricing, FAQ, Follow, CTA and footer are reused from the home page.
