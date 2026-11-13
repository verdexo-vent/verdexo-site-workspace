# Bags (bags.fm) — design-language dissection

## 0. Identification and attribution (read first)

- **Which product:** kree8.studio's client strip includes a logo with alt "bags" (`.../legacy/brands/bags.svg`). Rendered, it is a **bright-green money bag with a "$"** plus a heavy, wide, slate-blue **"BAGS"** wordmark. That matches **Bags, the Solana memecoin launchpad and trading app** (bags.fm, Bags Holdings, Inc.; iOS app "BAGS: Trade Coins", id6473196333; Android `com.bags.bagsfm`). The web search for "kree8 bags" found nothing, so the identification rests on the logo match.
- **Brand era matters.** That green-bag logo is the **older Bags brand**:
  - Wayback Dec 2024: bags.fm was a black splash with the heavy "BAGS" wordmark and App Store / Google Play badges (the app came first).
  - Aug–Dec 2025: a neon-green ("Verify with X", "new coin") web version.
  - **Today (Oct 2026):** bags.fm is a monochrome white-on-black web app. The mark is a plain white bag silhouette, the only colour is a soft mint `#86EFAC`, and the font is Open Runde.
- **The current App Store screenshots still use the green-bag brand** (green `#02FF40`, hot pink `#FF028B`, a heavy extended display face for "BAGS", "BUY", "SELL" and "ADD CASH"). kree8 sells "App Shots", "Mobile App" and "Branding" as services.
- **Most plausible kree8 work (unconfirmed):** the **Bags mobile app UI and/or its App Store screenshot set and green-bag brand mark (2024–25)**. The **current bags.fm web app looks like an in-house product evolution** (Tailwind tokens named `--bags-*`, Privy and Apple-Pay-style `--pay-*` tokens, react-fast-marquee, generic Radix bits). It does not visibly carry the green brand. Treat any kree8 attribution of the current website as **unlikely and unverified**. Both are documented below because the brief asked for the live home page.

Frames and sheets: `tools/out/bags-home-d/`, `bags-home-m/`, `bags-probe2-d/` (t0–t48 timed frames), `bags-stack-frames.jpg`, `bags-load.jpg`, `bags-d-sheet.jpg`, `bags-m-sheet.jpg`, `bags-wb-sheet.jpg` (2024–25 archive), `bags-earn-d/`, `bags-about-d/`. App Store shots: `tools/out/bags-appshots.jpg`, `tools/out/bags-appshots-big.jpg`; kree8 logo renders: `tools/out/kree8-logos-bags-timefun.png`.

---

## A. Current web app (bags.fm, live 2026-10-28)

### 1. Stack, motion, fonts
- **Next.js** (App Router chunks, `next/font/local`), **Tailwind v4** (oklab colour output, `in oklab` gradient interpolation, `@min-[1024px]:` container queries), Radix tooltip (`data-slot=tooltip-trigger`), **Privy** auth (`--privy-*`), **TradingView** `charting_library.standalone.js`, **react-fast-marquee** (`rfm-marquee`), `react-loading-skeleton`, react-hot-toast (`go…` keyframes), Intercom.
- **Motion:** **Framer Motion** for the notification stack and the digit roll. This is inferred: inline `style` transforms change per rAF frame with spring overshoot. There is no `window.gsap`. CSS keyframes handle the rest. No Lenis, Lottie, Three or canvas on home.
- **Icons:** Lucide (e.g. `lucide-zap`) plus custom filled nav glyphs (home, bag, candlestick bars).
- **Fonts** (self-hosted OTF/TTF):
  - **`openRunde`** (Open Runde, a rounded Inter derivative) 400/500/600/700. The only face rendered on home (316 text nodes).
  - `openBags` 400–1000: a custom family, declared but **not rendered** on home.
  - `padaloma` (Padaloma, a heavy extended display face): declared but **not rendered** on home. It is almost certainly the "BAGS" / "BUY" / "SELL" display face of the app brand.
  - Note: Tailwind `font-semibold` renders at weight 700 in many places (computed `fontWeight 700` on `font-semibold` classes). Open Runde 600 and 700 are both loaded.

### 2. Colour (dark theme; `<html class="dark">`)
`.dark` tokens (exact):

