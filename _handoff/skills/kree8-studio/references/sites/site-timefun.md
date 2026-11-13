# time.fun — design-language dissection

## 0. Source status and attribution (read first)

- **The live site is gone.** `time.fun` has no DNS A record (checked 2026-10-28; `www.` and `app.` subdomains return NXDOMAIN). The domain was re-used by someone else by May 2026 (Wayback 2026-05-12 shows an unrelated "Security Researcher" page).
- From early 2025, `time.fun/` redirected (307) to `/explore`, so **`/explore` is the home page**. Everything below comes from Wayback captures rendered in real headless Chrome:
  - Home: `web.archive.org/web/20251205013931/https://time.fun/explore` (Dec 2025; cross-checked against 20260313).
  - Inner page: creator profile `web.archive.org/web/20251205013420/https://time.fun/Ansem`.
  - Both captures already show a pink banner: "Time.fun is shutting down and most in-app actions are now disabled". It is a late shutdown notice, **not part of the design**. Ignore it when rebuilding. It is 56px tall, bg `#DC739D` (primary-500), white 16px text.
- Wayback replay worked well: real fonts, real Next.js hydration, and CSS animations all run. Load-sequence timing is **not** reliable through the archive, so no intro choreography is claimed.
- The App Store listing for the iOS app (id6738694883, "Time.fun", Circletech Labs) no longer returns any data, so no app-store shots were available.

**Which parts plausibly carry kree8's hand (uncertain):**
- kree8.studio lists a "timefun" logo among its clients. Its asset (`.../legacy/brands/timefun.svg`) is the TIME.FUN wordmark plus a circular hourglass mark filled `#ff6ba7`.
- Circumstantial link: a creator named **jaydwivedi** is listed in time.fun's "UI/UX Design" category. kree8.studio's contact links go to `t.me/jaydwivedidesign` and `x.com/jaydwivedi_`, which suggests kree8's founder was on the platform. That is a connection, not proof of authorship.
- Most "designed" (vs. generic shadcn) surfaces, and so the most likely kree8 work: the **hero** (hourglass-pattern SVG backdrop, pink glow, drifting card columns, glass chips), the **fatFrank display type**, the **pink-on-plum token system** (`--primary-*`, `--neutral-*` with a warm/pink cast), the **creator card hover choreography**, and the **"Fan favorite" geometric quarter-circle banner**.
- The functional pieces (trade panel, tabs, inputs, toasts, Radix accordions) are shadcn/Radix scaffolding restyled with the tokens. They could be anyone's.
- I could not establish whether kree8 did the brand, the web app, or the mobile app. Treat every attribution here as plausible, not confirmed.

Frames: `tools/out/timefun-explore-d/`, `timefun-explore-m/`, `timefun-hover2-d/` (marquee hover), `timefun-hover3-d/`, `timefun-profile-d|m/`; sheets `tools/out/tf-d-sheet1.jpg`, `tf-d-sheet2.jpg`, `tf-m-sheet1.jpg`, `tf-mq-hover.jpg`, `tf-row-hover.jpg`, `tf-prof-d.jpg`.

---

## 1. Stack, motion, fonts

- **Next.js App Router** (`_next/static`, RSC `?_rsc=` URLs), **Tailwind CSS** with `tailwindcss-animate` (`enter`/`exit` keyframes using `--tw-enter-*`), **shadcn/ui on Radix** (`data-[state=active]`, `--radix-accordion-content-height`, sidebar tokens `--sidebar-*`), **Sonner** toasts (`swipe-out-*` keyframes), Cal.com atoms (booking), Stripe crypto onramp, Cloudflare Turnstile, Progressier (PWA), Axiom web-vitals.
- **Icons:** Phosphor (every `viewBox="0 0 256 256"`, fill style), e.g. star, dots, heart, caret.
- **No motion library.** No GSAP, Lenis, Framer Motion, Lottie, Three or canvas. All motion is CSS keyframes plus Tailwind transitions.
- **Fonts** (self-hosted OTF via `next/font/local`):
  - `basisGrotesque` (Colophon Basis Grotesque): weights 400/500/700/900, plus italics. UI and body text (1694 text nodes on home).
  - `fatFrank` (Fat Frank, heavy condensed-ish display): weight 400 file, rendered as `font-weight:900` (synthetic). Display headlines only, always uppercase copy.
  - `calFont` fallback (from Cal.com embed). Not visible.

