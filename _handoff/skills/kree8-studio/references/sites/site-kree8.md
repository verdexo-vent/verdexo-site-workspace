# kree8.studio itself: measured dissection (2026-10-28)

Measured live in headless Chrome over CDP (computed styles, stylesheets, JS chunks, frames over time). Pages: `/` (home), `/projects/{mobile-apps,web-apps,websites,branding,app-store-screenshots,animation-videos}`, `/playground`, `/pricing`, `/contact`.

## 1. Stack
- Next.js (Turbopack) + Tailwind v4 (arbitrary values everywhere: `text-[#304F67]`, `rounded-[29px]`, `tracking-[-0.04em]`), CSS modules for two bespoke widgets (`testimonial-stack-module__…`, `intake-module__…`).
- Motion: **Framer Motion / `motion/react`** (`whileInView`, `AnimatePresence`, `useMotionValue` + `useSpring`, `useTransform`), **lottie-web** for icon animations (hero chameleon tile, play/mute icons), **Three.js** custom `ShaderMaterial` for the animated liquid gradient, CSS keyframes for the marquee. GSAP is bundled but not visibly used. No Lenis/smooth scroll.
- Images: `next/image`, AVIF from a Vercel blob store, videos from Bunny CDN.
- Fonts (`next/font`, self-hosted woff2, `font-display: swap`, metric-matched Arial fallbacks):
  - **System UI stack** for almost all text (`ui-sans-serif, system-ui, sans-serif, Apple Color Emoji…`) → renders SF Pro on Apple. Inter is loaded but only used inside the testimonial widget, the "Versatility" font editor and a few small bits.
  - **Phudu** (300–900) for display labels: UPPERCASE 800 section titles on phone, pricing card names, prices, "Let's create something big together :)".
  - **Caveat** 700 for polaroid captions (17px, #304F68).
  - **Nanum Brush Script** for tiny hover notes ("Hi! Jay here", 12px).
  - `ui-monospace` 700, UPPERCASE, `tracking 20%` for the label on price cards ("LANDING PAGE DESIGN").

## 2. Colour (all measured)
| Role | Value |
|---|---|
| App background (outside the sheet) | `#E8E8E8` |
| Sidebar | `linear-gradient(270deg, rgba(232,232,232,0) 0%, #E8E8E8 60%)` over `#E8E8E8` |
| Content sheet | `#EFEFEF`, radius 29px |
| Story text / headings | `#304F67` (103 uses), deeper `#14334D` for letter tiles and some names |
| Nav text | `#456176` |
| Muted heading words | `#A0AFBB` |
| Section label (uppercase) | `#A0AFBB` (divider labels), `#304F6866` = #304F68 at 40% (sidebar labels) |
| Secondary small text | `#6E8495` (copyright, price add-ons), `#457176` footer links |
| Hairline pair | `border-top: 1px solid #D6DCE1` + `border-top: 1px solid rgba(255,255,255,.5)` stacked: an etched groove |
| Highlighter | `#71FF19` at 27% opacity brush-stroke SVG (`span-bg.svg`) |
| Hand-drawn ring | stroke `#6FCB00`, 3px, round caps |
| Blue price card | `linear-gradient(123deg,#bbe0fa,#82ccff)` + texture overlay; label `#007BE5`, ghost word `#007BE540` |
| Green price card | `linear-gradient(123deg,#9DF71F,#89E00F)`; label `#237F00`, ghost `#237F0026`; stepper pill `#68C810` |
| Dark action | `#304F67` pill with white text ("Send a Message", contact "Start") |
| Chip fill | `#D5DBE073` (Coming soon), toggles `#D6DCE1` |
| Pill surface | `#F0F2F5` (active nav / active tab), white buttons |
| Add-on rows | `#F0F0F0D1` |
| Dark overlay on portraits | `linear-gradient(rgba(0,0,0,0) 56%, rgba(25,58,84,.73))` |
Saturated colour appears only as content: the green chameleon, blue/lime price cards, the 3D grass scene, client screenshots. The UI chrome is entirely slate blue-grey on light grey.

## 3. Type scale (computed)
| Role | Desktop | Phone |
|---|---|---|
| Hero H1 | system 56px / 119% / 600 / -0.04em (-2.24px), `#304F67`, muted words `#A0AFBB`; inline 96px animated app-icon tile mid-sentence | 34px, centred |
| Story paragraph (the main body!) | 24px / 160% / 500 / -0.018em (some -0.01em, -0.03em) `#304F67`, max-width 660px | 18px |
| Eyebrow above hero | 14px / 20px / 700 UPPERCASE `#304F6866` with a `#456176` emphasised figure | 12px |
| Divider label | 14px / 600 / -0.01em UPPERCASE `#A0AFBB` | hidden; replaced by Phudu titles |
| Phone section title | Phudu 28px / 800 / UPPERCASE / -0.02em `#304F67` | — |
| Pricing card name | Phudu 24px / 800 / UPPERCASE / -0.04em | |
| Price | Phudu 40px / 40px / 800 (30px phone) | |
| Price label | ui-monospace 15px / 700 / UPPERCASE / tracking 20% | 13px |
| Nav item | 16px / 500 (active 600) `#456176` | |
| Buttons | 16px / 500 `#304F67`, line-height 22–24px | |
| Chips | 14px / 20px `#304F67` | |
| Letter tiles | 18px / 500 / -3% `#14334D` | 12px |
| Team card | 20px name white, 14px role white 70% | |
| Polaroid caption | Caveat 17px / 700 `#304F68` | |
| Testimonial label | Inter 13px name / 9px role (white 88%) | 11 / 8px |

## 4. Layout
- **App shell**: left sidebar 270px (320px ≥xl), `p-5`, full height; content column scrolls inside `overflow-y-auto` with `py-15 px-2.5`.
- **Content sheet**: `max-w-[1100px] bg-[#EFEFEF] rounded-[29px] pt-25` with a 5-layer lavender-grey shadow (see §6).
- **Text measure 660px**, media measure 860px, wide carousel 1036px. Vertical rhythm `my-17.5` (70px) between story blocks, `gap-8` (32px) between paragraphs.
- **Section divider**: three-part row: short groove (20px, or flex-1 ≥xl) | 660px column with UPPERCASE label + groove | groove. The label sits exactly on the text column's left edge.
- Phone: no sidebar; 74px top bar with logo + burger; story paragraphs hidden (`max-md:hidden`) except the essentials; Phudu titles added; buttons go full width.

## 5. Sections of the home page, in order
1. **Hero** (inside the sheet, 660px column): eyebrow "HELPED 50+ FOUNDERS RAISE $200M+", two-tone H1 with a 96px Lottie app-icon tile (green chameleon) inline after "The" (hover plays the Lottie once), two white pill buttons with emoji-like 3D icons ("🚀 Start Project", "📁 See Projects").
2. **Showreel frame**: 860px, 8px white border, radius 40.15px, bg #FAFAFA, the "ledge" shadow (`0 11px 0 rgba(206,215,222,.75)` + 4 soft layers); inner video radius 32px aspect 841/441; centred 105px glass play disc (`backdrop-blur 10px`, `bg-black/7`); control bar below inside the frame: round play pill (78px), "Mute" pill (122px), "Full Screen" pill (167px), each white with the 4-layer pill shadow and the `book-call-button` gradient hairline.
3. **Story, part 1** (24px lines): inline images inside sentences: a handwritten "A Sketch" image, App Store and Play Store icon tiles that hop on hover (`-translate-y-[6px] rotate-[-8.8deg]`), a highlighter swipe behind "“Finding designers.”".
4. **Divider "WHAT’S THE REAL PROBLEM?"** → "It’s F R A G M E N T A T I O N": each letter a 36px tile (`bg-white/70`, gradient hairline border, radius 12px, small 3-layer shadow, random `rotate(var(--r))`; hover lifts 6px and rotates 8.8deg). Dashed list "- Too many people…" and a highlighter on "as ONE".
5. **Divider "WHAT’S THE SOLUTION?"** → "That's why we built [logo]" where the logo is a CSS mask over a live shader canvas → **polaroid board**: a 7×6 CSS grid of white photo cards (radius 11px, `p-1`/`p-2.5`, `shadow 0 3px 4px rgba(0,0,0,.25)`), each rotated −8.7° to +3°, with push-pins, paper clips and a tape strip as PNGs, Caveat captions ("Feels fresh…..", "Brand Feel", "Icon/Facee", "Posters", "Our Motto", "Just a number :)"); hovering a card straightens it (`rotate-3 → rotate-0`, origin top-left, 200ms).
6. **Faded lines**: "Not as another agency." in `#304F67` at 30% opacity, then the full-colour line with a highlighter on "the whole picture:".
7. **Divider "ABOUT KREE8"** → chameleon story → a live **font-editor input** reading "Versatility": rounded-bottom input with a 5% grid-paper texture masked to fade upward, and a floating toolbar (font name • weight, size select, alignment buttons, a segmented control with a sliding white thumb) that slides in above on focus (320ms `cubic-bezier(.22,1,.36,1)`).
8. **Project carousel**: full-width 1036×742 slides (Anything, Slack, Orion, Health, CRM), radius 16px, a 40px `bg-black/20` round arrow on the right; slides move `translateX` over 500ms `cubic-bezier(.76,0,.24,1)`; drag to swipe (`cursor-grab`).
9. **Service icon grid**: 5×2 grid (700px), 76px glossy 3D icons + 16px label: Mobile App, Web App, Website, Branding, Logo, Development, Pitch Decks, App Shots, Animation, See all Projects (folder icon; hover `bg-[#E8E8E8]` radius 24px).
10. **Close-the-deal story** with a hand-drawn green ring that draws around "decision" (`pathLength 0→1`, 2s, ease `[.25,.1,.25,1]`, delay .5s, once at 50% in view) over a highlighter.
11. **Divider "PRICING"** → pricing panel (1036px, `rounded-4xl` 26px, inset hairlines `inset 0 -3px 2px rgba(48,79,102,.11), inset 0 1px 2px rgba(48,79,102,.11)`, a Three.js liquid-gradient canvas at 60% opacity filling it): tab pills (active = `#F0F2F5` with the pill shadow and 7px inner white glow), then a white/70 card with two columns: left = Phudu title + "15–20 Days" clock chip + add-on rows (`#F0F0F0D1`, radius 18) with a toggle and a Next/Framer/Webflow avatar stack + check list; right = **price card** (390×237, radius 20, gradient + texture `background-blend-mode: overlay`, big ghost "KREE8" in Phudu at 15–25% alpha, monospace label, Phudu price, chameleon line-art at bottom right) that **tilts in 3D toward the cursor** (spring stiffness 150, damping 20, mass .5; ±12°) with a moving radial glare; below it "Start Project" (white) + "Send a Message" (#304F67) pills. Retainer card adds a lime stepper (− 1 +) and service chips.
12. **Testimonials: fanned photo stack** (`--photo-width: clamp(184px,31cqw,310px)`, height ×1.12, radius 25, 2px #F7F8F9 border, `box-shadow 0 16px 25px -12px rgba(48,79,103,.27)`, origin 50% 80%). Card n off-centre: `translateX(n×48%) translateY(min(n,3)×22px) scale(1 - n×.145 → floor .5) rotate(n×8deg)`, filter `grayscale(.35/.7/.8) brightness(.88/.76/.66)`; hidden beyond n=2. Dark gradient shade, name/role label, 35px glass play disc. A round "GOOD PEOPLE. GREAT WORK." sticker (88px, rotate 11deg) pinned to the top-right corner. Controls: two 44px gradient arrow buttons (hover → navy, lift 2px) + "↔ Drag to explore" 11px hint. Clicking opens a `<dialog>` video (backdrop navy 60% + 10px blur).
13. **Divider "WHO ARE WE"** → "Kree8 is led by (avatar) Jay and (avatar) Satya." 42px avatars with 3px white ring; hover pops a brush-script note + social mini-icons. → **team marquee**: 290×385 cards (radius 26, image scaled 105% → 100% and 1px blur on hover), 24px gap, `animation: marquee 50s linear infinite` (`translateX(0 → -50%)` on a doubled track).
14. **Divider "FINAL NOTE"** → letter-style close (highlights, a ring on "good design"), two scanned signatures (one rotated 10deg) with names/roles, the two pills → the sheet's bottom becomes a **3D grass hill** (`linear-gradient(#EFEFEF 50%, transparent), url(footer.png)`, `pb-[440px]`, rounded bottom 29px).
15. **Footer** outside the sheet: 14px links `#457176` left, copyright `#6E8495` right.

## 6. Depth recipes (exact)
- **Sheet**: `0 1.67px 4.18px rgba(183,181,203,.31), 0 8.37px 8.37px rgba(183,181,203,.27), 0 17.57px 10.88px rgba(183,181,203,.16), 0 31.8px 12.55px rgba(183,181,203,.05), 0 50.21px 14.23px rgba(183,181,203,.01)` (lavender-grey `#B7B5CB`).
- **Pill / button**: `0 1.67px 4.18px rgba(181,186,203,.31), 0 17.57px 10.88px rgba(181,187,203,.16), 0 31.8px 12.55px rgba(181,187,203,.05), 0 50.21px 14.23px rgba(181,193,203,.01)`, plus `inset 0 7px 32px #fff` on raised greys; border `1px solid rgba(255,255,255,.4)`; `.book-call-button::before` paints a 1px gradient hairline `linear-gradient(98.08deg, rgba(255,255,255,.4) 32%, rgba(255,255,255,.04) 68%)` via the mask-composite border trick.
- **Media frame ("ledge")**: `border: 8px solid #fff; border-radius: 40px;` + `0 11px 0 rgba(206,215,222,.75)` (a solid offset slab = physical ledge) + 4 soft lavender layers.
- **Glass tile (playground)**: `.glass-shadow-effect` = `inset 0 -10.48px 7.86px rgba(20,51,77,.04), 0 11.51px 7.12px rgba(181,188,203,.16), 0 1.1px 2.74px rgba(181,187,203,.31), 0 5.89px 0 #E7EAEC, …` with a 4.5px white border, radius 26.
- **Sticker / round buttons**: `linear-gradient(135deg,#fff,#F0F2F5)` + `2px 4px 7px rgba(48,79,103,.1), inset 0 1px 2px #fff`.
- **Etched hairline**: `#D6DCE1` line directly above a `rgba(255,255,255,.5)` line.

## 7. Motion (verified by frames)
- **Page load**: sidebar + sheet appear already placed; sidebar and logo fade/unblur in (`filter: blur → 0`, `opacity 0 → 1`) within ~150ms; nothing bounces.
- **Scroll reveals**: `whileInView` opacity fades (once, amount .5) on annotations; story text is static (no per-word animation).
- **Annotation draw**: SVG ring `pathLength 0→1` over 2s, ease `cubic-bezier(.25,.1,.25,1)`, delay .5s.
- **Hover micro-motion everywhere**: icon tiles/letter tiles lift `-6px` + rotate `-8.8deg` (200ms ease-in-out); polaroids straighten; team photos un-zoom and blur 1px; buttons `hover:opacity-70`; arrow buttons go navy and lift 2px; `active:scale-95`.
- **Price card**: spring tilt toward the pointer (±12°, stiffness 150 / damping 20 / mass .5) + glare radial gradient tracking the pointer.
- **Carousel**: 500ms `cubic-bezier(.76,0,.24,1)` slide.
- **Testimonial fan**: cards re-deal with transforms (~400–500ms) on arrow/drag; neighbours greyscale-dim.
- **Marquee**: 50s linear infinite, pauses via `animation-play-state`.
- **Liquid gradient shader** (Three.js plane, 6 colour uniforms + bg, `uSpeed 1.2`, `uIntensity 1.9`, `uGradientSize .55`, a mouse "touch texture" that pushes the colours, a reveal that grows from the pointer's entry point (`revealSpeedIn 10 / Out 6`, `revealMax 1.55`, `revealEdge .12`), soft-knee tone clamp `.92/.35`, `bottomFade .45`). Used: masked inside the logo wordmark (navy/grey), behind the pricing panel at 60% opacity (lime #9EFA1E / sky #0095FF / pale #D9ECFA / yellow), and in a faster variant (`speed 3.9, intensity 3, touch 2`).
- **Lottie**: hero app-icon tile plays once on hover; play/mute icons morph.
- **Playground**: tiles start `opacity 0, scale(.75) rotate(±1–2deg)` and settle in as you pan an infinite 30,000px canvas with a `radial-gradient(#D6DCE1 2px, transparent 2px) 40px` dot grid, `cursor-crosshair`/`cursor-move`.
- **Contact background**: sky+grass image slides up into place over 1.5s `cubic-bezier(.16,1,.3,1)`.

## 8. Other pages
- **Projects** (`/projects/*`): tab row of pills (active = white/70 + pill shadow + gradient hairline), then a single column of 1100px **shot frames**: `#EFEFEF`, radius 29, the 5-layer sheet shadow, each holding one full-bleed 2048px AVIF screenshot or an autoplay MP4. Floating "↑ Scroll to Top" pill bottom-right. Closing CTA: Phudu UPPERCASE "LET'S CREATE SOMETHING / BIG TOGETHER :)" + the two pills.
- **Playground**: sidebar collapses to a 62px icon rail; infinite pannable dot-grid canvas of rotated glass tiles (dribbble-style shots).
- **Pricing**: the home pricing module alone, liquid gradient animating under it.
- **Contact**: full-viewport sky+grass illustration; logo; 8-step intake inside a two-layer glass card (`shell rgba(255,255,255,.2) r40 p10` → `card rgba(255,255,255,.83) blur(20px) r32 p34/38`, blue-tinted shadow `rgba(10,121,169,.15) 0 7px 14px, .13 0 26px 26px, .08 0 59px 35px`); 58px mascot tile; highlighter on "Book a call. 8 quick questions."; Phudu 38px UPPERCASE "LET'S KREE8 SOMETHING / BIG TOGETHER."; navy 56px pill "Start ↵"; striped blue progress bar (`repeating-linear-gradient(-45deg, rgba(255,255,255,.13) 0 8px, transparent 8px 16px), linear-gradient(90deg,#39ABFF,#0094FF)`); choice rows `rgba(255,255,255,.5) r13 → #D9E8F2` selected with a navy dot.

## 9. Portfolio range (what they design for clients)
The studio's own UI is calm slate-on-grey, but the portfolio deliberately shows "Versatility":
- **Websites**: painted-sky illustration heroes (Anything, Max), white SaaS with glossy 3D icon tiles and soft blue/purple gradients (Apptics, Spotlight, tl;dv), pastel tile UIs (Ticketapp teal/yellow/pink), playful illustrated pixel/cartoon mascots on pink/purple (Article Hero), dark skeuomorphic glass with gold rim light (hiring tool), deep navy-violet with glowing monitors (Pwno), cream minimal (Terac), peach gradient hackathon with podium chart (Anything × Contra).
- **Mobile apps**: iPhone mockups in triplets on light grey plates; dark social apps with neon accents, pink fintech, meal planners, Duolingo-like language app, fitness trackers; bold single accent per app.
- **Web apps**: dense dashboards (Slack-like chat, task tables with avatar stacks and progress bars, finance charts with blue/orange bars, LMS course grids), light and dark variants of the same product.
- **Branding**: logo on a saturated colour field, holographic/glass 3D renders, iPhone home-screen mockups, business cards on grass, watch faces.
- **App Store screenshots**: big bold 2–3 line headlines with one coloured keyword, 3D mascots, tilted phones, saturated solid backgrounds (orange, blue, lime).
- **Animation videos**: product renders (Vision Pro-like headset, furniture, home devices) framed in the showreel frame with "KREE8 × studio JIBA" co-brand.