| token | value | role |
|---|---|---|
| `--bags-background` | `#0A0A0A` | page, sidebar, row avatar inset, mobile tab bar |
| `--bags-surface` | `#1A1A1A` | hero card, trending cards, Pulse columns, search |
| `--bags-surface-raised` | `#202020` | |
| `--bags-foreground` | `#FFFFFF` | text; **primary button fill** (white pill) |
| `--bags-border` | `#FFFFFF1A` (10%) | sidebar rule, column header rule, search 2px border |
| `--bags-green` | **`#86EFAC`** | only accent: quick-buy pill, bonded progress, "16h" age, % up, "0% bonded" |
| `--bags-red` / `--bags-error` | `#EB4D5C` | % down, sell-side bar |
| `--bags-pink` | `#FF028B` | (legacy brand pink, matches app SELL) |
| `--bags-orange` / `--bags-yellow` | `#FF3F02` / `#FFD702` | |
| `--bags-dark-green` / `-red` / `-pink` | `#004511` / `#4B0012` / `#3D1125` | tinted badge backgrounds |
| `--bags-grey-muted` | `#FFF9` (60%) | collapse-button icon |
| `--bags-grey-medium` | `#7D8087` | |
| `--bags-grey-light` | `#B3B3B3` | inactive mobile tab icons |
| `--bags-grey-extra-dark` | `#1A1A1A` | conic ring track, stacked-notification fill |
| `--input` | `#141414` | |
| `--bags-shadow-inset` / `-sm` | `inset 0 1px 0 #ffffff0f` / `inset 0 1px 0 #ffffff0a` | top highlight on buttons and inputs |
| `--bags-scrollbar-track/thumb` | `#1A1A1A` / `#0A0A0A` | |
| `--radius` | `.625rem` | |
| `--pay-*` | Apple-style system greys (`#1C1C1E`, `#2C2C2E`, positive `#30D158`, negative `#FF453A`) | deposit/pay sheet |

**White-alpha ladder** (the real palette, used as `text-bags-foreground/NN` and `bg-bags-foreground/[0.NN]`):
- Text: 100% primary, **70%** labels ("Creator Earnings"), **60%** inactive pill text, **50%** captions, **45%** stat labels / inactive tabs / CA text, **40%** "V"/"MC" micro-labels, **35%** decimals of the big number / placeholders, **30%** footer links (hover 60%).
- Fills: **3%** row hover, **4%** segmented track / trending image placeholder, **5%** skeleton blocks (234 of them, pulsing), **6%** wallet-chip bg / inactive mobile tab bg / card borders, **7%** micro-tags ("Tax 2%", "SOL"), **8%** hero border / nav hover, **10%** active pill bg.
- MC value can be tinted `#6D8CFF` (blue) for highlighted market caps.

**Gradients:**
- Sticky top bar: `linear-gradient(rgba(10,10,10,.95) 0, rgba(10,10,10,.6) 50%, transparent 100%)` (Tailwind `from-bags-background/95 via-/60 to-transparent`). This is a **fade header**, not a solid one.
- Marquee edge masks: `linear-gradient(to right in oklab, #0A0A0A, transparent)` and the mirror, 64px (`sm:w-16`) / 32px phone.
- **Bonding ring:** `conic-gradient(var(--bags-green) Xdeg, var(--bags-grey-extra-dark) Xdeg)` on a 66px squircle (`border-radius:30%`), with a 2px inset `#0A0A0A` and the 62px token image inside.
- Name truncation: `mask-image: linear-gradient(to right, black calc(100% - 16px), transparent)`.
- Earn page glow: `bg-bags-green/12` circle 420px, `filter: blur(120px)`, at `top:-96px` centred, behind the card (`isolate`, `-z-10`).

### 3. Type (all Open Runde)
| role | desktop | phone |
|---|---|---|
| Hero number | **76px / 0.95 (72.2px), w700, ls −0.04em (−3.04px), `tabular-nums`**; decimals in 35% white | 44px / 41.8, ls −1.76px (64px at `sm`) |
| Page H1 (Earn "Log in to see your earnings.") | 28/35 w700 ls −0.7px (24 on phone) | |
| About H1 | 36/40 w700 | |
| Section title ("Trending") | 15/20 w700 ls −0.3px | |
| Sidebar nav | 20/26 w500 (active w700) | |
| Primary button | 16/24 w700 (sidebar Launch 17/25.5) | |
| Stat value | 17/17 w700 tabular | |
| Hero label / caption | 13/19.5 w700 at 70% / 50% | |
| Stat label | 12/18 w700 at 45% | |
| Token symbol | 14 / 1 w700; name 12 at 45% | |
| Row metrics | 12/14 w600 ls −0.12px tabular; labels 10px w600 at 40% | |
| Micro tag | 10px w700 at 75% | |
| CA / address | 9px w500 at 45% | |
| Pill tabs | 12/18 w700 ls −0.12px (phone 15/22.5) | |
| Footer | 11/16.5 w500 at 30% | |

