# cluely.com (kree8.studio): design-language dissection

Source: live site, 28 Oct 2026. Headless Chrome at 1440×900 and 390×844. Every value below comes from computed styles, stylesheet rules or captured frames. Raw data is in `tools/out/cluely-*` (`cluely-d`, `cluely-m`, `cluely-probe-*`, `cluely-tree*`, `cluely-rules`, `cluely-load`, `cluely-time`, `cluely-hover`, `cluely-pricing-*`).

**One-line read:** a calm, airy "Mac software" look. The hero is a painted sky-and-mountain illustration that fades into pure white. Below it sits a neutral white page made of periwinkle-grey "frosted" cards. All type is Geist, except one serif display H1 (EB Garamond). The only loud colour is a glossy, glassy blue CTA with noise grain. Motion is restrained: word-rise on load, a 20px fade-up when sections come into view, and small looping product micro-demos.

---

## 1. Stack and loading
- **Framework:** Next.js App Router (`/_next/static/...`), Tailwind v4 (`--tw-*` vars, `oklab()` colour-mix output), shadcn/Radix tokens in `:root` (`--background`, `--primary: 217 91% 60%`, `--radius: .375rem`), Radix Accordion (`accordion-down/up` keyframes), Sonner toasts, Vaul drawer.
- **Motion:** no GSAP, Lenis, Lottie, Three or Spline. Framer Motion style inline transforms (`opacity:0; transform: translateY(20px)` on in-view elements; 12 elements carry inline `will-change`/opacity styles). CSS keyframes cover the hero.
- **Smooth scroll:** only `html { scroll-behavior: smooth }`. No JS smooth scroller.
- **Fonts** (self-hosted via next/font, `font-display: swap`, unicode-range subsets):
  - **Geist** 400/500/600 for all UI and headings. Fallback stack: `ui-sans-serif, system-ui`.
  - **EB Garamond** 400/500, used only for the home hero H1.
  - **"forma"** (a third display sans) for the pricing-page H1 at 60px/60px w500.
  - `ui-monospace` 10px inside code mock-ups.
- **Media:** one `<video>` (hero meeting demo, `pro-res-vp9-chrome.webm`, muted, started by JS). Product screenshots are PNGs via `next/image`. 55 inline SVG icons.
- **Analytics/consent:** GTM, FB pixel, PostHog (`ph.cluely.com`), Delve cookie banner, Cloudflare beacon.
- **Favicon:** separate light and dark PNG sets (`/favicon/light/`, `/favicon/dark/`, 48 to 512px). `theme-color: #DDE2EE`.

## 2. Colour system
Neutral white base, a blue-grey ("periwinkle mist") secondary surface family, and one saturated blue for actions.

