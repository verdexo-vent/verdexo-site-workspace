# Verdexo v7: the "international company" build plan

Status: plan only, nothing built. Written for the executing model (Opus). Read this file and `verdexo-v6-content.md` (the design-free content deck) in full before writing code.

## 0. What the user asked for, in their words

- v6 ("Signal", yellow) is clean and unique and will be **kept as a second site**. Do not change or delete `verdexo-fresh/v6/`.
- The main site must look like the site of an **international company**: "would Stripe, Vercel or ChatGPT ever have a website like this?" must get a yes.
- **Regular-looking, clean, premium, polished.** No "pizzazz", no bloated or cheap elements, no big boxy cards, no scroll-down animations, less scrolling. The meat (what Verdexo does and offers) comes first.
- **Fast.** The site must not be a burden to load.
- **Usable by anyone, including older people.** Responsive on every device.
- **High converting.** The only goal: the visitor is impressed, understands the offer, and contacts Verdexo.
- **Not AI slop.**
- Use **kree8.studio and the sites it makes for clients** as a reference for premium finish, plus other top sites. Take lessons, never copy.
- The last build had **rough edges**. This one must be polished before it is shown.

Ground rules that still hold: never deploy or touch the live site, never send a test lead, facts only from `verdexo-brief/` and the content deck, keep `/landing-page`, `/privacy`, `/leads/`, `/lp-chat.php`, `/contact.php`, `/lead.php` and GTM-KXVP5ZFP working, nothing is deleted, real ad screenshots only in Results, reels only in Work, no coded phone or dashboard mock-ups, short plain answers to the user.

## 1. Research: what the best sites actually do

Looked at live on 13 Nov 2026 at 1440×900, with type and button sizes read from the pages. kree8 values come from the measured notes in `~/.claude/skills/kree8-studio/references/`. (Ramp blocked the visit and Metalab did not render, so neither is used.)

| Site | What it does | Measured |
|---|---|---|
| **Stripe** | Left-aligned hero. One calm headline, one button, then a customer logo row straight away. Features sit in a hairline grid of cells holding real product screens. One art element (the colour wave), nothing else decorative | H1 48px, weight 300, tracking -0.02em. H2 32px. Hero button 48px tall, radius 4, 16px text. Navy ink `#061B31`, never black |
| **Vercel** | Extreme restraint: off-white page, near-black ink, one object, logo row, visible grid lines. The whole home page is short | Page about 5,300px tall. H1 64px weight 400, tracking -0.06em. Buttons 32 to 40px tall, 14 to 16px text weight 500. Page `#FAFAFA`, ink `#171717` |
| **Linear** | After the hero, one large statement paragraph in two tones explains the product in a breath. Logos first, product screens after | Statement at about 40px, weight 500 |
| **Attio** | Centred hero, two small buttons, the real product right under it, then a logo grid in bordered cells. Section openers are a small tag plus a two-tone statement | H1 64px weight 600. H2 40px weight 500. Buttons 36px tall, radius 10, 14px weight 500 |
| **Mercury** | One sentence, one input and one button in the hero. The real product screen is the very next thing | Capture field and button in one row |
| **kree8 client sites** (Apptics, tl;dv, Cluely) | Ink is a deep tinted colour, never black. Body text is a muted tint of the ink, not neutral grey. One accent. Shadows tinted by the ink. Each section has exactly one art-directed object. Never two identical layouts in a row. Motion is small and hover-led: no scroll hijacking, no smooth-scroll library | Headings weight 600, tracking -0.03 to -0.04em. Section padding 80 to 96px. Containers 1152 to 1280px |

### The eight lessons they share

1. **Restraint in size.** Headlines are 48 to 64px, not 90. Buttons are 36 to 48px. Confidence comes from spacing, not volume.
2. **One typeface, two or three weights.**
3. **Hairlines instead of boxes.** Structure comes from 1px lines and a grid, so nothing looks like a stack of cards.
4. **The real product is the decoration.** No illustration, no stock, no ornaments.
5. **Proof straight after the hero** (their customer logos).
6. **Motion you barely notice.** Hover and state changes only. Nothing animates because you scrolled.
7. **Short pages.** Dense meaning per screen, few sections.
8. **Finish.** Tinted ink and shadows, consistent radii, exact alignment, every state designed.