Character: one rounded grotesk at high weights, **tight negative tracking on big numerals**, tabular figures everywhere, hierarchy carried by white opacity rather than colour.

### 4. Layout
- **Desktop:** fixed left **sidebar 320px** (`border-right 1px #FFFFFF1A`; logo 32px at the top; nav list gap 2; Launch pill 295×52; Docs and a profile pill pinned to the bottom). Collapse button: 32px circle straddling the sidebar edge at top 16.
- Main column: content box 1056px wide at x=352 (32px gutter), `flex-col gap-40`.
- Top bar (sticky gradient): search pill 526×48, filter button 66×48, right-aligned "+ Launch" (128×44) and "log in" (90×52).
- Pulse board: `grid-cols-3 gap-x-4` of columns 341px wide. The board height is `min(880px, 100vh − 88px)` (min 560) at ≥1024 container width. **Each column scrolls internally**, so the page itself is short (1422px).
- Footer: `border-top`, © left, links centre-right, store badges right.
- **Phone (390):** sidebar removed; header is the bag logo left plus "log in" right over the gradient. Hero card full width (16px gutters) with the number at 44px and stats in a 2-col grid. Trending marquee continues. The Pulse/Trending toggle and filter sit in one row, then **New / Soon / Bonded** become big pills (h 40, 15px) switching a single list. A **fixed bottom bar** (h 73, `pt-3 pb-4 px-3`, `border-top`) holds Home · Search · **+ (white rounded-square)** · Swap · Avatar.

### 5. Sections (home, in order)
1. **Top bar**: search ("Search coins", 35% placeholder), sort/filter button, "+ Launch" (white), "log in" (white).
2. **Creator Earnings hero card** (`<header>`, r24, p32, bg `#1A1A1A`, border 8% white): label with bag glyph; **giant live dollar total with rolling digits**; caption "1% of every trade, earned by creators"; three stats (Volume / Creators funded / Traders, gap 48); top-right **stacked live-notification cards** (300px wide) cycling fee earnings ("@user · $262.49K from $GAS · Fees shared with BagsAMM"); bottom-right "+ Launch".
3. **Trending**: H2 plus an infinite horizontal **marquee** of 240×100 token cards, edge-faded.
4. **Pulse / Trending** segmented pill.
5. **Pulse board**: three columns, **New**, **Soon** and **Bonded**, each with a 44px header (title + count) and a scrolling list of 118px token rows.
6. **Footer**.

Inner page sampled: **/earn**, an empty-state card (r24, `#1A1A1A`, 8% border) with a blurred green radial glow, bag glyph, 28px headline "Log in to see your earnings.", 2-line 50% copy and a white "Log in" pill. /about is plain prose (36px H1, 24px H2s, 16/26 body), with nothing distinctive.