## 2. Colour

Dark only. Everything sits on pure black with a **warm plum/pink-tinted neutral ramp**, and a single candy-pink accent.

### Tokens (from `:root`, exact)
| token | value | role |
|---|---|---|
| `--background` | `black` | page, header, main |
| `--neutral-0` / `--base-bg` | `rgb(17,14,15)` `#110E0F` | secondary button bg, search bg, panels |
| `--neutral-50` / `--base-bg-alternate` | `rgb(23,18,20)` | input bg, secondary hover |
| `--neutral-100` / `--base-bg-emphasized` | `rgb(28,23,25)` | "How it works" pill, segmented track, balance row |
| `--neutral-200` / `--surface-card` | `rgb(31,25,27)` | category chip |
| `--neutral-300` / `--surface-floating`, `--surface-card-hovered` | `rgb(36,30,32)` | active segment, chip border |
| `--neutral-400` | `rgb(42,34,37)` | carousel arrow button |
| `--neutral-500` | `rgb(52,45,48)` | |
| `--neutral-600` / `--elements-disabled` | `rgb(94,80,86)` | |
| `--neutral-700` / `--elements-lowem` | `rgb(147,128,136)` `#938088` | inactive tabs, low-emphasis labels |
| `--neutral-800` / `--elements-midem` | `rgb(191,176,182)` `#BFB0B6` | body/secondary copy (465 nodes) |
| `--neutral-900` | `rgb(221,213,216)` | |
| `--neutral-1000` / `--elements-highem` | `rgb(243,241,242)` `#F3F1F2` | primary text (738 nodes) |
| `--elements-midem-alpha` | `rgba(255,255,255,.56)` | "/ min" unit suffix |
| `--elements-lowem-alpha` | `rgba(255,255,255,.36)` | |
| `--elements-highem-alpha` | `rgba(255,255,255,.82)` | hovered tabs, active segment text |
| `--primary-0` | `rgb(21,15,18)` | text on pink badge |
| `--primary-100` | `rgb(30,21,28)` `#1E151C` | text on pink buttons; section icon tile bg |
| `--primary-200` | `rgb(63,39,49)` `#3F2731` | profile tab-bar bottom rule |
| `--primary-300` | `rgb(126,78,98)` | |
| `--primary-400` | `rgb(177,92,126)` | |
| `--primary-500` | `rgb(220,115,157)` `#DC739D` | hovered outline borders |
| **`--primary-600` / `--controls-primary` / `--elements-accent`** | **`rgb(255,159,198)` `#FF9FC6`** | THE accent: CTAs, active tab underline, badges, icons |
| `--primary-700` / `--controls-primary-hovered` | `rgb(255,184,213)` `#FFB8D5` | primary hover |
| `--primary-800` | `rgb(251,202,222)` `#FBCADE` | outline-button text |
| `--primary-900` | `rgb(253,218,233)` | |
| `--border-primary` | `rgba(177,92,126,.7)` | pink hairline (primary top lip, outline buttons, icon tiles) |
| `--border-interactive-alpha` | `rgba(243,172,201,.24)` | secondary button borders; also used as chip *fill* |
| `--border-interactive-alpha-hovered` | `rgba(243,172,201,.32)` | |
| `--border-separator` | `rgba(223,187,202,.08)` | header rule, inputs, panels |
| `--border-separator-emphasized` | `rgba(223,187,202,.16)` | |
| `--controls-danger` | `rgb(252,96,98)` `#FC6062` | negative % change |
| `--controls-success` / `--elements-success` | `rgb(159,255,163)` / `rgb(102,238,147)` | positive change |
| `--tertiary-600` | `rgb(92,200,255)` `#5CC8FF` | verified tick |
| `--controls-secondary` | `rgb(255,255,230)` (cream) | unused on home; cream `#FFFFE3` appears in the banner geometry |
| `--others-*` | blue `#506BF6`, green `#23E766`, lime `#AEEF43`, orange `#F16445`, pink `#EF4396`, turquoise `#23DBE7`, violet `#AA87F5`, yellow `#F3BE37` | category/illustration palette |
| `--glow-l` / `--glow-m` / `--glow-error` | `0 0 8px rgba(255,255,255,.45)` / `0 0 4px rgba(255,255,255,.32)` / `0 0 8px rgba(226,43,76,.45)` | defined, not seen on home |
| `--dropshadow-button` | `0 0 8px rgba(0,0,0,.24)` | |