### What that means for Verdexo

- Verdexo has no client logos or testimonials, so its "proof straight after the hero" is its **real numbers and real dashboards**.
- Its "real product" is three things: the nine dashboard screenshots, the six reels, and the three founders. Those are the only imagery.
- v6 broke lessons 1, 6 and 7 (84px headline, pinned scroll scenes, a 15,500px page). v4 and v5 broke lessons 3 and 4 (glossy tiles, example mock-ups, pills). v7 follows all eight.

## 2. The direction: "Ledger"

A quiet, typographic, monochrome site: white page, deep ink, hairline grid, with the logo's blue as the single accent. It should read as a company that is sure of its numbers. What makes it Verdexo's own, without adding noise:

1. **The proof ledger in the hero.** Three real results typeset as a small table beside the headline. Proof is on the first screen, and it is data, not a picture.
2. **The dashboard viewer.** One framed real screenshot with tabs to switch result, and a plain-language line on what the number means.
3. **"The first answer" statement.** The 9:42 pm story told once, as a single two-tone paragraph, with the visitor's real local time in the small line above it.

Everything else is deliberately ordinary, in the way Stripe's and Attio's pages are ordinary.

## 3. Design tokens

### Colour
| Token | Value | Use | Contrast on white |
|---|---|---|---|
| `--page` | `#FFFFFF` | Page | |
| `--surface` | `#F6F7F9` | Alternate bands, table header, input fill | |
| `--ink` | `#0B1220` | Headings, primary buttons, dark band | 18:1 |
| `--text` | `#39445A` | Body text (a tint of the ink) | 9.6:1 |
| `--muted` | `#566179` | Notes, captions, second tone | 6.3:1 |
| `--line` | `rgba(11, 18, 32, .10)` | All hairlines and borders | |
| `--line-strong` | `rgba(11, 18, 32, .18)` | Input borders, table head rule | |
| `--blue` | `#1463D8` | Links, focus ring, active tab, ticks. From the logo | 5.4:1 |
| `--blue-soft` | `#EEF4FE` | Selected rows, the one tinted panel | |
| `--on-dark` | `#FFFFFF`, muted `#A9B4C6` | Text on the ink band | 9:1 muted |
| `--wa` | `#25D366` | WhatsApp glyph only | |
| `--error` | `#B42318` | Form errors | 6.5:1 |

Rules: no text lighter than `--muted`. No gradients, no glass, no glows. Blue is never a large fill; primary buttons are ink. An earlier version was rejected for a grey heading line at 3:1, so headings are one colour (ink) and the second tone is used only in the statement paragraph, at 6.3:1.

### Type
One family: **Geist** (Google Fonts, variable). **Geist Mono** only for figures in tables and meta lines. Load with `display=swap` and preconnect, weights 400 to 650 only, and a `size-adjust` fallback so text does not jump when the font arrives.

| Role | Settings |
|---|---|
| H1 | `clamp(36px, 4.2vw, 56px)`, weight 600, line-height 1.06, tracking -0.035em |
| H2 | `clamp(28px, 2.8vw, 40px)`, weight 600, line-height 1.12, tracking -0.03em |
| Statement | `clamp(24px, 2.6vw, 36px)`, weight 500, line-height 1.25, tracking -0.02em |
| H3 | 20px, weight 600, tracking -0.015em |
| Lead | 19px (20px from 1200px), weight 400, line-height 1.55, max 36em |
| Body | **17px**, line-height 1.6 |
| Small | 14.5px, weight 450. Nothing on the site is under 14px |
| Figures | Geist Mono, `tabular-nums`, weight 500 |

Sentence case. `text-wrap: balance` on headings, `pretty` on paragraphs. Line length 45 to 75 characters.