### 6. Components (exact)
- **White pill button** (Launch, log in): bg `#FFF`, text `#0A0A0A` 16/24 w700, radius full, h 44 (`px-6`) or 52 (`py-3.5 px-6`), `box-shadow: inset 0 1px 0 rgba(255,255,255,.04)`. **Hover `opacity:.8`; active `scale(.96)`**, transition 150ms `cubic-bezier(0,0,.2,1)` on opacity/transform/colour. Below `sm` the Launch button becomes a **44×44 squircle (`border-radius:30%`)** with only the plus icon.
- **Sidebar Launch**: 295×52, white, radius full, 17/25.5 w700.
- **Nav item**: `px-3 py-3`, gap 20, radius full, 26px icon, 20px label; hover bg 8% white, 150ms.
- **Search**: h 48, `px-3`, radius full, bg `#1A1A1A`, `border 2px #FFFFFF1A`, inset top highlight 6%. **Focus-within border becomes `#86EFAC`.** Input 16px w600, placeholder 35%.
- **Filter button**: 66×48, radius 20, bg `#1A1A1A`, 2px 10% border, shadow `0 1px 2px rgba(0,0,0,.05)`, icon at 70%.
- **Collapse button**: 32px circle, bg `#0A0A0A`, 1px 10% border, icon 60% (hover: surface bg, white icon).
- **Hero card**: r24, p32 (24 phone), `#1A1A1A`, `1px solid rgba(255,255,255,.08)`, `isolation:isolate; overflow:hidden`.
- **Notification stack card**: 300w, r16, `1px #FFFFFF1A`, bg `rgba(26,26,26,.95)`, `backdrop-filter: blur(24px)`, `box-shadow: 0 0 0 1px rgba(255,255,255,.04), 0 8px 32px rgba(0,0,0,.18)`, `px-4 py-3 / sm:p-3.5`. Content: 38–42px round avatar with an 18–20px squircle token badge at bottom-right (2px border), 13px w600 handle, an X-logo chip (16px, r6), verified tick, then "bag-icon $value from $TICKER" and a 50% "Fees shared with …" line.
- **Trending card**: 240×100, p8, r16, `#1A1A1A`, border 6% white (hover 20%), 84px r14 image tile (4% placeholder), text column `pl-3`: ticker 15/20 w700 ls −0.3px; price 12px w600 + ▲/▼ % in green/red; bottom "Vol" and holders icon at 45%.
- **Segmented pill** (Pulse/Trending): track bg 4% white, p 2, gap 2, radius full. Items `px-3 py-1.5` 12px w700; active bg 10% white + white text; inactive 45%.
- **Pulse column**: r16, `#1A1A1A`, 6% border. Header h 44 `px-3` with bottom border 10%.
- **Token row** (118px): `px-3 py-2.5 gap-2.5`, bottom border, hover bg 3%. Whole row is a link overlay.
  - Left 68px column: **66px squircle with conic bonding ring**, plus a 20px round fee-share badge (ring-2 bg) at the bottom-right, plus a 9px CA ("9dV…BAGS") with a copy icon.
  - Right: line 1 symbol (14 w700) + name (12, 45%, masked fade) | "V $9.80  MC $2.91K". Line 2: age in green 11px, micro tags (`h-18 r4 bg 7% px-1.5 10px w700 75%`: "Tax 2%", "◎ SOL"), holders, "TX 1" with a **28×3 buy/sell ratio bar** (red 70% track, green fill), "L $9.80". Line 3: creator wallet chip (`h-22 r-full bg 6% pl-1 pr-2 11px w700 80%` with 14px avatar and X glyph), "0% bonded" green 11px, and right-aligned **quick-buy pill**.
- **Quick-buy pill**: h 28, `px-3`, radius full, bg `#86EFAC` (hover 80%), black 12px w600 "⚡ 1" (lucide zap 11px).
- **Mobile tabs (New/Soon/Bonded)**: h 40 `px-4` 15px w700 radius full; active white bg + black text; inactive bg 6% + 60% text.
- **Footer links**: 11px 30% → 60% on hover. Official store badges.
- **Skeletons**: blocks at 5% white with `pulse 2s cubic-bezier(.4,0,.6,1) infinite` (opacity 1 → .5 → 1).

### 7. Motion (verified with per-frame logging)
| what | spec | evidence |
|---|---|---|
| **Notification stack** | Every **~5.5s** (t = 4333, 9831, 15332ms) a new card enters on top from `translateY(-28px) scale(.96)` to `none` while the stack shifts down: card 1 → `translateY(14px) scale(.96)` opacity .62, card 2 → `translateY(28px) scale(.92)` opacity .24, card 3 → `translateY(54px) scale(.90)` opacity 0, then removed. `transform-origin: center top`. **Spring**: about 85% of travel in 120ms, overshoot to `scale(1.0005) translateY(+0.46px)`, settled by about 300ms. A second tiny settle follows; opacity snaps at about 500ms. Container `aria-live=polite`, fixed height 94px. | rAF log of inline styles, `bags-stack-frames.jpg` |
| **Rolling digits** | Number re-renders live from data. Only the **changed digits** animate: each digit sits in `inline-block overflow-hidden align-bottom`, and the inner span goes from `translateY(100%)` (72.19px) to `0`. Strong ease-out/spring with no overshoot: 50% in ~85ms, 95% in ~300ms, settled ~500ms. Digits enter **from below** (roll up). | rAF log of computed transforms |
| Trending marquee | react-fast-marquee: `@keyframes scroll {from{translateX(0)} to{translateX(-100%)}}`, `109.714s linear infinite` over a 3072px strip, so **~28 px/s**. Two copies for a seamless loop; edge fades. | computed |
| Buttons | hover opacity .8; active scale .96; 150ms ease-out | classes + hover computed |
| Nav, links, borders | colour/bg 150ms `cubic-bezier(.4,0,.2,1)` | |
| Trade flashes | `trade-glow-green` / `trade-glow-red`: bg `color-mix(in srgb, var(--bags-green|red) 6%, transparent)` → transparent (row flash on new trade) | keyframes |
| Other keyframes defined | `fade-in-up` (20px), `fade-in-down` (−10px), `slideInUp/Left/Right`, `zoomIn` (.8 → 1), `fadeIn` .2s ease-out (page mount), `ticker-marquee` (−50%), `button_glowing` (background-position 0 → 400% → 0, an animated gradient-border glow), `caret-blink`, skeleton | stylesheet |
| Load | no intro choreography: blank at 150ms, SSR layout by ~450ms (skeletons pulsing), images in by ~850ms | `bags-load.jpg` |