**No box-shadows are used on home** (shadow tally empty). Depth comes from hairline borders, translucent black glass and backdrop blur.

### Gradients (exact)
- Hero backdrop SVG (1920×680, `viewBox 0 0 1920 680`, absolutely positioned bottom-right; `-right-1/2` on mobile):
  - Base rect `#000`.
  - Glow: `<ellipse cx=1082.5 cy=673.5 rx=709 ry=302.5 fill=#FF9FC6 fill-opacity=.2>` under a Gaussian-blur filter (`filter0_f_*`). A pink haze rising from the bottom-centre-right.
  - Pattern: about 108 **hourglass outlines** (the logo's hourglass silhouette, rounded corners) in a grid, column pitch **187.4px** and row pitch **124.29px**. `stroke-width .329`, each stroked with `linearGradient #FF9FC6 → #995F77`.
  - Pattern mask: a horizontal alpha gradient across the 1440 box, `#D9D9D9 0 → silver .7 @11.2% → #A6A6A6 .5 @50% → #8D8D8D .25 @72.4% → #737373 0 @100%`. The pattern is strongest just left of centre and fades to nothing at both edges.
- Hero card-image scrim: `linear-gradient(rgba(0,0,0,0) 10%, rgba(19,13,16,.25) 55%, rgb(19,13,16) 95%)` (note the plum-black `#130D10`).
- Hero edge fades: top `linear-gradient(#000, transparent)` 140px tall (100px md; 160px phone at `top:224px`); bottom `linear-gradient(to top, #000, transparent)` 170px (120 md / 60 phone).
- Carousel edge fades: left `linear-gradient(to right, #000, transparent)` 90px wide × 412px; right "next" arrow sits on `linear-gradient(to right, transparent, #000, #000)` 72px.
- Creator-card hover overlay (`bg-creatorCardOverlay`): `linear-gradient(1turn, #000, rgba(0,0,0,.9) 12.71%, rgba(0,0,0,.267) 49.23%, rgba(0,0,0,.1) 63.53%)`.
- "Fan favorite" banner pill: `bg-[#FF9FC61F]` = `rgba(255,159,198,.12)`.

## 3. Type

Tracking is `normal` everywhere except the display face and one 20px label. No uppercase transforms: display copy is typed in caps.

| role | family | desktop | phone |
|---|---|---|---|
| Hero H1 ("TIME IS MONEY.") | fatFrank 900 | 48/48, ls −1.2px (−0.025em), left aligned | 32/36, ls −0.8px, centred |
| Step heading (How it works) | fatFrank 900 | 24/32, ls −0.6px, centred | same |
| Hero sub | basis 400 | 18/24, `#BFB0B6`, max-w 540px, mt 20 | 16/20, centred |
| Section title ("Top Creators") | basis 500 | 18/24 (tabs 16/24 w500) | 16/20 w500 |
| Section subtitle | basis 400 | 16/18, `#BFB0B6`, mt 4 | 14/18, mt 6 |
| Category tab label | basis 500 | 16/24, inactive `#938088`, active `#F3F1F2` | |
| Card name | basis 500 | 18/24 | 16/20 |
| Card bio | basis 400 | 16/20, `#BFB0B6`, 3-line clamp, fixed h 60 | 14/18, h 54 |
| Card price | basis 400 | 18/24 + "/ min" 16/20 at 56% white | 16/20 + 12/16 |
| Hero mini-card text | basis 500 | 18/24 name/price; unit 16 | 10/15 and 9/13.5 |
| Buttons | basis 500 | primary L 18/24; M 16/24; S 14/20 | primary 14/20 |
| Badge ("Top Expert") | basis 400 | 14/20 | |
| "How it works" pill | basis 400 | 20/28, `#BFB0B6` | |
| Profile name | basis 400 | 28/36 | |
| Trade panel title | basis 400 | 22/32; price 22/32 w500-ish | |
| Category chip | basis 400 | 12/16, `#BFB0B6` | |
| Inputs | basis 400 | 18/28 | |

Character: grotesk at **regular/medium only** (no bold in UI), with a single blunt, heavy display face for slogans. Prices sit large with a quiet unit suffix.

## 4. Layout

- Shell: sticky header (h 72 desktop, 64 phone, black, bottom rule `1px rgba(223,187,202,.08)`), then main. Phone adds a **fixed bottom tab bar** (Home / Notifications / Chats / Calls / Portfolio). There is **no footer** on the explore page (it ends with `pb-36` = 144px).
- Header inner: `h-14 px-4 lg:px-10` (40px gutters); left group gap 40 (logo 153×32, search 256×40); right "Get started".
- Content gutters: section headers `px-6 lg:px-20` (24 / **80px**); rows start at x=80.
- Hero: full-bleed `max-w-[1920px]`, h **680px** desktop. Flex row, `justify-between`, `gap-x-5` (60 at 2xl). Left text block `px-20` (`2xl:px-[120px]`), vertically centred. Right: two drifting card columns (each 274 wide, gap 24) inside `lg:pr-[260px]`, plus a 96px rail on the left holding the floating "36%" chip. A second chip ("49%") floats at the far right. Phone: text block first (black bg, centred, `px-6 py-6`), then a 360px-tall card area below.
- Category tab strip: horizontal scroller, tabs `px-4 py-6` with icon on top (24px) and label below, gap 20, 2px pink underline on active, right-edge fade plus 32px round "next" button.
- Creator rows: horizontal snap scrollers (`snap-start`, item basis 232px lg / 158px phone, gap 12 lg / 8 phone). The row is 400px tall.
- Section rhythm: **560px per section** (top-to-top: 939, 1883, 2443, 3003…). Header row 80 (py 12), card row 400, about 80 trailing space.
- "How it works": centred `max-w-screen-2xl` block, radius 20, p 24. Pill label, then `grid-cols-3 gap-x-3` (phone: stacked), each column `pt-10 pb-12 px-3`, icon 40px pink, heading, 2-line description (h 40).
- Profile page: 2-column. Left content 980px (avatar 180 r20, name, bio, stars, tabs, banner, sections). Right **sticky trade rail** ~412px (`px-5 py-3` card, 396 inner) with stacked panels.

## 5. Sections in order (home = /explore)

1. **Header**: hourglass-circle mark plus "TIME.FUN" wordmark (pink dot). Search button styled as an input with a `⌘ K` keycap. Right: outline "Get started" (S size). Phone: icon-only search, mark collapses to the circle.
2. **Hero** (680px): left "TIME IS MONEY." (fatFrank 48), one-line value prop, 210×56 primary "Explore creators" (anchor to `#categories-list`; a 2-col grid of 210px buttons reserves a second slot). Right: two vertical columns of glass creator cards (image, name, price/min, bio) drifting in opposite directions (see Motion). Translucent pink "▲ 36%" / "▲ 49%" growth chips float over them. Hourglass line-pattern and pink glow behind, with black fades top and bottom.
3. **Category tabs**: All Creators · Top Creators · Founders · Influencers · Investors · UI/UX Design · Athletes · Solana · Musicians · Media & Marketing… Each has an icon above its label.
4. **"Top Creators / Featured Creators"** row: 56px icon tile + title/subtitle on the left, "See all ›" on the right, then the creator card carousel.
5. **How it works**: pill, then 3 columns: FIND A CREATOR / BUY THEIR TIME / CONNECT, each with a pink line icon (magnifier, hourglass, waving hand).
6. Repeating category rows: Founders, Influencers, Investors, UI/UX Design, Athletes, Solana, Musicians, Media & Marketing, Time.fun Team, Companies. Same row pattern, each with its own icon tile.

Inner page (`/Ansem` profile): header; avatar 180px r20; name 28px + blue verified tick + grey category chip ("Founders"); bio; 5-star rating, review count and response rate separated by `·`; tabs About Me / Market / Auctions (18/28 w500, 2px pink underline, rule `#3F2731`); **"Fan favorite creator" banner**; "Get access to {name}" section; right trade rail (Sell tab, "Sell minutes", price + %, amount input + Minutes|USD segmented toggle, 15 min / 30 min / Max quick chips, Available Balance row, full-width pink "Login", info note); "Your position" card; "Award pool" card; "Reviews" card; then "Explore similar creators" carousel.

## 6. Components (exact CSS)

### Buttons (shadcn base: `inline-flex gap-1.5 items-center justify-center font-medium transition-colors duration-300` (bezier .4,0,.2,1), `focus-visible:ring-1 ring-foreground ring-offset-2`)
- **Primary L** (hero): h 56, px 24, radius **14px**, bg `#FF9FC6`, text `#1E151C` 18/24 w500, `border-top: 1px solid rgba(177,92,126,.7)` (top edge only, a subtle darker lip). Hover bg `#FFB8D5`. Disabled bg `--elements-disabled`, text neutral-300.
- **Primary M** (trade "Login"): h 48, px 18, radius 12, same colours, `border-top: 2px solid rgba(177,92,126,.7)`.
- **Primary S** (phone hero): h 40, px 12, radius 10, 14/20.
- **Outline-pink S** ("Get started"): h 40, px 12, radius 10, bg `#110E0F`, `1px solid rgba(177,92,126,.7)`, text `#FBCADE` 14/20 w500. Hover: border `#DC739D`, text `#FF9FC6`.
- **Secondary M** ("See all", quick chips): h 48 (chips 40), px 18 (chips 12), radius 12 (chips 10), bg `#110E0F`, `1px solid rgba(243,172,201,.24)`, text `#F3F1F2` 16/24 w500, trailing 20px caret (ml 6). Hover: border `.32` alpha, bg `#171214`, text midem.
- **Round icon button** (carousel next): 32×32, radius 9999, bg `#2A2225`, `border-top 1px rgba(243,172,201,.24)`. Enters with `enter .3s`.

### Header search ("command" trigger)
256×40, radius 10, bg `#110E0F`, `1px solid rgba(223,187,202,.08)`, padding `4px 4px 4px 12px`, gap 6. Magnifier icon, "Search" placeholder, then a right keycap block showing `⌘ K`. Hover bg `#150F12`. Transition `width,height,padding,colors .15s` (it can expand).

### Category tab
`flex-col gap-2 px-4 py-6`, 16/24 w500, inactive `#938088` (hover `rgba(255,255,255,.82)`), active `#F3F1F2`, icon `#FF9FC6`, `border-bottom: 2px solid #FF9FC6`. Inactive border transparent.

### Section header icon tile
56×56 (40 phone), radius 14, bg `#1E151C`, `1px solid rgba(177,92,126,.7)`, icon 32px (24 phone) fill `#BFB0B6`. Gap to text 20 (12 phone).

### Creator card (carousel)
- Wrapper `<a class=group>`, then a frame: `border 1px transparent; padding 6px; radius 36px`. On hover the border becomes `rgba(177,92,126,.7)` (300ms ease-out).
- Image: 220×220 (146 phone), radius 28 (20 phone), overflow hidden. Hover: `img scale(1.07)` plus overlay fades in (creatorCardOverlay gradient), 300ms `cubic-bezier(0,0,.2,1)`.
- Badge "Top Expert": absolute bottom-left 10px, h 26, `pl-2 pr-2.5`, radius full, bg `#FF9FC6`, text `#150F12` 14px, star icon 16. Hover: `translateY(-24px)`.
- Text block: `mt-1.5 p-3 space-y-2`. Hover: `translateY(-42px)` (slides up over the image). Row 1: name 18 w500 + blue tick 16 on the left, ★ + rating on the right. Row 2: bio 3-line clamp. Row 3: price 18 + "/ min" (56% white) on the left, % change on the right (`#FC6062` red / white `0.00%`).
- Revealed on hover: a full-width pink **"View Profile"** button at the bottom (see `tf-row-hover.jpg`).

### Hero glass card (marquee)
- Outer: radius **40px** (30 md, 22 phone), padding 12 (9 / 6), `bg rgba(0,0,0,.6)`, `1px solid rgba(255,255,255,.08)`, `backdrop-filter: blur(12px)`.
- Media: 248×330 (186×248 md, 140×185 phone), inner image radius 28 (21 / 16) with the plum scrim gradient.
- Info overlay pinned bottom, h 120 (88 / 66), padding 12. Hover (lg): image opacity → 0 (100ms), overlay `height → 100%` (100ms ease-out) and switches to `justify-between py-5`, revealing price·change, ★ rating · "100% response rate" and the bio. This is a **flip-to-details** effect.

### Growth chip (hero)
h 40, `pl-2.5 pr-3`, gap 6, radius full, bg `rgba(243,172,201,.24)`, `1px solid rgba(223,187,202,.08)`, `backdrop-filter: blur(12px)`, pink up-triangle icon 24 + "36%" 18/24 w500.

### Pill label ("How it works")
h 36, px 16, radius full, bg `#1C1719`, text `#BFB0B6` 20/28.

### Profile/trade components
- Category chip: h 22, px 8, radius full, bg `#1F191B`, `1px solid #241E20`, 12/16 `#BFB0B6`.
- Trade tabs track: h 44, p 4, gap 6, radius 8, bg `#1C1719`.
- Input: h 44, p 12, radius 12, bg `#171214`, `1px solid rgba(223,187,202,.08)`, 18/28, `caret-color: #FF9FC6`.
- Segmented toggle: track p 4 gap 6 radius 12, bg `#110E0F`, separator border. Active segment bg `#241E20`, `border-top 1px rgba(223,187,202,.08)`, radius 8, text 82% white 14/20 w500. Inactive `#938088`.
- Balance row: p 16, radius 12, bg `#1C1719`, label 14/18 `#938088`.
- Info card ("Your position"): bg `#110E0F`, radius 14, `px-6 py-4`, rows `py-2` with label `#938088` and value right-aligned.
- Avatar: 180 (120 phone) square, radius 20.
- **"Fan favorite creator" banner**: h 66, radius 8, bg `#110E0F`, separator border, centred content (pill + "One of the most loved creators…" + stars). Flanked left and right by **geometric quarter-circle clusters** in `#FF9FC6`, `#FFFFE3` (cream) and 10%-opacity pink: Bauhaus-like tiles about 22px per cell (inline SVG 109×66 and 66×58). The pill: h 32, px 12, gap 8, radius 12, bg `rgba(255,159,198,.12)`, heart icon `#BFB0B6`.

### Phone bottom tab bar
Fixed, h 72 items, 5 equal links `flex-col items-center pb-2`. Active children `text-elements-accent` (`#FF9FC6`); inactive children `#C6B8BE80` (50% alpha). Labels about 11px.

### Icons
Phosphor fill (256 grid), 16/20/24/32/40px. Pink fill for feature icons, `#BFB0B6` for tiles, `#5CC8FF` for the verified tick.

### Dividers
Only hairlines: `rgba(223,187,202,.08)` (separator) or `#3F2731` (tab rule). No section dividers on home; separation is whitespace.

## 7. Motion (verified)

| what | trigger | spec | evidence |
|---|---|---|---|
| Hero card columns | always | `animation: scroll-up 60s linear infinite` / `scroll-down 60s linear infinite`. `@keyframes scroll-up {0%,100%{transform:translateY(0)} 50%{translateY(-50%)}}`; scroll-down is the inverse (starts at −50%). −50% of the 680px column = **340px ping-pong over 30s each way (~11.3 px/s)**. Columns move in opposite directions. | transform sampled −115.2px → −149.2px over 3.0s (34px ≈ 11.3px/s) |
| Hero card hover | hover (lg) | image wrapper `opacity 0`, `transition-opacity 100ms`; info panel `height 120px → 100%`, `transition height 100ms ease-out`; contents switch from "name + price" to "price · change / rating · response rate / bio" | frames `mq-0` vs `mq-hover-120` (complete by 120ms) |
| Carousel card hover | hover | 300ms `cubic-bezier(0,0,.2,1)` on: frame border transparent → `rgba(177,92,126,.7)`; img `scale(1.07)`; overlay opacity 0 → 1; badge `translateY(-24px)`; text block `translateY(-42px)`; "View Profile" button revealed | computed styles after hover; `tf-row-hover.jpg` |
| Buttons | hover | colour/bg/border, 300ms `cubic-bezier(.4,0,.2,1)` | computed |
| Tabs/links | hover | text colour 300ms | |
| Search trigger | width/padding | 150ms | |
| Carousel arrow, popovers | mount | `enter .3s ease` (tailwindcss-animate) | |
| Defined but not seen firing | `fade-in-up` (0→1, translateY 10px→0), `slideInBottom` (translateY 30%), `slideInTop` (−20%), `fadeIn`, `dotFade` (typing dots), `loader` / `loader-inner` (hourglass flip loader: rotate 0→180→180→360 while fill height 0→100%→100%→0, a sand-timer spinner), `ping`, `pulse`, `bounce`, accordion/collapsible, Sonner swipe | stylesheet |

No scroll-linked animation, no smooth-scroll library, no parallax.

## 8. Small details

- Plum-tinted neutrals: every grey has a pink cast (e.g. `#938088`, `#BFB0B6`, `#110E0F`). Never pure grey.
- The primary button carries only a **top border** in a darker pink, a tiny bevel/lip.
- Black edge fades over every horizontal scroller and over the hero top and bottom, so content dissolves into black instead of being cropped.
- Glass is used only in the hero (60% black + 12px blur).
- Brand motif reuse: the hourglass appears in the logo mark, the hero line pattern, the "Buy their time" icon, and the loader keyframes.
- Prices are always written "`$0.49 / min`" with a quieter unit.
- Copy tone: punchy slogan in caps ("TIME IS MONEY."), then plain functional lines ("Get instant access to and invest in your favorite creators & experts."). Step headings are 2–3 word imperative caps ("FIND A CREATOR", "BUY THEIR TIME", "CONNECT"). Category subtitles are short benefit lines ("Get advice from proven entrepreneurs", "Pitch your product or get advice on raising").
- Imagery is all user avatars (pixel-art NFTs, cartoons, photos). The brand itself has no illustration style beyond the geometric quarter-circle tiles and line icons.
- Selection, scrollbar and focus: no custom `::selection`. Focus is a shadcn `ring-1 ring-foreground ring-offset-2`. Scrollbars are hidden on carousels (Radix ScrollArea).
- Cursor: default.

## 9. CSS recipes (signature pieces)

```css
:root{
  --bg:#000; --base:#110E0F; --base-alt:#171214; --emph:#1C1719; --float:#241E20;
  --hi:#F3F1F2; --mid:#BFB0B6; --low:#938088; --unit:rgba(255,255,255,.56);
  --pink:#FF9FC6; --pink-hover:#FFB8D5; --pink-ink:#1E151C; --pink-line:rgba(177,92,126,.7);
  --line:rgba(223,187,202,.08); --line-pink:rgba(243,172,201,.24);
}
/* display slogan */
.tf-display{font-family:"Fat Frank",sans-serif;font-weight:900;font-size:48px;line-height:1;letter-spacing:-.025em;color:var(--hi)}
@media(max-width:767px){.tf-display{font-size:32px;line-height:36px;text-align:center}}

/* primary CTA with top lip */
.tf-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:56px;padding:0 24px;
  border-radius:14px;background:var(--pink);color:var(--pink-ink);font:500 18px/24px "Basis Grotesque",sans-serif;
  border:0;border-top:1px solid var(--pink-line);transition:background-color .3s cubic-bezier(.4,0,.2,1)}
.tf-btn:hover{background:var(--pink-hover)}
.tf-btn--outline{height:40px;padding:0 12px;border-radius:10px;background:var(--base);color:#FBCADE;
  border:1px solid var(--pink-line);font-size:14px;line-height:20px}
.tf-btn--outline:hover{border-color:#DC739D;color:var(--pink)}

/* drifting hero columns */
@keyframes tf-up{0%,100%{transform:translateY(0)}50%{transform:translateY(-50%)}}
@keyframes tf-down{0%,100%{transform:translateY(-50%)}50%{transform:translateY(0)}}
.tf-col{display:flex;flex-direction:column;gap:16px;padding:16px 0;height:680px}
.tf-col--up{animation:tf-up 60s linear infinite}
.tf-col--down{animation:tf-down 60s linear infinite}

/* glass hero card */
.tf-glass{border-radius:40px;padding:12px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.08);backdrop-filter:blur(12px)}
.tf-glass__media{border-radius:28px;overflow:hidden;position:relative;transition:opacity .1s}
.tf-glass__media::after{content:"";position:absolute;inset:0;
  background:linear-gradient(rgba(0,0,0,0) 10%,rgba(19,13,16,.25) 55%,#130D10 95%)}
.tf-glass__info{position:absolute;inset:auto 0 0;height:120px;padding:12px;transition:height .1s ease-out}
.tf-glass:hover .tf-glass__media{opacity:0}
.tf-glass:hover .tf-glass__info{height:100%;display:flex;flex-direction:column;justify-content:space-between;padding-block:20px}

/* floating growth chip */
.tf-chip{display:flex;align-items:center;gap:6px;height:40px;padding:0 12px 0 10px;border-radius:999px;
  background:rgba(243,172,201,.24);border:1px solid var(--line);backdrop-filter:blur(12px);font:500 18px/24px sans-serif}

/* carousel creator card hover choreography */
.tf-card{border:1px solid transparent;padding:6px;border-radius:36px;transition:border-color .3s cubic-bezier(0,0,.2,1)}
.tf-card:hover{border-color:var(--pink-line)}
.tf-card img{transition:transform .3s cubic-bezier(0,0,.2,1)} .tf-card:hover img{transform:scale(1.07)}
.tf-card__shade{position:absolute;inset:0;opacity:0;transition:opacity .3s cubic-bezier(0,0,.2,1);
  background:linear-gradient(0deg,#000,rgba(0,0,0,.9) 12.71%,rgba(0,0,0,.267) 49.23%,rgba(0,0,0,.1) 63.53%)}
.tf-card:hover .tf-card__shade{opacity:1}
.tf-card__body{transition:transform .3s cubic-bezier(0,0,.2,1)} .tf-card:hover .tf-card__body{transform:translateY(-42px)}

/* section icon tile */
.tf-tile{width:56px;height:56px;border-radius:14px;background:var(--pink-ink);border:1px solid var(--pink-line);display:grid;place-items:center}

/* hourglass-pattern hero backdrop: inline SVG. Grid of hourglass outlines
   (pitch 187.4 x 124.3), stroke .33px with gradient #FF9FC6 -> #995F77, masked by a horizontal
   alpha ramp 0 -> .7 @11% -> .5 @50% -> .25 @72% -> 0; plus a blurred #FF9FC6 20% ellipse
   (rx 709, ry 302) sitting on the bottom edge. Black fades of 140px top and 170px bottom over it. */

/* edge fade for scrollers */
.tf-fade-l{position:absolute;inset-block:0;left:0;width:90px;background:linear-gradient(to right,#000,transparent);pointer-events:none}
```