### Space, grid, shape, depth
- 8px spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. No other values.
- Container 1200px, 24px side padding (20px on phones). Section padding 96px desktop, 64px phone.
- **The frame:** two faint vertical hairlines run the full height of the page at the container's edges, and each section starts with a horizontal hairline across the container. This is the only "decoration" and it costs nothing to load.
- Radii: 6 (inputs, small controls), 10 (buttons, tabs), 14 (frames, panels, dialog). Nothing rounder; no pills.
- Shadows only where something is lifted, tinted by the ink, two layers at most:
  - Frame: `0 1px 2px rgba(11,18,32,.06), 0 12px 32px -12px rgba(11,18,32,.14)`
  - Dialog: `0 24px 64px -16px rgba(11,18,32,.28)`
  - Header once scrolled: a hairline, no shadow.

### Motion
- Hover and focus: 150ms ease-out on colour, background and border.
- Tab change and accordion: 200ms. Dialog: 220ms.
- **Nothing animates on scroll. No reveal effects, no pinning, no parallax, no counters, no autoplay.** `prefers-reduced-motion` turns the remaining transitions off.

## 4. Components

| Component | Spec |
|---|---|
| **Primary button** | 48px tall (40px in the header), radius 10, ink fill, white 16px text weight 550, 20px side padding, `inset 0 1px 0 rgba(255,255,255,.12)` top light. Hover: `#1A2436`. Pressed: `#05090F`, moves 1px down. Focus: 2px blue ring, 2px offset. Disabled: 50% |
| **Secondary button** | Same size, white fill, 1px `--line-strong` border, ink text. Hover: `--surface` fill. WhatsApp version has the green glyph before the label |
| **Text link** | Blue, weight 500, underlined at 1px, 3px below. Hover: underline 2px. Links inside paragraphs are always underlined |
| **Tag** | A small label above some headings: 14.5px weight 500, `--muted`, with a 6px blue square before it. Not a pill, no border |
| **Frame** | Holds a real screenshot or a reel: white, 1px `--line` border, radius 14, the frame shadow, 6px inner padding, media radius 9. Caption under it in Small |
| **Tabs** | A row of text buttons, 44px tall, weight 500, `--muted`; the active one is ink with a 2px blue underline that slides (200ms). Arrow keys move between tabs |
| **Table** | Header in Small `--muted` on `--surface`; rows 56px with hairlines; figures in Geist Mono; row hover `--surface` |
| **Accordion** | `<details>`: question 18px weight 550, a chevron that rotates, hairlines between. Answer in Body, max 62ch |
| **Field** | Label always visible above (15px weight 550). Input 52px tall, radius 6, 1px `--line-strong`, 17px text. Focus: blue border plus a 3px `--blue-soft` ring. Error text under the field in `--error` with the border to match |
| **Choice row** | The form's "pick any" options: 56px rows in a bordered list, a 20px square checkbox, 17px label. Selected: `--blue-soft` background, blue box with a white tick |
| **Dialog** | The growth-plan form in a centred panel 480px wide (full screen under 600px), radius 14, dialog shadow, ink backdrop at 45%. A close button with an X icon **and** the word "Close". `scrollbar-gutter: stable` so the page does not shift |
| **Icons** | One set, 1.5px stroke, 20px: arrow, chevron, tick, X, phone, play. Platform marks (Google, Meta, WhatsApp, Instagram, YouTube) in real colours at 20px. No decorative icons |

## 5. The page

Target length: **under 7,000px at 1440 wide** (v6 was 15,500) and under 10,500px at 390 wide. Eight sections.

### 5.1 Header
- Sticky, 64px, white at 92% with a light blur behind; a hairline appears once the page scrolls. It never hides.
- Left: logo (`logo-dark.png`, 128px wide). Middle-right: Results · Services · Work · How it works · FAQ (15.5px weight 500, `--text`; hover ink). Right: the phone number as plain text with a phone icon (tap to call), then a 40px primary button "Free growth plan".
- Under 960px: the links move into a menu. The button is the word "Menu" with a three-line icon. The menu is a plain white panel under the header with the five links at 19px in 56px rows, then "Call us" and "WhatsApp" buttons. On phones the header keeps the logo, a call icon button and "Menu".

### 5.2 Hero
About 600px tall on desktop, not full-screen. The top of Results must be visible at the bottom of a 900px-tall screen.

