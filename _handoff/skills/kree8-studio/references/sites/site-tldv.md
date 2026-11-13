# tldv.io: kree8 design dissection

Captured 2026-10-28 with headless Chrome at 1440×900 and 390×844. Sources: computed styles, stylesheets (CSS custom properties, @keyframes, :hover rules), WAAPI timings sampled over time, and viewport frames. Frames and JSON are in `tools/out/tldv-*` (`tldv-clean` and `tldv-clean-m` have the cookie banner hidden; `tldv-motion` has load, hover and reveal frames; `tldv-chain`, `tldv-probe` and `tldv-hero` have component styles).

**In one line:** a light, airy periwinkle-and-lilac SaaS page. It has a navy type system, one saturated electric-blue CTA colour (#1D1DFF), and two-tone headings where an accent phrase is set in soft violet (#8585FF). Product UIs sit in very large-radius pastel gradient "trays". Motion is mostly short fade-ups. The hero headline does a blend-mode trick against a gradient photo background.

---

## 1. Stack and loading
- **Framework:** Gatsby (`webpack-runtime`, `framework`, `app` bundles, `gatsby-image-wrapper`, AVIF images with base64 blur-up placeholders that fade in over `opacity .5s linear`/`.25s linear`).
- **CSS:** Tailwind v4 (`--tw-*` vars, `color-mix(in oklab…)`, `bg-linear-to-r`) with shadcn/ui tokens in `:root` (oklch `--background`, `--primary`, `--ring` …). Brand tokens sit on top of those (listed in section 2).
- **Motion:** no GSAP, Lenis, Framer Motion globals, Lottie or Three. Load-in uses CSS `@keyframes hero-fade-in`. Scroll reveals use JS-driven inline styles (opacity/transform/filter, framer-motion-like, about 102 elements start at `opacity:0`). `tw-animate-css` provides `animate-in fade-in`. Hero prompt and marquee use CSS keyframes.
- **Smooth scroll:** none (native scrolling).
- **Fonts:** **Work Sans** 400/500/600/700, self-hosted woff2 under `/static/work-sans-latin(-ext)-{w}-normal-*.woff2`, `font-display: swap`. A tiny base64 subset is inlined per weight so the first paint has no FOUT. Stack: `"Work Sans", ui-sans-serif, system-ui, sans-serif`. `--font-geist-mono` falls back to `ui-monospace`.
- **Icons:** lucide (24 viewBox, `stroke-width:2`, `stroke: currentColor`, rendered at 16px `size-4`). Brand logos are SVG files. The security badges are custom navy line-and-star illustrations.
- **Third-party:** CookieYes banner (a navy `#000082` full-width rounded card with outlined white buttons), GTM.

## 2. Colour system (all measured)
| Token / value | Role |
|---|---|
| `--brand-400` **#1D1DFF** | Primary CTA fill, logo wordmark, icon buttons (sparkle and arrow), focus ring colour |
| `--brand-500` **#000082** | Headings (H2/H3), nav links, secondary button text, FAQ questions |
| `--base-600` **#000852** | Hero H1 colour, hero lead text, card titles in the hero |
| `--base-500` **#5A5D8D** | Body / paragraph text (muted indigo-grey) |
| `--base-400` **#B0AED0** | Meta text (dates), placeholder lines |
| **#8585FF** (rgb 133,133,255) | **Accent phrase in headings**, role chip fill ("SALES MANAGER"), carousel active dot |
| `--light-200` **#F6F5FA** | Prompt input inner field, subtle fills |
| **#FAFAFF** | Accordion / FAQ item background |
| `--border-subtle` **#EDECF4** | 1px borders on pills, cards and accordions (the most common border) |
| **#E3E2ED** | 3px border on the outlined "Check impact" button |
| **#FBFAFF** | 3px outer "double-border" ring around accordion groups (radius 32) |
| `--gradient-start` **#4F4FD4** → `--gradient-end` **#DC62E3** | Gradient text in the hero AI prompt (typewriter), caret colour = end colour |
| teal-700 → emerald-400 (`oklch(.511 .096 186)` → `oklch(.765 .177 163)`) | "No bot required" success pill |
| **#010131** | Footer background (deep navy). Footer links `rgba(255,255,255,.58)` → white on hover |
| `--marketing-hero-overlay-*` #010138 / #0F1B52 / #000852 | Dark hero overlays (defined, used on other templates) |
| Dropdown tints `#F4F4FF` / `#F7FFFD` / `#EEEDFF`, title #000082, desc #9B98D3 | Mega-menu panels |

**Backgrounds:** almost every section is **white**. Colour comes from:
- **Hero:** full-bleed raster `bg-tldv.avif` (1440×829). It is a soft diagonal light-sweep of periwinkle, lilac and pink with subtle grain. Sampled pixels: #D3E1FE, #FFE8FE (top-right pink), #B4CEFF, #D3D6FF. A `linear-gradient(transparent, white/5% 50%, white/30%)` wash sits over it. The section has `border-radius: 0 0 80px 80px` (2rem phone, 4rem sm, 5rem lg) and pulls under the sticky header with `-mt-[72px] pt-[72px]`.
- **Product "trays":** the big rounded panels holding UI screenshots use pastel gradients, e.g. `linear-gradient(135deg,#F7FBFF 0%,#F0F0FF 50%,#E8E8FF 100%)` (radius 60) and `linear-gradient(75.21deg,#F1E7FF 0%,#F0FAFD 100%)` (radius 56). Others fade white → lavender (#E9E1FF) toward one corner.
- **Glows:** `radial-gradient(rgba(133,133,255,.5) 0%, transparent 70%)` blobs blurred `64px`/`120px`. Also `radial-gradient(circle at 30% 35%, rgba(197,212,255,.9), rgba(223,209,251,.5) 55%, transparent 80%)` and pink/lilac variants behind the prompt-examples and security sections.
- **Meeting-card thumbnails:** photos with `linear-gradient(135deg, rgba(29,29,255,.15), rgba(220,98,227,.10))` and `mix-blend-mode: overlay`, which tints every face blue to pink.
- **Dark only in the footer** (#010131). There are no dark sections in the body.

**Shadows (navy-tinted, never black):**
- `--shadow-card: 0 4.55px 18.2px #0008520d`
- `0 4px 16px rgba(0,8,82,.10)` (most common), `0 2px 8px rgba(0,8,82,.06)`, `0 1.5px 4px rgba(0,8,82,.08)`
- `--shadow-marketing-sm/md/lg: 0 2px 20px #00085208 / 0 5px 20px #0008520d / 0 5px 30px #0008521a`
- Floating glass cards: `0 15px 45px rgba(47,35,146,.18)`. Bottom CTA card: `0 20px 60px rgba(0,0,130,.08)`
- Prompt bar: `0 8.33px 33.3px .33px rgba(22,19,53,.082), 0 1.34px 5.34px rgba(106,92,255,.024)`
- Mega-menu: `--shadow-dropdown: 0 4px 148px #9492ff69` (huge lavender bloom)

## 3. Typography
Family: **Work Sans** everywhere. Tracking is negative almost everywhere (-0.2 to -2px) and gives the tight, friendly-geometric look.

| Role | Desktop | Phone (390) |
|---|---|---|
| Hero H1 | 64px / 1.1 (70.4px), **700**, ls **-2px**, `text-[clamp(36px,5.5vw,64px)]`, colour #000852, centred, 2 lines | `clamp(28px,7.6vw,36px)` → 29.6px / 1.5, ls -1.1px |
| Section H2 | **40.51px / 49.83px, 600, ls -2.0255px** (≈-0.05em), #000082 + #8585FF accent span | 28px / 34.4px, same tracking |
| H2 (alt, split layouts) | 39px / 46.41px, 600, ls -1.12px | 28px / 33.3px |
| CTA-card H2 | 33px / 39.6px, 600, ls -0.64px | 24px |
| Testimonial quote | ≈36–43px, 600, #000082, centred, curly quotes | 24px |
| H3 sub-headline | 21px / 25.2px, 600, ls -1.12px, #000082 | — |
| Lead paragraph (hero) | 20px / 30px, 400, ls **-1.2px**, #000852 | 16px |
| Body | 16px / 25.6px, 400, ls -0.64px, #5A5D8D. Also 15px/21px and 17px/26px (prompt cards) | 14–15px |
| Nav link | 14px / 22px, 400, ls -0.21px, #000082, padding 0 4px, radius 6 | in drawer |
| Button (hero) | 18px / 25.5px, 600 | 16px |
| Button (section) | 15px / 22.5px, 600, or 19px / 28.5px, 600, ls -0.64px | 15px |
| Nav buttons | 14–15px / 18px, 600 | 13px / 18px |
| Accordion title | 18px / 25.6px, 600, ls -0.4px | 16px |
| FAQ question | 22px / 25.08px, 600, ls -0.8px | 16px / 2 lines |
| Card title (hero meetings) | 13.06px / 18.3px, 600, ls -0.2px, #000852 | 11px |
| Meta / date | 10.45px / 13.9px, 500, #B0AED0 | — |
| Eyebrow / chip (caps) | 9–11px, 600, **uppercase**, ls 1.6–2.2px (≈0.18–0.2em), e.g. "SALES MANAGER" 11px/16px ls 2.2px, white on #8585FF, radius 9 | — |
| Badge labels | 10px / 15px, 600–700, uppercase, ls 0.25–1.5px | — |
| Footer column head | 16px / 16px, 600, white, ls -0.64px | — |
| Footer link | 14px / 14px, 400, ls -0.64px, white 58% | — |
| Footer micro caps | 10px, 600, white 59% ("INTEGRATES WITH 6000+ TOOLS") | — |

**Two-tone headings (signature).** Every H2 is navy #000082 with one phrase in **#8585FF** (same size and weight). The accent can sit at the start ("**Never take meeting notes again** – this AI…"), in the middle ("Get **AI aggregated insights** from…") or at the end ("…kept **private and secure**"). It is never a gradient, just a flat light violet. Copy uses " – " dashes to split a headline into a benefit and an explanation.

## 4. Layout
- **Containers:** `max-w-[1200px] px-4 sm:px-6` for most sections (content 1152). Later sections use `max-w-[1280px]` (content 1232). The header is `max-w-[1392px] px-6`. The footer inner is 1280 with `lg:px-[80px]`.
- **Section rhythm:** `py-12 sm:py-16 lg:py-24` (96px desktop) or `lg:py-20` (80px). Sections stack with no visible dividers, separated only by whitespace and the colour of the rounded trays.
- **Split sections:** text column fixed (`lg:w-[360px]`, `lg:w-[384px]`, `lg:max-w-[340px]`). The media tray (radius 48–60) takes the rest, `gap-12`. They alternate between text-left/media-right and a centred headline with a full-width media tray below.
- **Tray padding:** 59–110px inside (e.g. "Office life" tray `padding 109px 100px`, CTA card `56px 110px`).
- **Phone:** everything stacks and centres. Trays drop to radius 32. The hero meeting cards become a horizontally overlapping, scroll-snapped fan (cards partially stacked). The "AI Prompt Examples" section is **hidden on phone** (`hidden md:block`). The bottom CTA card loses its radius (`rounded-none sm:rounded-[48px]`). The footer becomes a single column.

## 5. Sections in order (home)
1. **Sticky header** (72px). Transparent over the hero, switches to `bg-white` after scrolling (`transition-colors 200ms`). No blur, border or shadow. From left: logo wordmark "tl;dv" (brand-400, about 32px bold), then nav links with lucide chevrons. Right: "Login" text link, a **white outlined button** (1px #EBEBEB oklch .922, radius 16, 48px tall, 600 14px, navy text, shadow-xs) and a **solid #1D1DFF button** (radius 16, 48px, white 15px/600, padding 8px 24px). Phone: logo, Login, a compact outlined "Book a Demo" (40px, radius 12) and a hamburger.
2. **Hero** (min-h-screen, rounded bottom 80px). Centred 2-line H1 with the blend-mode treatment (section 8). Lead paragraph 20px max-w 750. Two 48px buttons: primary blue `padding 20px 40px`, radius 16, shadow-md; secondary white with 1px border. Then a **trust row**: a frosted pill (`bg white/70`, 1px #EDECF4, `backdrop-blur 8px`, full radius, padding 8px 16px) holding G2 logo, 5 coral #FF492C stars, "4.7 (450)", divider, "2M+ USERS", shield icon "GDPR & SOC2". Next to it a **teal→emerald gradient pill** with a ✅ emoji and white 12px/700 caps text "NO BOT REQUIRED". Then a row of **5 meeting cards** (219×163, white, radius 8, top image 91px tall with blue-pink overlay, a #1D1DFF checkbox top-left, 2 integration app badges top-right in white rounded squares, title 13px/600, date 10px #B0AED0). Then a **full-width AI prompt bar**: white card, radius 17.3, 1px #EDECF4, glow shadow, inner field #F6F5FA radius 8.7, sparkle icon, gradient typewriter text, round #1D1DFF send button with a white up-arrow. Under that: a frosted quote pill ("…" + ANTHROPIC wordmark in brand blue) | "AS SEEN IN" caps 10px | greyed press logos.
3. **Logo marquee:** centred H2 "trusted by over **2+ million** worldwide", then a grey/lavender-tinted logo strip, 30s linear infinite loop, gap 36.68px, with 96px white→transparent fades on both edges (absolute gradient divs, not masks).
4. **Feature: AI notes** (split). H2 with the accent first, 2 paragraphs 15px, solid blue button "More on …" (radius 16, 48px, `padding 8px 32px`). Right: a tray (radius 48, lavender gradient fading white to the left, with a thin 1px vertical line on its left edge) holding a product screenshot with a floating dropdown and black arrow cursor.
5. **Feature: CRM/integrations** (centred). H2, 3 centred paragraphs, CTA. Then a 1152-wide tray (radius 48, white→lavender bottom) with **two rows of integration app tiles** (72px white rounded-2xl tiles with a soft shadow) behind a central glass card ("Opportunity" CRM record with violet "SYNCED" chips). The record is a frosted white card, 2px white/80 border, with the Salesforce icon in its own floating tile. Rows fade at the sides.
6. **Feature: AI reports** (split, media right bleeding off the container). Filter chips (white pills, "Client: **Atlassian** ✓"), a row of portrait cards with checkboxes, and an overlapping white search bar with a blue sparkle button.
7. **AI prompt examples** (desktop only). An empty-looking lavender cloud background (radial blur blobs) with **5 scattered glass prompt cards** of different widths (`w-[clamp(280px,35vw,430px)]` etc.). Each has a coloured caps role chip above (fills #8585FF, #CA9BEF, #5A5D8D, #A7CBDA, #B5C2DD), a frosted card (`linear-gradient(white/95, white/60)`, 1px white/90, `backdrop-blur 40px`, radius 18, padding 20, shadow `0 15px 45px rgba(47,35,146,.18)`), 17px #5A5D8D text and a 48px #1D1DFF rounded-square sparkle button. The card sizes shrink with apparent depth.
8. **Security** (centred, lavender radial cloud background). H2 with accent, H3 21px, 2 paragraphs, then **6 badge tiles** (144px rounded-[32px] squares, white→white/40 gradient, 1px white, soft lavender shadow) with navy line illustrations (shield, EU stars, lock) and 13px/700 caps navy labels under them. The last tile wraps centred. CTA.
9. **Testimonial** (centred, white). Customer logo in #8585FF, big quote 36–43px/600 navy, avatar (60px circle, 4px white ring and shadow), name and role 17.6px #5A5D8D.
10. **Sales coaching** (centred). H2 with the accent in the middle, 4 centred paragraphs, CTA (19px). Full-width tray (radius 48, lavender gradient sides) with a dashboard screenshot.
11. **Mini CTA card:** `linear-gradient(75.21deg,#F1E7FF,#F0FAFD)` radius 56, padding 60. H2 33px two-tone. **Outlined button** (white, 3px #E3E2ED, radius 16, #5A5D8D 15px/600 text, hover border #D0CFE0). Right: an angled ROI screenshot with 3D gold coins and blurred lavender "X" shapes.
12. **Languages** (split, text left). H2 with the accent at the end, 3 paragraphs. **Accordion** inside a 3px #FBFAFF ring with radius 32 and padding 3px: items 48px tall, #FAFAFF, 1px #EDECF4, radius 16, chevron, 18px/600 navy title, gap 30px. Right tray: a video-call portrait with a red rec dot "15:30" timer, 3 app tiles (Teams, Meet, Zoom), a transcript card, and a strip of flag tiles.
13. **"Take Jack's" video:** tray `#F7FBFF→#E8E8FF` radius 60. Left: a 650px video thumbnail with an 8px white border, radius ~40, and a white circular play button. Right: H2 with the accent at the end, body, and an award lockup (laurel SVGs + gold "P" medal + "Golden Kitty Award / Product Hunt").
14. **Social / "Office life":** same tray. Left: H2, body, 5 round white 50px social buttons (navy glyphs). Right: a vertical-video carousel (206×357 rounded-[20px] cards with TikTok-style captions, view counts, round white arrow buttons and dot pagination, active dot #8585FF).
15. **FAQ:** centred H2. Native `<details>`: #FAFAFF, 1px #EDECF4, radius 16, summary padding 29px 21px, chevron, 22px/600 navy. All items sit inside a 3px #FBFAFF / radius 32 ring.
16. **CTA band + footer.** A white card (radius 48, padding 56px 110px, shadow `0 20px 60px rgba(0,0,130,.08)`) is centred and **straddles the white/navy boundary** (`sm:absolute top-0 -translate-y-1/2`). It holds "Get started with **tl;dv**" (39px, accent #8585FF) and a blue button. The footer is #010131 with `pt-[120px]` and a faint violet radial glow near the top centre. Logo white. Social count chips (`white/10` pills, 12px). Three G2 shield badges. "INTEGRATES WITH 6000+ TOOLS" with mini colour logos. 5 link columns. A 2px `white/6%` divider. "Made in 🇩🇪 and in the 🌎". A row of laurel-wreath award lockups.
17. **Floating language switcher** (fixed bottom-right): white pill with flag, "English" and chevron, shadow `0 10px 40px rgba(0,0,0,.08)`.

## 6. Components (exact)
**Primary button**
```
bg #1D1DFF; color #fff; font 600 15–18px Work Sans; height 48px; padding 8px 32px (hero 20px 40px);
border-radius 16px; box-shadow 0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1) (hero: shadow-md);
transition all .15s cubic-bezier(.4,0,.2,1);
hover: opacity .9 or bg color-mix(#1D1DFF 90%, transparent); hero hover shadow → 0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)
focus-visible: ring 3px var(--ring)/50
```
**Secondary button:** white, 1px #EBEBEB (oklch .922), navy #000082 text, 600, radius 16, shadow-xs `0 1px 2px rgba(0,0,0,.05)`. Hover bg oklch(.97).
**Outlined "soft" button:** white, **3px #E3E2ED** border, #5A5D8D text, radius 16, 48px. Hover border #D0CFE0.
**Nav CTA hover:** bg `oklab(#1D1DFF / .9)`.
**Pills:** full radius (`3.35544e+07px`). Frosted: `bg white/40–70; 1px white/60 or #EDECF4; backdrop-filter blur(8–12px); padding 8px 16px; shadow 0 2px 10px rgba(0,0,0,.02)`.
**Role chip:** `11px/16px 600 uppercase ls 2.2px; white text; padding 8px 12px; radius 9px; bg #8585FF` (and other pastels).
**Meeting card:** 219×163, white, radius 8, `transition all .3s`. Top image `rounded-t-[6.965px]` with overlay blend. Hover flips it to a "MEETING SUMMARY" backside (`animate-in fade-in .2s`, absolute inset white card, padding 16, list of #8585FF bullets, "Read full summary →" link). A custom slim scrollbar thumb #D9D8E5 on hover.
**Glass prompt card:** see section 5, item 7.
**Accordion item:** section 5, item 12. **FAQ details:** section 5, item 15.
**Icon tiles (integrations):** ~72px squares, radius ~20, white with a white/60 border, `0 4px 16px rgba(0,8,82,.1)`.
**Badge tile (security):** 144px, radius 32, white→white/40 vertical gradient, 1px white, faint lavender shadow.
**Avatar:** circle with a 4–6px white border (`border 6px solid #fff` / `7px solid #fff` seen) plus shadow.
**Carousel controls:** 32px white circles, navy chevrons, shadow-sm. Dots 8px, inactive white, active #8585FF.
**Cookie banner:** full-width bottom card bg #000082, radius ~24, white text, 3 outlined white buttons (2px white, radius 12).
**Dividers:** essentially none in the body. Footer uses 2px white/6%. The trust pill uses 1px vertical rules.

## 7. Motion (verified by sampling)
| What | Trigger | Values |
|---|---|---|
| Hero entrance (`hero-fade-in`) | load | `opacity 0→1, translateY(20px→0)`, **0.4s `cubic-bezier(.25,.46,.45,.94)`**, `both`. Stagger by `animation-delay`: H1 layers 0ms, lead ~0.1s, CTAs ~0.1–0.2s, trust row **0.2s**, cards/prompt/quote row **0.4s**. Sampled: at t≈0 headline .45 opacity / 11px; all at rest by ~550ms |
| Section scroll reveals | enter viewport | Blocks start `opacity:0; transform: translateY(24px)` (FAQ 20px) and ease to rest (JS inline styles). Split sections reveal the text column and tray separately |
| Prompt-card reveal | enter viewport | Each card from **`opacity 0; filter: blur(8px); transform: scale(.95) translateY(36px)`** to clear. About **350–400ms each, ~150ms stagger** (sampled: card1 .14→.82→1 at 100/250/400ms; card5 finishes ~1s later). Ease-out |
| Variant reveal | viewport | `scale(.9) translateY(20px)` → rest (6 elements), `scale(.94) translateY(24px)` (1) |
| AI prompt bar glow | load +1s | `glow-pulse 2s ease-in-out 1s, 2 iterations`: shadow → `0 0 0 2px rgba(106,92,255,.1), 0 8px 32px rgba(106,92,255,.15)` and back |
| Hero typewriter | loop | Gradient-text textarea types and deletes example queries (e.g. "Catch me up on all meetings I missed last", "why are we losing deals recently?", "Score Mark's disco…"). Caret uses the gradient end colour. `blink-cursor` keyframes 0–49% on / 50–100% off |
| Meeting-card hover | hover | Backside summary `fade-in .2s`. Card `transition all .3s` |
| Logo marquee | loop | `marquee 30s linear infinite`, `translate(0 → -33.333%)` over 3 duplicated sets (2623px track) |
| Header | scroll | `bg-transparent → bg-white`, 200ms colour transition |
| Buttons / links | hover | Tailwind defaults 150–200ms `cubic-bezier(.4,0,.2,1)`. Opacity .8–.9, colour shifts. Group-hover `scale-105`, link arrow `translate-x-0.5` |
| Chevrons | open | `transition-transform 200ms` rotate |
| Image placeholders | load | Blur-up base64 to AVIF `opacity .5s linear` |
| Defined but not seen running at 1440 | — | `ai-float-one…four` (translate ±6–18px, rotate ±0.6–1.2°, gentle drift), `ai-gradient-breathe(-alt)` (translate 14–18px, scale 1.02–1.05), `pulse-border` (0→6px ring of rgba(29,29,255,.5)). These are float loops for the prompt cards and blobs (`lg:` prefixed) |

Keyframes text:
```
@keyframes hero-fade-in { 0% { opacity:0; transform:translateY(20px) } 100% { opacity:1; transform:translateY(0) } }
@keyframes glow-pulse { 0%,100% { box-shadow: var(--shadow-ask) } 50% { box-shadow: 0 0 0 2px rgba(106,92,255,.1), 0 8px 32px rgba(106,92,255,.15) } }
@keyframes marquee { from { transform:translate(0) } to { transform:translate(-33.333%) } }
@keyframes ai-float-one { 0%{transform:translate(0) rotate(0)} 40%{transform:translate(-12px,-18px) rotate(-1.2deg)} 70%{transform:translate(8px,-10px) rotate(.8deg)} 100%{transform:translate(0) rotate(0)} }
@keyframes ai-gradient-breathe { 0%{transform:translate(0) scale(1)} 50%{transform:translate(14px,-18px) scale(1.05)} 100%{transform:translate(0) scale(1)} }
@keyframes pulse-border { 0%{box-shadow:0 0 0 0 rgba(29,29,255,.5)} 100%{box-shadow:0 0 0 6px rgba(29,29,255,0)} }
```

## 8. Nooks and crannies
- **Blend-mode hero headline.** The visible H1 is two absolutely stacked copies of the same text over the gradient photo. Layer A is `color:#000852; mix-blend-mode: color-burn`. Layer B is `color:#000852; mix-blend-mode: multiply; opacity:.7`. A third invisible copy (`opacity-0`) sizes the box, and the real `<h1>` is `md:sr-only` for SEO. Where the background turns pink or violet (top-right "built", around "Team"), the letters pick up a purple/magenta tint and the type looks inked into the backdrop. The phone H1 uses one multiply layer at opacity .78.
- Meeting thumbnails use a blue→pink 135° overlay with `mix-blend-mode: overlay`, so all photos share one tint.
- A 1px thin vertical rule at the left edge of some trays (a tray border visible on one side only).
- Custom scrollbar on the card backsides (`.card-backside-scroll` thumb #D9D8E5 on hover).
- Focus rings: 3px `ring/50` (shadcn). Footer uses `ring-white/30` with offset colour #010131.
- `cursor-grab` on carousels. No custom cursor or selection colour.
- Favicon `/faviconV2.png`. Emoji in UI copy (✅ inside the success pill, 🇩🇪 🌎 in the footer, 🍪 in the cookie title).
- Arrow cursors drawn into screenshots (black pointer) suggest interaction.
- **Copy tone:** informal and cheeky ("Take Jack's.", "smashing this quarter!", "All work and no play…"). Headline formula: benefit claim + " – " + product noun ("…this AI note taker does it for you"), SEO-heavy (repeats "AI notetaker"). The brand name sits inside H2s with the accent colour.

## 9. Copyable recipes
```css
:root{
  --brand:#1D1DFF; --ink:#000082; --ink-deep:#000852; --muted:#5A5D8D; --meta:#B0AED0;
  --accent:#8585FF; --line:#EDECF4; --tint:#FAFAFF; --footer:#010131;
  --sh-card:0 4px 16px rgba(0,8,82,.10); --sh-glass:0 15px 45px rgba(47,35,146,.18);
  --ease-ui:cubic-bezier(.4,0,.2,1); --ease-in-hero:cubic-bezier(.25,.46,.45,.94);
  font-family:"Work Sans",ui-sans-serif,system-ui,sans-serif;
}
/* two-tone section heading */
.h2{font:600 40.5px/1.23 "Work Sans";letter-spacing:-.05em;color:var(--ink)}
.h2 em{font-style:normal;color:var(--accent)}

/* blend-mode hero headline over a gradient image */
.hero{position:relative;isolation:isolate;border-radius:0 0 80px 80px;overflow:hidden;
  background:url(hero-sweep.avif) center/cover}
.hero h1{position:relative;display:inline-block;font:700 clamp(36px,5.5vw,64px)/1.1 "Work Sans";letter-spacing:-2px}
.hero h1 .ghost{opacity:0}                         /* sizes the box */
.hero h1 .burn,.hero h1 .mult{position:absolute;inset:0;color:#000852}
.hero h1 .burn{mix-blend-mode:color-burn}
.hero h1 .mult{mix-blend-mode:multiply;opacity:.7}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;height:48px;padding:8px 32px;border-radius:16px;
  font:600 15px/1.5 "Work Sans";transition:all .15s var(--ease-ui)}
.btn-primary{background:var(--brand);color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1)}
.btn-primary:hover{background:color-mix(in oklab,var(--brand) 90%,transparent)}
.btn-ghost{background:#fff;color:var(--ink);border:1px solid #EBEBEB;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.btn-soft{background:#fff;color:var(--muted);border:3px solid #E3E2ED}
.btn-soft:hover{border-color:#D0CFE0}

/* frosted trust pill + success pill */
.pill{display:inline-flex;gap:12px;align-items:center;padding:8px 16px;border-radius:999px;
  background:rgb(255 255 255/.7);border:1px solid var(--line);backdrop-filter:blur(8px)}
.pill-ok{background:linear-gradient(to right,#0F766E,#34D399);color:#fff;font:700 12px/16px "Work Sans";text-transform:uppercase}

/* glass prompt card + caps role chip */
.role{display:inline-flex;padding:8px 12px;border-radius:9px;background:var(--accent);color:#fff;
  font:600 11px/16px "Work Sans";letter-spacing:.2em;text-transform:uppercase}
.glass{padding:20px;border-radius:18px;border:1px solid rgb(255 255 255/.9);
  background:linear-gradient(rgb(255 255 255/.95),rgb(255 255 255/.6));backdrop-filter:blur(40px);box-shadow:var(--sh-glass)}

/* pastel media tray */
.tray{border-radius:60px;padding:100px;background:linear-gradient(135deg,#F7FBFF 0%,#F0F0FF 50%,#E8E8FF 100%)}
.tray--cta{border-radius:56px;background:linear-gradient(75.21deg,#F1E7FF 0%,#F0FAFD 100%)}

/* double-ring accordion */
.acc-group{border:3px solid #FBFAFF;border-radius:32px;padding:3px}
.acc{background:var(--tint);border:1px solid var(--line);border-radius:16px;padding:0 20px;height:48px;
  font:600 18px/25.6px "Work Sans";letter-spacing:-.4px;color:var(--ink)}

/* gradient typewriter text */
.ai-text{background:linear-gradient(90deg,#4F4FD4,#DC62E3);-webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;caret-color:#DC62E3;font-weight:500}

/* entrance + reveal */
@keyframes rise{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.rise{animation:rise .4s var(--ease-in-hero) both}
.reveal-blur{opacity:0;filter:blur(8px);transform:translateY(36px) scale(.95);
  transition:opacity .4s ease-out,filter .4s ease-out,transform .4s ease-out}
.reveal-blur.in{opacity:1;filter:none;transform:none}

/* marquee with white edge fades */
.marquee{position:relative;overflow:hidden}
.marquee::before,.marquee::after{content:"";position:absolute;top:0;bottom:0;width:96px;z-index:1}
.marquee::before{left:0;background:linear-gradient(to right,#fff,transparent)}
.marquee::after{right:0;background:linear-gradient(to left,#fff,transparent)}
.marquee__track{display:flex;gap:36.68px;animation:marquee 30s linear infinite}

/* CTA card straddling the footer edge */
.footer{background:#010131;padding-top:120px;position:relative}
.cta-card{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);background:#fff;border-radius:48px;
  padding:56px 110px;box-shadow:0 20px 60px rgba(0,0,130,.08)}
```

## Inner page checked
`/pricing/` (captured in `out/tldv-pricing`) is a utilitarian app-style page. It has a centred 600-weight H2, a Monthly/Annually segmented toggle with a green "UP TO 50% OFF" chip, and 4 white plan cards (1px #EDECF4, radius ~12). The "Business" card has a lavender tint and a "POPULAR" #8585FF chip. Prices are in large bold type, with one solid #1D1DFF CTA and outlined CTAs elsewhere, dense bullet lists and a geo parity-pricing green top banner. Nothing new stylistically beyond the home tokens, so it is not dissected further.