| Role | Value | Where |
|---|---|---|
| Page bg | `#FFFFFF` | body |
| Ink / headings | `#000` / `--foreground #040406` | FAQ, footer headings, stats |
| Heading gradient (signature) | `linear-gradient(to right in oklab, #19191D, #626275)` with `background-clip:text` | every section H2 (one variant ends at `#31343E`) |
| Strong body ink | `#2E3038` (rgb 46,48,56), "gray-20" | footer links, card `<strong>` lead-ins |
| Card body | `#5E616E` (94,97,110) | feature captions |
| Muted subcopy | `#8C929D` (140,146,157) | section subtitles, eyebrow |
| Muted 2 | `#777A88` (119,122,136) | copyright |
| Stat captions | `oklab(0.552 0.004 -0.015 / .7)` (≈ #6E7280 at 70%) | stats list |
| Navy card heading | `#263043` | light feature-card H3 |
| Compat label text | `#3D4150` | logo strip |
| **Periwinkle surface** (the card colour) | `radial-gradient(92.09% 126.39% at 50% 100%, #DDE2EE 58.91%, #BBC5DD 100%)` | all illustration cards, notes frame |
| Same at 40% (frosted) | `radial-gradient(92.09% 124.47% at 50% 99.24%, rgba(221,226,238,.4) 58.91%, rgba(187,197,221,.4) 100%)` | "assists" card |
| Footer / CTA band | `#DDE2EE`, reached by `linear-gradient(#fff, #DDE2EE 37.04%)` over 376px | bottom of page |
| Blue feature card | `radial-gradient(167.08% 140.48% at 79.5% 0%, rgba(255,255,255,.06), transparent), radial-gradient(120.74% 124.92% at 7.26% 100%, #497EE9 0%, #749CFF 100%)` | "listens" card |
| **Primary CTA blue** | `radial-gradient(114.65% 114.65% at 9.73% 17.27%, #1E82E0 0%, #1C38EA 100%)` plus a white overlay radial | "Get for Mac" |
| Secondary CTA blue (soft) | `radial-gradient(85.96% 85.96% at 9.73% 17.27%, #497EE9, #648BEC)`; hover `#144EC2 → #648BEC` | footer CTA |
| Send/play button | `linear-gradient(#0544A9, #022C70)` + 0.5px ring `#0C44A1` + inset highlight `#81B6FF` | product UI |
| Dark product UI glass | `rgba(24,23,28,.8)`, `rgba(24,23,28,.1)`, `oklab(0.257 0 -0.013 / .5)`; borders `rgba(155,155,155,.4)`, white 15–25% | mock overlays |
| Dark pill gradient | `linear-gradient(#2E3039, #272A31)` with inset top hairline `#AFB3C4 0 .7px` | "Hide" control bar |
| Status/accents | recording red `oklch(.704 .191 22.2)` (≈ #FB6467); "New" badge `oklch(.623 .214 259.8)` (≈ #3B82F6); operational green `#2CB463`; screen-share frame `#00FF26` 2px; transcript speaker cyan; footer-link hover `rgb(49,82,244)` | |
| Dividers | `oklab(.92 0 -.004 / .5)` 1px (stats); `#E2E3E9` (key caps); footer rule = 3px `linear-gradient(#E5E9F2, #D0D7E7)` | |
| Pricing card | `#F2F4F9` + neumorphic shadow (§6) | /pricing |
| Pricing dark button | `radial-gradient(84.32% 100% at 49.77% 0, #2E3038 46.14%, #1C1D22 100%)` | /pricing |
| Selection / focus | No custom `::selection`. Focus ring is `outline: 2px solid #0B0C0E; offset 2px`. Tailwind `--ring: 215 90% 81%` | |

**The painted backdrop.** The hero background is one wide illustration (`/images/pages/home/background.png`, @2x, @4x via `image-set`). It shows a blue gradient sky with soft cumulus, a crisp blue painted mountain on the left, a glowing white sun disc on the right horizon with a lens streak, and pale sea-of-cloud below. It is sized `max(100vw, 100rem) auto` and anchored `center top`. A radial white wash sits over it: `radial-gradient(87.76% 87.72% at 50% 9.2%, transparent 41.36%, #fff 71.93%)`. That wash dissolves the painting into the white page, so there is no hard section edge. Under 768px the painting is replaced by a flat radial: `radial-gradient(187.39% 86.87% at 50% 13.13%, #4A8FDD 23.39%, transparent 100%)`.

**Light/dark:** the whole page is light. Dark appears only inside product mock-ups (meeting window, AI overlay), never as a section background.

## 3. Typography
Geist everywhere except the hero H1. Tight negative tracking on everything 16px and up. Weight 500 is the "bold". 600 is rare (button labels, tiny UI labels).

| Role | Desktop | Phone |
|---|---|---|
| Hero H1 | **EB Garamond 80px / 76.8px (0.96), w500, ls −1px**, white, centered, max-w 560px, 2 lines | 56px / 53.76px |
| Hero sub (an `<h2>`) | Geist 19px / 26.6px (1.4), w500, ls −0.38px (−0.02em), white | 16px / 22.4px |
| Section H2 | Geist **56px / 70px (1.25), w500, ls −1.28px**, gradient text | 30px / 37.5px |
| Split-section H2 | 48px / 60px, w500, ls −1.28px | 30px |
| FAQ H2 | 40px / 50px, w500, ls −1.6px (−0.04em), solid black | 28px / 35px |
| Card H3 | 28px / 35px, w500, ls −0.5px | 26px / 32.5px |
| CTA H3 | 28px / 35px, w500, ls −1.12px (−0.04em) | 20px |
| Section subtitle | 18px / 29.25px (1.625), w400, `#8C929D`, max-w 600px | 16px / 26px |
| Card body | 18px / 27px, w400 | 15px / 22.5px |
| Feature caption | 20px / 27.5px, ls −0.5px, `#5E616E` with a `<strong>` lead-in in w500 `#2E3038` ("Doesn't join meetings." then the explanation) | |
| Stat number | 48px / 48px w400 black; unit suffix ("ms") 30px | |
| Stat title | **36px / 40px w300** (the only light weight) | |
| Eyebrow | 12px / 16px, w600, **ls 1.8px (0.15em), UPPERCASE**, `#8C929D` | |
| Nav links | 14px / 20px, w500, white, padding 8px 14px | burger menu |
| Buttons | 16px / 24px, w500, ls −0.13px (hero); 16px / 16px w600 ls −0.32px (footer CTA) | |
| Footer col heads | 16px / 24px, w500, ls −0.4px, black | |
| Footer links | 16px / 22px, w400, ls −0.4px, `#2E3038` | |
| FAQ question | 16px, w400 (button 14px / 20px w500, ls −0.35px) | |
| UI-mock text | 10–13px (12px / 19.2px most common) | |
| Timer | 42px / 42px w600, white 60% | |

**Tricks:**
- **Serif hero, sans everything else.** A single classical serif H1 over the painting signals "premium/calm". It never appears again.
- **Gradient headings:** near-black to slate-violet, left to right (`#19191D → #626275`). The end of a long heading looks greyer, like a soft "fade-out" on the last words. It is `inline-block w-fit` so the gradient spans only the text width.
- **Inline pill-word in headings.** One verb in a card heading sits inside a glass pill with an icon: "Cluely [🎙 listens] in to…" or "Cluely [✦ assists] you". Pill CSS: `background: rgba(255,255,255,.2); border-radius: 110px; padding: 0 8px; gap: 4px; backdrop-filter: blur(64px); box-shadow: inset 2.09px 1.95px 9px rgba(255,255,255,.5), inset 1.1px 1px 4.5px rgba(255,255,255,.5)`.
- **Two-tone CTA heading:** line 1 solid black; line 2 a shimmering slate gradient `linear-gradient(96.56deg, #667799 21%, #94A0B8 34.6%, #667799 47.6%, #667799 69.3%, #94A0B8 79.8%, #667799 90.4%)` clipped to text (two soft highlight bands).
- **Pricing H1:** an app icon sits inline between words ("Start [icon] for free."), with a 108px gap reserved for it.

## 4. Layout
- **Content container:** `max-w-7xl` (1280) with `px-8`, so the content width is **1216px** at 1440. Hero/header container `max-w-6xl` (1152). Notes frame 896. Pricing 1024 (cards 960).
- **Section rhythm:** `<main>` is a flex column with **gap 128px**. Each section is separated by an `<hr>` whose background is `linear-gradient(90deg, transparent, rgba(255,255,255,.3), transparent)`, which is effectively invisible on white. Sections are spacing-separated, not border-separated.
- **Heading to content gap:** 44–56px. Heading to subtitle gap: 12px.
- **Grids:** 2-up cards `594px 594px` with gap 28px. 3-up feature cards `384px ×3` with gap 32px. Split section 464px media + 616px text with a 72px gap. Footer: logo left, `nav` grid of 4 columns with a 66px gap, right-aligned.
- **Phone (390):** gutters 20px (`px-5`). Everything stacks to one column. Hero H1 drops to 56px. The hero CTA becomes a black App Store badge plus a blue "Get the desktop app" button. Card padding goes from 40 to 28px. The stats stack number above title. The FAQ is full width. The floating CTA is hidden (`hidden md:flex`). The header becomes logo plus a burger.

## 5. Sections in order (home)
1. **Header:** `position:absolute` (not sticky), transparent, padding-top 10px. Inner `max-w-6xl` row; logo (wordmark SVG 84×22, white) plus a link group inside a `rounded-2xl px-3 py-1` wrapper (`gap-7` on desktop). Three links: white, 14px w500. No CTA in the header.
2. **Hero:** `.hero-v2` block, 1201px tall, carrying the painted sky plus the white radial wash. Content is centered, starting at padding-top 128px: serif H1 (word rise), then a **384px hairline `<hr>` with a white-30% centre-fade gradient** under the H1, then the subheading, then the CTA "Get for Mac" (Apple glyph, glossy blue, 149×44). Below that, the **product window**: a 1152×678 macOS desktop screenshot (warm orange-violet Sequoia-like wallpaper), radius 13px. Its signature glow is a **duplicate of the same image placed behind it with `filter: blur(24px)`**, so the wallpaper's colours bleed out as a soft halo onto the white page. Inside are a 28px menu bar (`rgba(0,0,0,.1)`), a dock (`rgba(255,255,255,.1)`, 1px white-10% border, radius 12, `backdrop-filter: blur(16px)`), a Zoom-style meeting window with the looping video, the dark "Hide" control pill and a dark translucent AI answer panel with chips.
3. **"How Cluely helps during a meeting":** left-aligned gradient H2, then 2 cards (594×587, **radius 32px, padding 40px**):
   - **Blue card:** layered radial gradients, inset white glow `inset 1.9px 1.77px 8.17px rgba(255,255,255,.13), inset 1px .94px 4.09px rgba(255,255,255,.13)`. Contents: the "listens" pill heading, a white-60% "00:00" timer with a pulsing red dot and "Recording", a **waveform of 6×9px white-33% dots** that slides left (scroll/JS driven, transform −8 to −10px), and a translucent product input panel (`blur(8px)`, radius 12). A bottom frosted strip (`linear-gradient(354deg, rgba(255,255,255,.02), .01)`, `blur(8px)`, opacity .7, bottom radii 32px) fakes depth.
   - **Light card:** 40% periwinkle radial, 1px `oklab(.34 0 -.01 /.05)` border, plus an absolutely positioned inner layer with the same inset white glow in `mix-blend-mode: plus-lighter`. Contents: the "assists" pill heading, muted paragraph, the dark control pill (167×46, `rgba(24,23,28,.8)`, ring `0 0 0 1px rgba(207,226,255,.24)`, top highlight `0 -.5px 0 rgba(255,255,255,.8)`) and a dark AI response panel.
4. **"Instant meeting notes":** centered H2 and subtitle, then a periwinkle radial frame (896×542, radius 24, `padding: 112px 112px 0`, overflow hidden) with an app screenshot (672×430, radius 6) **cropped by the bottom edge**: the screenshot rises out of the frame floor.
5. **"Undetectable in every way":** centered H2 and subtitle, then 3 feature tiles (384 wide; illustration 366 tall, radius 24, periwinkle radial, padding 22–24) each with a caption below (bold lead-in plus grey continuation):
   - Participant list card (white-to-`#F9FAFB` gradient sheet, radius 12, avatars, "No bots detected" green badge) plus a ghosted Cluely bar whose wordmark uses a moving silver gradient-text shimmer.
   - **Before/after split:** a code-editor screenshot with a vertical 1px divider (`#2E3038`, shadow `-1px 0 8px rgba(0,0,0,.21)`) and a 29px round handle. Left side has a 2px `#00FF26` frame and a "Visible to you" tag; right side has "Invisible to others" (tags `#676B74`, radius 6, 12px w600 white). The divider **auto-sweeps** back and forth (measured x 684 → 782 → 705) with spring easing `cubic-bezier(.34,1.56,.64,1)` 333ms.
   - **Movable window demo:** a video still with an AI overlay that steps through ±50px translate states (opacity cross-fades), plus a row of **keyboard key-caps** (white, 1px `#E2E3E9`, radius 8, 48px tall: ⌘ command, ↑ ↓ ← →) on a `linear-gradient(#EEEFF1 30.8%, #E3E4E9)` tray, radius 12, shadow `0 15px 15px rgba(0,0,0,.05)`.
   - **Compat strip:** uppercase eyebrow "COMPATIBLE WITH EVERY TOOL" over 5 logos (28px app icons plus 16px w500 names), gap 56px, centered.
6. **"Real-time transcription":** split layout. Left is a periwinkle card (464×594, radius 24, `inset 0 0 0 1px rgba(255,255,255,.5)`, `inset 0 2px 4px rgba(0,0,0,.05)`, `blur(8px)`) with a transcript screenshot fading to white at the bottom. Right is the H2 plus a **stat list**: 3 rows of number (48px) | title (36px w300) and grey description, separated by 1px half-opacity dividers, each row about 108px tall with a 32px gap.
7. **FAQ:** H2 left-aligned at 40px, then a Radix accordion of 6 rows. Each row is a full-width button `padding: 20px 0`, question 16px black, chevron right, `border-b` divider. No cards, no backgrounds.
8. **Final CTA:** a band with `padding: 220px 0 210px`. Behind it is an absolute 376px gradient `linear-gradient(#fff, #DDE2EE 37%)` so the page ends in periwinkle. Left: two-tone H3 and the soft blue "Get for Mac" button (199×44, radius 6). Right: **two large 3D frosted key-cap renders** (⌘ and ↩, 238–264px PNGs, rotated about ±15°, glowing blue edges). Each key has an "active" and an "idle" image stacked and cross-fades between them in a loop, so the keys look like they are being pressed.
9. **Footer:** bg `#DDE2EE`, `padding: 40px 0 20px`. A 140px top fade (`linear-gradient(rgba(221,226,238,0), #DDE2EE)`) and a 3px gradient rule. Logo left, 4 link columns right. An "All systems operational" status chip (34px tall, `rgba(211,217,233,.5)` with 1px `rgba(201,208,228,.5)` border, radius 6, 6px green dot). A bottom rule, then copyright left and 4 social icons (20px, gap 16) right. "New" badge on one link (blue pill, 11px w600, padding 2px 6px).
10. **Floating CTA:** `position:fixed; top:10px; right:10px`, the same glossy blue "Get for Mac". `opacity 0 → 1` (transition 300ms) once scrollY passes about 450px (the hero CTA has left view). Desktop only.

**Pricing page (/pricing):** the whole page bg is periwinkle (painting-free). The H1 uses the "forma" font with an inline glossy app icon. There is a Desktop/Mobile segmented control (bg `#FAFAFA`, 1px `#E4E4E7`, pill; active thumb `#18181B` with a small shadow, white text) and a Monthly/Annually switch (track gradient `168deg rgba(227,228,233,.8) → rgba(199,201,209,.7)`, inner `linear-gradient(#F9F9FA,#E8E9EC)`, 20px knob `#2E3038`). Three cards: `#F2F4F9`, radius 20, `padding: 20px 20px 28px`, with a **neumorphic multi-shadow**: `-18px -9px 32.9px rgba(255,255,255,.5), -10px -4px 11.3px rgba(238,241,247,.4), 10px 4px 15.4px rgba(133,145,172,.2), 10px 20px 20px rgba(121,140,182,.2), 15px 15px 39.3px #B2C2DD, 2px 2px … rgba(255,255,255,.56) inset`. Prices are 40px-ish black, with "/ month" in grey. Dark radial button 44px. Blue check icons on the feature list. Then a comparison table on white, and the same CTA plus footer.

## 6. Components

**Primary button ("purple-gradient-button", which is actually blue)**
```css
.btn-primary{position:relative;display:inline-flex;align-items:center;gap:6px;padding:10px 20px;border-radius:12px;
  color:#fff;font:500 16px/24px Geist;letter-spacing:-.13px;
  background:radial-gradient(101.79% 101.79% at 65.61% 81.79%,rgba(255,255,255,.6) 0,rgba(255,255,255,0) 100%),
             radial-gradient(114.65% 114.65% at 9.73% 17.27%,#1E82E0 0,#1C38EA 100%);
  background-blend-mode:overlay,normal;
  box-shadow:20px 20px 24px rgba(148,172,243,.4),inset -3px -3px 4px rgba(191,229,251,.4),inset 4px 4px 4px rgba(19,26,228,.1);
  transition:transform .16s ease-out}
.btn-primary::after{content:"";position:absolute;inset:1px;border-radius:inherit;mix-blend-mode:overlay;opacity:0;
  background:radial-gradient(101.79% 101.79% at 65.61% 81.79%,rgba(255,255,255,.6) 0);transition:opacity .3s ease-in-out}
@media(min-width:768px){.btn-primary:hover{transform:scale(1.03)}.btn-primary:hover::after{opacity:.4}}
.btn-primary:active{transform:scale(.97)}
```
Below 768px the radius is 10px. The `.blurred-border` child adds a glass rim: an absolute layer with `padding:3px; opacity:.45; background:linear-gradient(176.87deg, rgba(255,255,255,.5) 8.56%, transparent 85.04%)` and a mask that keeps only the 3px ring (`mask: linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)`). A `blur(1px)` span sits on top. The large `20px 20px 24px` periwinkle shadow is what makes it "float" with a coloured glow down and to the right.

**Secondary glossy button ("blue-gradient-button")**: transparent shell with `backdrop-filter: blur(.5px)` and shadow `inset -1px -1px 4px rgba(0,15,154,.65), 5px 7px 7px rgba(119,133,164,.43), 1px 1px 3px rgba(0,0,0,.2), inset -.5px -.5px 1px rgba(255,255,255,.35)`. A `::before` fill `radial-gradient(114.65% 114.65% at 9.73% 17.27%, rgba(119,198,255,.8) 15.38%, #6F7FDC 100%)` with `blur(.3px)`, radius 8. **Noise overlay:** `/patterns/button/noise-white.png` at 32px tiles, opacity .3. On hover an inner gradient layer fades in (opacity 0 → 1 over 300ms ease-in-out). There is also a black variant (`radial-gradient(85.96% at 9.73% 17.27%, rgba(67,67,67,.8) 15%, #000)`, rim opacity .3).

**Dark product pill / chips:** `linear-gradient(#2E3039,#272A31)` with a hairline highlight `inset 0 .7px 0 #AFB3C4`, fully rounded, 32px tall. Hover `scale(1.05)`.

**Chips inside the mock:** fully rounded, `padding: 8px 8px 8px 6px`, 12px text, transition 75ms. The "Smart" mode chip has a 1px white-15% border and `rgba(24,23,28,.1)` fill.

**Cards:** illustration tiles radius 24, feature cards radius 32, pricing radius 20, inner sheets radius 12, screenshots radius 6–13. Corners are soft and big. No hard drop shadows on the home page: depth comes from radial gradients plus inset white glows.

**Status chip:** described in §5.9. **Badge "New":** blue pill.

**Accordion:** Radix, chevron 16px, `border-b` only, height animation via `accordion-down/up` (Radix CSS var). Trigger `transition: all .15s`.

**Segmented control / switch:** see the pricing notes in §5.

**Icons:** Lucide-style outline icons (Assist sparkle, chat bubble, refresh, chevrons), 14–16px, stroke about 1.5–2, `currentColor`. Social icons are filled, 20px, black. App logos are real colour PNGs at 28px.

**Product framing:** real macOS chrome (traffic lights, menu bar, dock). The hero window sits on a blurred copy of itself for the glow. Screenshots elsewhere sit inside periwinkle frames and are cropped by the frame bottom.

**Avatars:** 30px circles, real photos, in the participant list.

**Dividers:** 1px half-opacity cool grey. Footer rules are 3px gradients. Invisible white hr between sections.

## 7. Motion (measured)
| What | Trigger | Spec |
|---|---|---|
| Hero H1 words | load | each word sits in an `overflow:hidden` inline-block with `padding-bottom: 17.6px` (0.22em descender room). `@keyframes hero-word-rise { from { transform: translateY(1.25em) } to { transform: none } }`, **0.55s cubic-bezier(.22,1,.36,1)**, fill both, **stagger 0.1s per word** (0, .1, .2, .3, .4s). |
| Hero hairline hr | load | `hero-fade-up` (opacity 0, translateY(8px) → none) 0.5s ease-out, **delay 1.0s** |
| Hero subheading | load | same, **delay 1.2s** |
| Reduced motion | | both hero animations are disabled under `prefers-reduced-motion` |
| Section headings, subtitles, stat rows, compat strip | in view, once | Framer: opacity 0 → 1 and **translateY(20px) → 0**, about 300ms ease-out. The subtitle follows about 100ms after the H2. Opacity and translate are linked (measured o .22 ↔ y 15.6px). |
| Floating CTA | scroll past hero CTA | opacity transition 300ms `cubic-bezier(.4,0,.2,1)` |
| CTA hover | hover | `scale(1.03)` 160ms ease-out, overlay sheen opacity to .4 over 300ms. Active `scale(.97)`. |
| Footer link hover | hover | colour `#2E3038 → rgb(49,82,244)`, 200ms |
| Recording dot | loop | Tailwind `pulse` 2s `cubic-bezier(.4,0,.6,1)` infinite (opacity 1 → .5) |
| Waveform | loop | row of dots translating left continuously |
| Split divider | loop | auto-sweep between about 80% and 100% of the card with spring `cubic-bezier(.34,1.56,.64,1)` 333ms steps |
| Window-position demo | loop | overlay steps between positions with ±50px translate and opacity cross-fade |
| CTA key caps | loop | active and idle images cross-fade (opacity 0 ↔ 1), alternating between the two keys |
| Hero video | autoplay (JS) | muted meeting loop |
| Other keyframes defined | | `desktop-campaign-cta-pulse` (scale 1 → 1.065 → 1.035 → 1 within the first 24% of 3s, infinite; a "heartbeat" for a campaign CTA), `marquee`/`logos` (translateX 0 → −50%, 20s and 60s linear infinite) are present but not used on the home page today. |
| Interaction micro-timings | | Tailwind defaults: 150ms and 200ms `cubic-bezier(.4,0,.2,1)`; chips 75ms ease-out |

No scroll-linked parallax and no pinned sections. Motion is "arrive once, then small loops inside the product demos".

## 8. Nooks and crannies
- Classes are named `purple-gradient-button` but render blue (the palette changed while the class names stayed).
- Noise PNGs (`noise-white.png`, `noise-black.png`) at 32px tiles give buttons a matte, printed grain.
- The hero hairline under the H1 is a gradient `<hr>` (white 30% in the centre fading out). The same element type separates every section on white, where it is invisible.
- Every coloured surface carries **inset white light** (top-left inset glows) to read as glass or ceramic, never a flat fill.
- The product UI is shown "live" (real chips, real input placeholder "Ask about your screen or conversation, or ⌘ ↵ for Assist"), not as screenshots, in the hero and cards.
- The theme colour `#DDE2EE` equals the footer colour, so the browser chrome blends into the footer.
- **Copy tone:** confident, short, benefit-first. The headline pattern is "#1 [category] for [use]". Section titles are 3–5 words ("Undetectable in every way", "Instant meeting notes"). Card headings are subject plus verb-pill ("Cluely [listens] in…"). Captions are a bold claim followed by a plain explanation. Closing line: "[Product] that helps during X, not after."
- Screen-share proof uses an intentionally loud `#00FF26` green frame, the one neon in the system.
- Headings use `text-wrap: wrap` (no balance). The FAQ title is solid black (not gradient), which marks the shift from "marketing" to "utility".

## 9. Copyable recipes
```css
/* Painted hero that dissolves into the page */
.hero{background:radial-gradient(87.76% 87.72% at 50% 9.2%,transparent 41.36%,#fff 71.93%),
  image-set(url(sky.png) 1x,url(sky@2x.png) 2x) center top/max(100vw,100rem) auto no-repeat}
@media(max-width:768px){.hero{background:radial-gradient(187% 87% at 50% 13%,#4A8FDD 23%,transparent 100%)}}

/* Serif word-rise H1 */
.h1{font:500 80px/.96 "EB Garamond",serif;letter-spacing:-1px;color:#fff}
.h1 .w{display:inline-block;overflow:hidden;padding-bottom:.22em;vertical-align:top}
.h1 .w>span{display:inline-block;animation:rise .55s cubic-bezier(.22,1,.36,1) both}
.h1 .w:nth-child(2)>span{animation-delay:.1s}/* +.1s per word */
@keyframes rise{from{transform:translateY(1.25em)}to{transform:none}}

/* Gradient section heading */
.h2{display:inline-block;font:500 56px/1.25 Geist;letter-spacing:-1.28px;
  background:linear-gradient(to right in oklab,#19191D,#626275);-webkit-background-clip:text;color:transparent}

/* Glass pill-word inside a heading */
.pill{display:inline-flex;gap:4px;padding:0 8px;border-radius:999px;background:rgba(255,255,255,.2);backdrop-filter:blur(64px);
  box-shadow:inset 2px 2px 9px rgba(255,255,255,.5),inset 1px 1px 4.5px rgba(255,255,255,.5)}

/* Periwinkle illustration tile */
.tile{border-radius:24px;overflow:hidden;background:radial-gradient(92.09% 126.39% at 50% 100%,#DDE2EE 58.91%,#BBC5DD 100%)}

/* Blue glass feature card */
.card-blue{border-radius:32px;padding:40px;color:#fff;
  background:radial-gradient(167% 140% at 79.5% 0,rgba(255,255,255,.06),transparent),radial-gradient(121% 125% at 7% 100%,#497EE9,#749CFF);
  box-shadow:inset 1.9px 1.77px 8.17px rgba(255,255,255,.13),inset 1px .94px 4.09px rgba(255,255,255,.13)}

/* Screenshot glow = blurred twin */
.shot{position:relative;border-radius:13px}
.shot .glow{position:absolute;inset:0;filter:blur(24px);border-radius:inherit}/* same src as the real img */

/* Glass rim for buttons */
.rim{position:absolute;inset:-1px;padding:3px;border-radius:inherit;opacity:.45;
  background:linear-gradient(176.87deg,rgba(255,255,255,.5) 8.56%,transparent 85.04%);
  mask:linear-gradient(#fff 0 0) content-box exclude,linear-gradient(#fff 0 0)}

/* Fade-up on view */
.reveal{opacity:0;transform:translateY(20px);transition:opacity .3s ease-out,transform .3s ease-out}
.reveal.in{opacity:1;transform:none}

/* End-of-page periwinkle fade + footer */
.page-end{background:linear-gradient(#fff,#DDE2EE 37%)} footer{background:#DDE2EE}

/* Neumorphic pricing card */
.price{background:#F2F4F9;border-radius:20px;padding:20px 20px 28px;
  box-shadow:-18px -9px 33px rgba(255,255,255,.5),-10px -4px 11px rgba(238,241,247,.4),10px 4px 15px rgba(133,145,172,.2),10px 20px 20px rgba(121,140,182,.2),15px 15px 39px #B2C2DD}
```