- **Left, 7 of 12 columns:**
  - The time line in Small with the visitor's real local time (content deck C2). Plain text, no blinking, updates each minute. Without JavaScript it reads "Your next customer is searching right now."
  - H1: "Turn your marketing into calls and bookings."
  - Lead: the C2 sub.
  - Buttons: primary "Get my free growth plan", secondary "Chat on WhatsApp".
  - Reassurance in Small: "Free, no obligation. We reply within one working day."
- **Right, 5 of 12 columns: the proof ledger.** A small heading in Small ("Recent results, from client dashboards"), then three rows separated by hairlines. Each row: the figure in Geist Mono at 32px weight 500 ink, the label in Body beside it, and a meta line in Small with the platform mark, place and dates.
  - 628 · WhatsApp chats in 30 days · Meta Ads, India, 13 Jul to 11 Aug 2026
  - 34,500 · tracked conversions · Google Ads, India, 6 Apr to 17 Aug 2026
  - $15.36 · per conversion · Google Ads, fitness studio, Australia
  - Under them a text link "See the dashboards" that jumps to Results.
- **Below both, a platform row** on a hairline: "We run campaigns and automations on" then Google Ads, Meta Ads, Instagram, WhatsApp Business, YouTube as mark plus name in `--muted`. Static, no marquee.
- Phones: one column in this order: time line, H1, lead, buttons at full width, reassurance, ledger, platform row (wraps to two lines).

### 5.3 Results, `#results`
- Tag "Results". H2 "Real dashboards, real enquiries." Lead beside it on desktop (two columns), under it on phones.
- **The dashboard viewer:**
  - Tabs: "628 WhatsApp chats", "34,500 conversions", "$15.36 per conversion".
  - Left (7 columns): the real screenshot in a frame. All three share a fixed 16:10 holder with the image contained, so the layout never jumps when the tab changes. Cross-fade 200ms.
  - Right (5 columns): the figure at 56px Geist Mono, its label in H3, the plain-language paragraph, the meta line, then the primary button "Get a plan like this".
  - Caption under the frame: "From the client's {platform} account. Name hidden."
  - Phones: tabs scroll sideways if needed, then the frame, then the text.
- **All nine results:** a text button "Show all nine results" opens the full table in place (closed by default to keep the page short; it is in the HTML either way). Columns as in content deck C3. Each row has "View" which swaps that screenshot into a frame under the row. On phones each row becomes a small block.
- The footnote in Small.

### 5.4 The first answer (the story, once)
- A band on `--surface`, 96px padding, one column of 10.
- The statement paragraph (content deck C4), set as one paragraph: lines 1 to 4 in `--muted`, line 5 in ink. No animation.
- Under it a text link with an arrow: "See how we'd set this up for you" (opens the form).

### 5.5 Services, `#services`
- Tag "What we do". H2 "Everything between the ad and the booking." Lead (C5 intro).
- **Four pillars in a hairline grid** (four columns on desktop, two on tablets, one on phones): cells divided by hairlines, no card backgrounds, no icons. Each cell: the pillar name in H3, two lines of Body, three ticked points in Small, and a text link "Explore" to its page.
  1. Google & Meta ads → `/services/performance-marketing`
  2. Reels & video → `/services/video-editing`
  3. AI receptionist → `/services/ai-customer-support`
  4. Websites → `/services/website-development`
  Copy: the longer lines in C5 for the first three; for Websites use its page headline from `verdexo-brief/02-services.md`. Points: each service's first three "what you get" items, names only.
- **All 15 services** under the grid as four plain link columns (the C5 groups), each link 44px tall. Then the text link "See all 15 services".
- **Who we work with** closes this section as one row, not a section of its own: a Small label "We mostly work with" and the five audiences as plain text separated by hairlines (on phones, a wrapped list). One line under it: "Not sure you fit? Ask us. If we're not the right partner, we'll say so on the first call."

### 5.6 Work, `#work`
- Tag "Our work". H2 "Made to be watched, built to be booked." Lead (C6).
- Six reels in one row of frames (six columns on desktop, a sideways-scrolling row with snap on phones, where two and a half show). Each is a 9:16 poster image with a play icon in a small white circle at the bottom left, its label in Body under it and "30s" or "Preview" in Small.
- No autoplay. On a mouse hover the 6-second preview plays muted; it stops when the pointer leaves. Clicking opens the player dialog: the full reel (or the preview where no full version exists) with native controls and sound, title, Close, previous and next. Video files load only on hover or click.
- Under the row: secondary button "Let's plan your next reel".