### 8. Small details
- Squircles (`border-radius:30%`) for every token image, the bonding ring and the phone Launch button. Circles for people. This rounded vocabulary matches the Open Runde face.
- Monochrome UI where the **only hue is data** (mint up, coral down, blue MC).
- Top-edge 1px inner highlight (`inset 0 1px 0 #ffffff0a/0f`) on buttons and inputs instead of drop shadows.
- The gradient-faded header lets content scroll under it softly.
- Copy is lowercase-casual in places ("log in", "new coin" in older versions) and plain elsewhere ("Creator Earnings", "1% of every trade, earned by creators", "Everything you've earned on Bags, in one place."). The headline pattern is **one big live number plus a one-line explanation**.
- Tabular numerals everywhere. Large numbers dim their decimals to 35%.
- `cursor-bags` class on fee-share badges (custom cursor class; asset not inspected).

### 9. CSS recipes (current web)
```css
:root{--bg:#0A0A0A;--surface:#1A1A1A;--fg:#fff;--line:rgba(255,255,255,.1);--mint:#86EFAC;--coral:#EB4D5C}
.bg-num{font:700 76px/.95 "Open Runde",system-ui;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.bg-num .dec{opacity:.35}
.bg-digit{display:inline-block;overflow:hidden;vertical-align:bottom}
.bg-digit>span{display:inline-block;animation:bg-roll .5s cubic-bezier(.16,1,.3,1)}
@keyframes bg-roll{from{transform:translateY(100%)}to{transform:none}}

.bg-pill{height:44px;padding:0 24px;border-radius:999px;background:#fff;color:var(--bg);font:700 16px/24px "Open Runde";
  box-shadow:inset 0 1px 0 rgba(255,255,255,.04);transition:opacity .15s cubic-bezier(0,0,.2,1),transform .15s cubic-bezier(0,0,.2,1)}
.bg-pill:hover{opacity:.8}.bg-pill:active{transform:scale(.96)}

.bg-card{background:var(--surface);border:1px solid rgba(255,255,255,.08);border-radius:24px;padding:32px;position:relative;isolation:isolate;overflow:hidden}

.bg-search{height:48px;border-radius:999px;background:var(--surface);border:2px solid var(--line);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06);transition:border-color .15s}
.bg-search:focus-within{border-color:var(--mint)}

/* bonding ring around a squircle avatar; --p = 0..360deg */
.bg-ring{width:66px;height:66px;border-radius:30%;position:relative;
  background:conic-gradient(var(--mint) var(--p),#1A1A1A var(--p))}
.bg-ring>img{position:absolute;inset:2px;width:62px;height:62px;border-radius:30%;object-fit:cover;outline:2px solid var(--bg)}

/* stacked live notifications: use a spring (stiffness ~500, damping ~35) between these states */
.bg-stack>*{position:absolute;inset-inline:0;top:0;transform-origin:center top;border-radius:16px;
  background:rgba(26,26,26,.95);border:1px solid var(--line);backdrop-filter:blur(24px);
  box-shadow:0 0 0 1px rgba(255,255,255,.04),0 8px 32px rgba(0,0,0,.18)}
.bg-stack>:nth-child(1){z-index:3}
.bg-stack>:nth-child(2){z-index:2;opacity:.62;transform:translateY(14px) scale(.96)}
.bg-stack>:nth-child(3){z-index:1;opacity:.24;transform:translateY(28px) scale(.92)}
/* entering: from translateY(-28px) scale(.96) opacity 0; leaving: to translateY(54px) scale(.9) opacity 0 */

.bg-quickbuy{height:28px;padding:0 12px;border-radius:999px;background:var(--mint);color:#000;font:600 12px/1 "Open Runde"}
.bg-tag{height:18px;padding:0 6px;border-radius:4px;background:rgba(255,255,255,.07);color:rgba(255,255,255,.75);font:700 10px/1 "Open Runde"}
.bg-topfade{position:sticky;top:0;background:linear-gradient(rgba(10,10,10,.95),rgba(10,10,10,.6) 50%,transparent)}
.bg-glow{position:absolute;top:-96px;left:50%;translate:-50%;width:420px;height:420px;border-radius:50%;
  background:rgb(134 239 172/.12);filter:blur(120px);z-index:-1}
```