### 5.7 How we work, `#process`
- Tag "How it works". H2 "From first call to more enquiries."
- **Four steps in a hairline row** (four columns; two on tablets; one on phones): step number in Geist Mono `--muted` ("01" to "04"), title in H3, text in Body.
- **Two ways to work** directly under it in the same section, as two columns divided by a hairline: Project and Ongoing, each with its scope note in Small, the description, four ticked points and a secondary button. Ongoing sits on the `--blue-soft` panel (the page's one tinted panel).
- The three notes (C9) as one hairline row of three under both.

### 5.8 Team
- Two columns. Left (6): tag "Who you'll work with", H2 "A small team, no hand-offs.", the note in Lead, the signature line, a text link "Talk to us directly".
- Right (6): the three portraits in a row, 4:5 crop, radius 14, **greyscale** (their red backdrops would fight the page), name in Body weight 600 and role in Small under each. No hover effect.

### 5.9 FAQ, `#faq`
- Two columns. Left (4): H2 "Got questions? Here are straight answers." and the WhatsApp line.
- Right (8): the seven accordions. The first is open on load.

### 5.10 Final call and form, `#contact` (the one dark band)
- Ink background, white text, 96px padding, radius 0, full width.
- Left (6): H2 "Let's get you more calls and bookings.", the intro, the three "what happens next" steps as a short numbered list, the "Prefer to talk?" line with phone and WhatsApp links.
- Right (5, offset one): the form on a white panel, radius 14. Two steps, as in content deck C12: step 1 choice rows and "Next", step 2 name, business (optional) and phone, then "Send me my free plan". Progress shown as "Step 1 of 2" plus a thin two-part bar. The success state replaces the form.
- This is the one real form. Every "growth plan" button elsewhere opens it in the dialog (the same form node moves into the dialog and back, so progress is kept).

### 5.11 Footer
- Continues the ink band after a hairline: logo (`logo-light.png`), the one-line description, then three link columns (Services, Company, Visit or call) and the base line. Links are `--on-dark` muted, white on hover, 44px tall on phones.

### 5.12 Phone bar
- Under 600px, a fixed white bar with a top hairline: "Call" and "WhatsApp" as secondary buttons and "Free growth plan" as the primary, 48px tall, with the safe-area inset. Hidden while a dialog is open or the final form is on screen.

### 5.13 Contact page (`/v7/contact/`)
- Same header, footer and phone bar. H1 and lead (C15) at the top left; the four ways to reach us as a hairline list on the left, the same form on the right.

## 6. UX rules (including older visitors)

- One primary action everywhere: the free growth plan. Call and WhatsApp always beside it. The phone number is visible in the header on desktop and one tap away on phones.
- Body text 17px, nothing under 14px, all text at 4.5:1 or better, tap targets 48px, labels always visible (never placeholder-only), plain words on every button ("Menu", "Close", "Next", "Back").
- Nothing depends on hover. Nothing moves by itself. Nothing is hidden behind a scroll effect.
- Works at 200% browser zoom without sideways scrolling.
- Full keyboard use, visible focus ring, correct headings, landmarks, a skip link, `aria-expanded` on toggles, focus trapped in dialogs and returned on close.
- Errors say what to fix in plain words, next to the field.
- Native scrolling only. In-page links scroll smoothly unless reduced motion is on.

## 7. Speed budget

- No libraries. CSS under 30 KB, JavaScript under 14 KB (unminified).
- First load, excluding fonts and below-the-fold images: under 120 KB.
- No image above the fold (the hero is text). Largest paint is the H1.
- Make WebP copies of the nine screenshots and six posters at their display width and at 2×, with `srcset`, `width`, `height`, `loading="lazy"` and `decoding="async"` (Python's Pillow is installed and can do this; keep the JPG as the fallback).
- Videos: `preload="none"`, fetched only on hover or click.
- Targets on a mid-range phone: largest paint under 1.5 s, layout shift under 0.02, interaction delay under 150 ms. Measuring with Lighthouse needs a download, so ask the user before installing it; otherwise report the timings from the `_qa` driver and say so.

## 8. Build order

1. Confirm with the user how to commit (git has no name or email set on this laptop). Work on a new branch `feat/v7`. No push.
2. New folder `verdexo-fresh/v7/`: `index.html`, `v7.css`, `v7.js`, `contact/index.html`. Nothing imported from v6, v4 or earlier, except the lead payload shape (`sendLead`) and the `<head>` metadata, which are function, not design.
3. Make the WebP images.
4. Tokens, base, type, the frame lines, buttons, links, fields.
5. The full page in semantic HTML with all content and no JavaScript. It must read well like this.
6. Header, menu, phone bar.
7. Form, dialog, validation, preview-safe sending, tracking events (content deck, "Functional contracts").
8. Viewer tabs, results table toggle, accordions, reel hover and player.
9. Contact page.
10. The polish pass (section 9), then the checks (section 10), then show the user.

## 9. The polish pass (required before the user sees anything)

Capture every section at 1440, 1024, 768 and 390 wide and look at each capture. Fix, recapture, repeat until every item is true:

- Every space is a value from the 8px scale; equal things have equal gaps; section padding is identical throughout.
- Left edges line up down the whole page. Columns in neighbouring sections share the same grid lines.
- No heading ends with a single word on its own line, at any of the four widths. No heading runs to four lines on desktop.
- Paragraphs are 45 to 75 characters wide.
- Figures in the ledger, viewer and table line up on their baselines and use tabular numerals.
- All frames share one border, radius, shadow and inner padding. All images are sharp at 2×.
- Every button, link, tab, row and field has hover, focus, pressed and (where relevant) disabled and error states, and they look the same across the site.
- Changing a tab, opening a table row or an accordion never moves anything else on the page.
- Opening a dialog does not shift the page sideways. Focus lands inside and returns to the button after.
- Fonts do not cause a visible jump on load.
- The header, menu and phone bar never cover content or each other.
- Nothing looks unfinished with JavaScript off: no empty boxes, no hidden content.
- Chrome and Edge both checked. Safari cannot be tested on this laptop: say so.
- Read every sentence and number against the content deck.

## 10. Checks

Reuse `_qa/` (`drive.mjs`, `audit.js`, `contrast.js`, a form test like `form-test-v6.js`):

- Contrast: nothing under 4.5:1 on either page, desktop and phone.
- Widths 320, 390, 768, 1024, 1180, 1440, 1920 and 844×390: no sideways scroll, nothing clipped, tap targets 48px.
- Page height at 1440 under 7,000px.
- No console errors. The form opens from every primary button, validates, succeeds, returns home, and sends nothing on localhost.
- JavaScript off, and reduced motion: every section readable.
- No video request before a hover or click.
- The banned list below.

## 11. Banned list

Gradients · glows · glass panels · pills and badges · floating cards with heavy shadows · bento grids · three identical icon cards · decorative icons, emoji, illustrations, 3D objects · stock or AI images (including `about-studio.jpg`) · coded mock-ups of phones, chats or dashboards · anything that animates on scroll · pinned or full-screen scroll scenes · parallax · marquees · number counters · autoplaying video · custom cursors · smooth-scroll libraries · headlines over 56px · text lighter than `--muted` · a second typeface besides Geist Mono for figures · large blue or yellow fields · uppercase tracked labels · em-dashes and filler phrases in copy · invented proof · anything copied from kree8, Stripe, Vercel, Linear, Attio or Mercury (layouts, art, wording) · anything reused from v1 to v6.

## 12. Decisions for the user (defaults apply unless changed)

1. **Colour.** Default: monochrome with the logo's blue as the only accent, and ink buttons.
2. **Hero.** Default: headline and buttons on the left, the three-row proof ledger on the right. No picture in the hero.
3. **Scope.** Home and contact first; service and location pages after the look is approved.
4. Still open: the founders' approval of the team note, which public email to show, and git name and email for commits.