---

## B. Bags mobile app and App Store screenshots (green-bag brand; the most plausible kree8 work)

Source: current iOS listing "BAGS: Trade Coins" (v0.5.15, 2026-09-11), six 1242×2208-class screenshots (downloaded at 1198×2130). Colours below were **sampled from the PNGs**, not from CSS.

- **Screenshot template:** pure black canvas (`#000`). A two-line centred **headline in a bold rounded/geometric sans** (white, about 2 lines, roughly 5.5% of canvas width per cap height), a realistic **iPhone 14/15-style device frame** (silver/graphite bezel) with the UI, and no background graphics or gradients. One shot adds a row of payment logos (Apple Pay, Mastercard, VISA, Coinbase) under the headline.
- **Headline pattern:** benefit plus casual aside: "Buy & Sell Memecoins (with Friends)", "See What Coins Are Trending", "Real-Time Charts and Price Alerts", "Deposit with Apple Pay", "Track Your Portfolio In One Place". Title Case, 2 lines, no punctuation.
- **App UI palette (sampled):** screen bg `#0C1014` (blue-black), card `#111519` / `#0F1219`, search field `#2E2D32`, **brand green `#02FF40`** (BUY button, logo, active tab icon, positive numbers), **hot pink `#FF028B`** (SELL button, red candles). White text with grey secondary.
- **Brand type:** "BAGS" wordmark, **BUY**, **SELL** and **ADD CASH** set in a heavy extended all-caps display face (matching the `padaloma` font still shipped on bags.fm), black text on the green or pink fill.
- **UI patterns:** a centred logo app bar (trophy left, chat right); a horizontal filter-chip row ("For You" active with a green bag icon, Trending, Popular, Featured); a social feed card ("SPUNOSOUNDS · BUY 9.90 SOL of $BMG at $45.49K MCAP" with a green "BUY" micro-badge) containing a nested position card (Bought / Sold / Holding, "+$1.2K PNL" green) and a full-width dark "⚡ Buy 1 ≡" pill; token list rows (round avatar, ticker + name, MC/VOL/LIQ micro-stats, green % chip); candlestick chart with LIVE · 30m · 1h · 6h · 1d · 1w · All range tabs; a segmented Balance / Stats / Orders / Holders strip; two **full-width split CTAs** (green BUY | pink SELL, fully rounded, about 52pt); a numeric keypad deposit screen with a giant "$100", preset chips ($25/$50/$100/$500) and a full-width green "ADD CASH"; portfolio with a big "$74,134.88" and Send/Add pills. Bottom tab bar: avatar · green bag · mail.
- **Kinship with the current web app:** the same big-number-first hierarchy, the ⚡ quick-buy pill, fully rounded pills, dark surfaces and tabular figures. The web app replaced neon `#02FF40`/`#FF028B` with soft mint `#86EFAC`/coral `#EB4D5C`, and the extended display face with Open Runde.

Recipe (app-shot style):
```css
.shot{background:#000;display:flex;flex-direction:column;align-items:center;padding-top:8%}
.shot h2{color:#fff;font:700 clamp(28px,5.5vw,64px)/1.05 "Open Runde",system-ui;text-align:center}
.app{background:#0C1014;color:#fff}
.app .card{background:#111519;border-radius:20px}
.app .buy{background:#02FF40;color:#000;font:900 18px/1 "Padaloma",sans-serif;text-transform:uppercase;border-radius:999px;height:52px}
.app .sell{background:#FF028B;color:#000;font:900 18px/1 "Padaloma",sans-serif;text-transform:uppercase;border-radius:999px;height:52px}
```
