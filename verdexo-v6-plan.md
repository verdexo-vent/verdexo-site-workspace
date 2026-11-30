# Verdexo v6: a from-scratch build plan

Status: plan only, nothing built. Written for the executing model (Opus). Read this file and `verdexo-v6-content.md` in full before writing any code.

## 0. Ground rules

1. **From scratch.** Do not open, copy or adapt any earlier design: `verdexo-fresh/index.html`, `site.css`, `hero3d.js`, `unslop/`, `v4/`, `contact/`, the `*-backup-*` folders, the `scratch-*` files, `verdexo-v4-plan.md`, `verdexo-v5-plan.md`, or the kree8 skill. No colours, fonts, components, icons, motion or layout ideas from them. Two narrow exceptions, for function only: the lead payload shape in `v4-backup-pre-v5/v4.js` (`sendLead`) and the `<head>` metadata in `v4-backup-pre-v5/index.html` lines 5 to 26.
2. **Content comes only from `verdexo-v6-content.md`** and `verdexo-brief/`. No invented results, reviews, client names, prices, hours or stats.
3. **Never deploy.** Do not touch the live site, Hostinger or the main branches. Never send a test lead. Ask before anything outward-facing.
4. **Nothing is deleted.** Old versions stay where they are.
5. Keep working: `/landing-page`, `/privacy`, `/leads/`, `/lp-chat.php`, `/contact.php`, `/lead.php`, GTM-KXVP5ZFP.
6. Real ad screenshots appear only in Results. Reels appear only in Work. No coded phone, chat, dashboard or app mock-ups anywhere on the page.
7. Answers to the user stay short and plain.

## 1. Research: what the plan is based on

Most public conversion "statistics" are vendor blog numbers. They are used here for direction only, and the plan leans on the few better sources.

| Finding | Source and quality | What it changes in the build |
|---|---|---|
| People judge a site's credibility in about 50 ms, mostly on visual appeal | Lindgaard et al., *Behaviour & Information Technology* (peer-reviewed) | The first screen has one strong idea, large and immediate. No slow intro animation before content shows |
| On lead-generation sites, a 0.1 s mobile speed gain went with 21.6% more people getting from the first form step to submission, and 8.3% lower bounce | Deloitte / Google, "Milliseconds Make Millions" (37 brands, 30M sessions; observational, Google-commissioned) | Zero libraries, no hero image, text is the largest paint, video loads only on demand |
| Multi-step forms tend to beat single long forms, but only when the first step is easy and mobile works well | Vendor case studies, one conflicting A/B test | Keep the two-step form. Make step 1 a one-tap choice and put it in the hero |
| In India, WhatsApp click-to-chat draws several times the enquiries of a contact form on the same traffic; 91% of online adults chat with a business weekly | Small agency samples (weak); Kantar via Meta (better) | WhatsApp is a first-class action everywhere, always beside the form, never hidden |
| Real proof (screenshots, specific numbers, real team photos) is the strongest trust signal for service firms | Consistent across sources, including NN/g-derived guidance | Proof is the second thing on the page and the most art-directed section |
| CSS-driven scroll effects on `transform` and `opacity` do not hurt responsiveness; JavaScript scroll hijacking does | corewebvitals.io and practitioner sources | Native scrolling only. Scroll effects use `position: sticky` plus one small progress helper |
| "AI slop" is the pile-up of unedited defaults: purple or blue gradients, Inter everywhere, centred hero, three equal cards, glass and glows, uniform fade-ins, pills and badges, icon-in-rounded-square grids, stock or AI imagery, vague headlines | Utsubo "12 signals", 925 Studios guide, Capital & Compute | The banned list in section 9. Every one is checked before hand-over |
| Dodging one default often lands on the next one: cream background, serif headline, terracotta accent; or a sans headline with one italic-serif word | Capital & Compute, repeated elsewhere | None of those either. The direction below is chosen from the brand's own facts, not from a trend |

Sources: [Utsubo, 12 signals](https://www.utsubo.com/blog/built-with-ai-trust-signals-2026) · [925 Studios, AI slop guide](https://www.925studios.co/blog/ai-slop-web-design-guide) · [Capital & Compute](https://capitalandcompute.net/blog/fix-ai-slop-design/) · [Deloitte, Milliseconds Make Millions](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf) · [web.dev summary](https://web.dev/milliseconds-make-millions) · [corewebvitals.io on scroll and INP](https://corewebvitals.io/pagespeed/improve-inp-ditch-javascript-scrolling) · [Prateeksha, WhatsApp vs forms](https://prateeksha.com/blog/whatsapp-vs-contact-forms-enquiries-indian-business) · [Reform, single vs multi-step](https://reform.app/blog/single-page-vs-multi-step-forms-which-converts-better) · [Visionary, CRO benchmarks 2026](https://visionary-marketing.co.uk/blog/conversion-benchmark-report-2026)

## 2. The idea: "Signal"

Verdexo's whole promise is that the phone rings. The site is built like a printed directory page that gets businesses called: **black ink, white paper, one signal yellow.** Yellow is the colour of the phone directory and of Kolkata's taxis, so it belongs to this company and this city. Nothing else on the page competes with it.

What makes it not look generated:
- **Print logic, not app logic.** Hairline rules, a strict grid, flat colour. No shadows, no gradients, no glass, no rounded cards, no icons as decoration.
- **One type family used with real range** (wide and heavy for headlines, narrow and heavy for huge numbers), where templates use one weight of one default.
- **The real material is the art.** Dashboard screenshots, real numbers, real reels, real faces. No illustration at all.
- **Motion happens in four places, each for a reason.** Everything else is still.
- **Asymmetric, left-aligned layouts.** Almost nothing is centred.

## 3. Design tokens

### Colour
| Token | Value | Use |
|---|---|---|
| `--paper` | `#FFFFFF` | Page background |
| `--ink` | `#0C0C0D` | Headlines, rules, primary buttons, dark sections |
| `--ink-2` | `#3A3A3F` | Body text on paper |
| `--ink-3` | `#5E5E66` | Small notes on paper (6.5:1) |
| `--rule` | `#0C0C0D` | 1px rules. Soft rule: `#E2E2E4` |
| `--signal` | `#FFD400` | Yellow fields, selected states, the one accent |
| `--signal-press` | `#F0C400` | Pressed and hover on yellow controls |
| `--on-night` | `#FFFFFF` | Text on ink. Muted on ink: `#B4B4BA` |
| `--wa` | `#25D366` | The WhatsApp glyph only, never text |
| `--error` | `#C62828` | Form errors on paper |

Rules: text on yellow is always `--ink`. White text never sits on yellow. Yellow text sits only on ink. No tints, no opacity-faded text, no gradients, no shadows (the dialog backdrop is the only translucent layer).

### Type
One family: **Archivo** variable (Google Fonts, axes `wdth 62..125`, `wght 100..900`), loaded with `display=swap` and preconnect. Fallback `system-ui, sans-serif`. No second typeface.

| Role | Settings |
|---|---|
| H1 | `wdth 112`, `wght 800`, `clamp(40px, 5.8vw, 84px)`, line-height 0.98, tracking -0.03em |
| H2 | `wdth 110`, `wght 750`, `clamp(30px, 3.6vw, 52px)`, line-height 1.04, tracking -0.025em |
| H3 | `wdth 106`, `wght 700`, `clamp(20px, 1.8vw, 26px)`, line-height 1.2 |
| Big numerals | `wdth 68`, `wght 800`, `clamp(88px, 13vw, 200px)`, line-height 0.85, `tabular-nums` |
| Lead text | `wdth 100`, `wght 450`, `clamp(18px, 1.5vw, 21px)`, line-height 1.5 |
| Body | `wght 420`, 17px, line-height 1.55 |
| Small | 14.5px, `wght 500` |

Sentence case everywhere. No uppercase tracked labels, no eyebrow chips, no section numbers like "01 /". Headlines wrap with `text-wrap: balance`.

### Space, grid, shape
- Container 1320px, 12 columns, 24px gutters (16px under 600px). Section padding 144px desktop, 88px phone.
- Sections are separated by a full-width 1px ink rule or a change of field (paper, yellow, ink). Never by cards.
- Corner radius: 0 on sections, media and panels. 4px on buttons and inputs only.
- Standard split: heading block in columns 1 to 5, content in columns 6 to 12. Flip or break it where noted so the page does not repeat one layout.

### Motion tokens
- `--out: cubic-bezier(.16, 1, .3, 1)` for entrances. `--inout: cubic-bezier(.65, 0, .35, 1)` for wipes and sheets.
- Durations: 120ms press, 200ms hover, 350ms panels, 700ms entrances, 900ms numerals.
- Only `transform`, `opacity` and `clip-path` animate. `prefers-reduced-motion`: every pinned scene becomes a normal stacked section, numerals show their final value, nothing moves except hover colour.

## 4. Components

**Primary button.** 56px high (48px in the header), 4px radius, ink fill, white label `wght 650` 16.5px, 24px side padding, an arrow `→` after the label. Hover: a yellow fill wipes in from the left (`clip-path`, 200ms) and the label turns ink; the arrow moves 4px right. Press: scale 0.98. Focus: 3px ink outline, 3px offset (yellow outline on ink sections). On yellow fields the same button is used (ink on yellow); its hover wipe is white.

**Secondary button.** Same size, transparent, 1.5px ink border, ink label. Hover: fills ink, label white. The WhatsApp version carries the green glyph before the label.

**Text link.** Ink, 1.5px underline 4px below. Hover: underline becomes a 6px yellow bar behind the baseline (grows upward, 200ms).

**Rule.** 1px ink line. On first view it draws from left to right over 800ms. Used at the top of each section.

**Heading reveal.** Each line of an H1 or H2 sits in a clipped wrapper and slides up from 105% to 0 (700ms, lines 80ms apart). Once only. Body text and lists do not animate in.

**Choice row** (form step 1). 64px high, full width, a 22px square box at the left, label `wght 600` 17px, hairline between rows. Hover: yellow background. Selected: ink background, white label, the box turns yellow with an ink tick. It is a real checkbox with a label.

**Field.** 56px high, 4px radius, 1.5px ink border, paper background, label above in Small. Focus: 3px yellow outline outside the ink border. Error: border and message in `--error`.

**Form sheet.** The growth-plan form opens as a full-height sheet from the right on desktop (520px wide, paper, 1px ink left border, ink backdrop at 55%), and as a full-screen sheet from the bottom on phones. 350ms `--inout`. Built on `<dialog>`; Esc, the close button ("Close" as a word, top right) and a backdrop click all close it. Focus goes to the first control.

**Numeral roll.** Each digit is a clipped column that rolls up to its value (900ms `--out`, digits 60ms apart from the right). Symbols such as ₹, $, commas and points do not roll. Runs once, when the number enters view.

**Evidence frame.** A screenshot holder with a 1px ink border and small print crop marks (12px L-shaped ticks) just outside its four corners. Caption beneath in Small.

**Platform marks.** The Google, Meta and WhatsApp logos in their real colours at 20px, used only as labels beside results and buttons. They are the only icons on the site besides arrows, the tick, and plus/minus.

## 5. The page, section by section

Order: Masthead → Hero → Results → Story → Services → Work → Who → How it works → Two ways → Team → FAQ → Final and form → Footer.

### 5.1 Masthead
- 64px paper bar, 1px ink rule under it, fixed. Logo left (`logo-dark.png`, 132px wide). Links right of centre, then the phone number, then a 48px primary button "Free growth plan".
- Link hover: the yellow bar underline. The link for the section in view keeps its bar.
- Scrolling down past 400px slides the bar up out of view (200ms); any upward scroll brings it back.
- Under 900px: links and phone are replaced by a button with the word "Menu". It opens a full-screen yellow panel that wipes down from the top (`clip-path`, 350ms): the five links at 32px `wght 750`, each with a rule under it, then "Call us" and "WhatsApp" secondary buttons at the bottom. The button's word changes to "Close".

### 5.2 Hero (yellow)
A full yellow field, at least `100svh` minus the masthead.

- **Left, columns 1 to 7:**
  - The time line (C2) in Lead size, `wght 600`, with the visitor's real local time. The colon blinks once a second. The time updates each minute.
  - H1.
  - Sub, in Lead size, max 34em.
- **Right, columns 8 to 12:** a paper panel with a 1px ink border: the question "What do you need help with? Pick any.", the four choice rows, the primary button "Get my free growth plan" at full width, then a row with the WhatsApp secondary button and the reassurance line in Small.
- **Bottom edge:** a full-width strip above a 1px ink rule holding the proof line with the Meta mark and a down arrow. It links to Results. Hover: the strip turns ink with white text.
- **Behaviour:** the hero button opens the form sheet with the ticked needs already selected. If at least one is ticked it opens on step 2; if none, on step 1.
- **Load sequence (CSS only, starts at first paint, no JavaScript gate):** H1 lines reveal (0ms); time line and sub fade in (250ms, 400ms long); the panel moves in 24px from the right and fades (350ms); the bottom rule draws (600ms). Done within 1.3s. Without JavaScript everything is simply visible.
- **Leaving the hero (the page turn):** the hero is `position: sticky; top: 0`. The Results section slides up over it like the next page. While it is being covered, the hero content scales to 0.96 and moves up 40px. This is the first of the four motion moments.
- **Phones:** one column: time line, H1, sub, the panel, the proof strip. No sticky page turn under 900px.

### 5.3 Results (paper), `#results`
The most important section. Three parts.

**a. Head.** H2 in columns 1 to 6, intro in columns 8 to 12, a rule above.

**b. The evidence scene** (second motion moment). A track 300vh tall with a sticky viewport.
- Left, columns 1 to 5: the big numeral (628, then 34,500, then $15.36), a one-line label under it in H3, the paragraph, and a meta line with the platform mark, who and where, and the dates. A small "1 / 3" counter.
- Right, columns 6 to 12: the evidence frame holding the real screenshot. As the visitor scrolls through one third of the track, the screenshot moves from fully visible to zoomed in on the exact cell that shows the number (scale about 2.2, origin at that cell), so the visitor watches the claim being checked against the source. Then it cuts to the next screenshot (150ms cross-fade) and the numeral rolls to the next value.
- Each screenshot needs a focus point `data-focus="x%, y%, scale"`. Set these by looking at each image. For `meta-628-conversations.jpg` the "628" is near 7%, 28%.
- Caption under the frame: "From the client's {Meta Ads | Google Ads} account. Name hidden."
- Under 900px, or with reduced motion: no pinning. Three stacked blocks, each with numeral, text, then the full screenshot. Tapping a screenshot opens it full-size in a plain viewer.
- After the scene: the primary button "Get a plan like this" with the note beside it.

**c. The ledger.** A real `<table>` titled "All nine results" with the C3 columns. Rows are 64px with hairlines; numbers use `tabular-nums`; the Result column is `wght 700`.
- Row hover: yellow background.
- The last cell is a text button "View screenshot". It opens a full-width row beneath with that screenshot in an evidence frame (height animates 350ms). One open at a time.
- Under 760px each row becomes a block: result, then platform, who and period on one line, then detail, spend and the screenshot toggle.
- The footnote sits under the table in Small.

### 5.4 Story (ink, turning yellow)
Third motion moment. A track about 350vh tall with a sticky full-height viewport on ink.

- Top left: "9:42 pm" in big numerals, yellow, colon blinking.
- The five lines (C4) appear one at a time as the visitor scrolls, each `clamp(26px, 3.4vw, 52px)`, `wght 700`, stacked in columns 3 to 11. The current line is white; earlier lines stay on screen in `#8A8A90`.
- At line 3 ("One doesn't pick up…") the colon stops blinking.
- At line 5 the yellow field wipes up from the bottom of the viewport (`clip-path`, tied to scroll), the text turns ink, and "being that first answer" gets an ink underline bar.
- Then the link "See how we'd set this up for you" as a primary button.
- Reduced motion or no JavaScript: a normal ink section with the five lines listed and the last one on a yellow block.

### 5.5 Services (paper), `#services`
- Left, columns 1 to 5, sticky while the list scrolls: H2, intro, text link "See all 15 services".
- Right, columns 6 to 12: an index. Four group names in Small `wght 700`, each followed by its services as rows. Each row is a `<details>`: the service name at 28px `wdth 110 wght 700` and a plus sign at the right; hairlines between rows.
- Row hover: a yellow field wipes in from the left behind the name (200ms) and the name shifts 12px right.
- Open: the plus rotates to a cross; the row shows the one-liner, three "what you get" points and a text link "Explore {service}". Height animates 350ms. One row open at a time (`name` attribute on the details). "Google & Meta ads" is open on load.
- No example panels, no mock interfaces, no icons.

### 5.6 Work (ink), `#work`
- Head: H2 and intro left; two 56px square arrow buttons right (1.5px white border; hover: yellow fill, ink arrow).
- A horizontal strip of the six reels, each 9:16, `min(68vh, 620px)` tall, 16px apart, native horizontal scroll with snap, drag with a mouse, arrow keys when focused. About three and a half show on desktop, so it is obviously scrollable.
- Each shows its poster. The reel nearest the centre plays its muted preview while the section is on screen; all others pause. Videos use `preload="none"`.
- Under each reel: its label, and either "30s · Watch the full reel" (text link) or "Preview".
- Hover on a reel with a full version: a yellow square with an ink play triangle grows from its bottom-left corner (200ms).
- Clicking one opens the **player**: a full-screen ink dialog, the full reel centred at 90vh with sound and native controls, the word "Close" top right, previous and next arrows, Esc closes. Full files load only now. Fires `reel_play`.
- After the strip: the primary button (yellow fill, ink label on this section) "Let's plan your next reel".

### 5.7 Who we work with (paper)
- Flipped split: the list in columns 1 to 7, the heading block (H2, intro, button) in columns 9 to 12.
- The list is five rows with hairlines: the audience name in H3 at the left (fixed 260px column), the line beside it in Body. Row hover: yellow background. Nothing else moves.

### 5.8 How it works (paper), `#process`
- H2 and intro across the top (columns 1 to 7), the button "Start with step one" at the right end of the same row.
- Below, four equal columns divided by vertical 1px rules, a top rule that draws on entry. In each: the step number as a big numeral (120px), the step title in H3, the text in Body.
- Phones: the columns stack with horizontal rules; numerals 72px.

### 5.9 Two ways to work (paper and yellow)
- H2 and intro on top.
- Two columns divided by a vertical ink rule, no cards. Left: Project on paper. Right: Ongoing on a yellow field that runs to the container edge. Each: the name in H2 size, the scope note in Small `wght 700`, the description, the four points as a ruled list with an ink tick, and its button (primary on both).
- Under both, a ruled row of the three notes in three columns; the bold lead-in is `wght 700` ink.

### 5.10 Team (paper)
- Left, columns 1 to 6: H2, the note in Lead size, the signature line `wght 700`, the button.
- Right, columns 7 to 12: the three portraits side by side, cropped 3:4, shown in greyscale (`filter: grayscale(1) contrast(1.05)`). On hover or keyboard focus a portrait returns to full colour over 400ms (fourth motion moment, a small one). On touch screens each turns to colour when it is fully in view. Name in H3 and role in Small under each.

### 5.11 FAQ (paper), `#faq`
- Left, columns 1 to 4, sticky: H2 and the WhatsApp line (text link).
- Right, columns 6 to 12: seven `<details>` rows with hairlines. Question at 21px `wght 650`, plus sign at the right that rotates to a cross. Answer in Body, max 60ch. Height animates 350ms. Row hover: yellow background.

### 5.12 Final and form (yellow), `#contact`
- A full yellow field with an ink rule above.
- Left, columns 1 to 6: H2 at H1 size, the intro in Lead, the three "what happens next" steps as a ruled numbered list (number in `wdth 68 wght 800` 40px), then the "Prefer to talk?" line with text links.
- Right, columns 8 to 12: the form on a paper panel with a 1px ink border. This is the one real form on the page. When a button elsewhere opens the form sheet, this same form node moves into the sheet and moves back on close, so progress is never lost.
- Form details: title and "Step 1 of 2" on one row; a two-segment progress bar (4px, ink for done, soft rule for not yet); step 1 choice rows; step 2 fields; errors under each field; the consent line in Small; the failure message in `--error`; the success state replaces the form with a yellow tick block, the thank-you heading and the two buttons.
- Step change: the leaving step moves 16px left and fades (150ms), the new one comes from 16px right (250ms).

### 5.13 Footer (ink)
- Four columns on ink with white text: logo (`logo-light.png`) with the line and a WhatsApp secondary button (white border); Services; Company; Visit or call.
- A rule, then the base line in Small. Links get the yellow bar on hover. No oversized wordmark.

### 5.14 Phone bar
- Under 600px a fixed bar at the bottom, ink, three segments divided by rules: "Call", "WhatsApp" (green glyph), and "Free growth plan" on yellow with ink text. 56px high plus the safe-area inset.
- It hides while the form sheet or the player is open, and while the final form is on screen.

### 5.15 Contact page (`/v6/contact/`)
- Same masthead, footer and phone bar. A yellow top field with the C15 heading as H1; below on paper, the four ways to reach us as ruled rows on the left and the same form on the right.
- Moving between home and contact uses a cross-document view transition (`@view-transition { navigation: auto; }`); the masthead keeps its place.

## 6. Interaction and UX rules

- **One primary action:** the free growth plan. Every primary button opens the same form sheet and records where it was opened from. Calling and WhatsApp are always offered next to it.
- A primary action is on screen or one tap away at every scroll position (masthead button on desktop, phone bar on phones).
- Scrolling is native. No smooth-scroll library, no scroll hijacking, no horizontal movement driven by vertical scroll. In-page links use `scroll-behavior: smooth` (off with reduced motion) and `scroll-margin-top`.
- No custom cursor, no pop-ups, no cookie wall, no chat bubble on this page, no auto-playing sound, no carousels that move by themselves.
- Tap targets are at least 48px. Every control has visible hover, focus and pressed states.
- Everything works with the keyboard and without JavaScript, apart from the form submission itself and the pinned scenes, which fall back to stacked sections.

## 7. Technical plan

- Static HTML, CSS and JavaScript, no build step, no libraries. New folder `verdexo-fresh/v6/` with `index.html`, `v6.css`, `v6.js`, and `contact/index.html`. Media stays in `/media/`. Preview at `http://localhost:4400/v6/`.
- **Scroll effects:** `position: sticky` for pinning. One helper in `v6.js` watches elements marked `data-scrub` with an `IntersectionObserver` and, only while they are near the screen, writes their progress (0 to 1) to a `--p` custom property inside `requestAnimationFrame`. CSS does the rest with `calc()`.
- **Accordions:** `<details>` with `interpolate-size: allow-keywords` and a `::details-content` height transition; browsers without it simply open instantly.
- **Form:** one `<form>`, moved between the final section and the `<dialog>` sheet. Sends only on `verdexoventures.com`; elsewhere it shows success and logs. Honeypot, validation messages and `dataLayer` events as listed in the content deck.
- **Budgets:** CSS under 45 KB, JavaScript under 25 KB, both unminified. No image above the fold. Largest paint is the H1 text. Targets on a mid-range phone: largest paint under 1.5 s, layout shift under 0.02, interaction delay under 200 ms.
- **Media:** `width` and `height` on every image, `loading="lazy"` and `decoding="async"` below the hero; reel previews `preload="none"`; full reels fetched on click.
- **Accessibility:** one H1, ordered headings, landmarks, a skip link, table headers with `scope`, alt text that states what each screenshot shows, 4.5:1 contrast for all text, reduced-motion support, focus kept inside open dialogs.
- **Head:** metadata and JSON-LD per the content deck; `theme-color` `#FFD400`; `noindex` stays on until launch.

## 8. Build order

1. With the user's go-ahead, commit the current work on `feat/v5` as an archive, then create `feat/v6` from it. No push.
2. Copy the three full reels into `verdexo-fresh/media/reels-full/`.
3. `v6.css`: tokens, base, type, grid, rules, buttons, links, fields.
4. `index.html`: full semantic page with all content, no motion. Check it reads well with CSS only.
5. Masthead, menu, phone bar.
6. Form, form sheet, validation, preview-safe sending, tracking events.
7. Hero, load sequence, page turn.
8. Results: evidence scene, ledger, phone fallback.
9. Story scene.
10. Services index, Work strip and player, the remaining sections, footer.
11. Contact page and the view transition.
12. Run every check in section 10, fix, then show the user desktop and phone captures.

## 9. Banned list (check each before hand-over)

Gradients of any kind · drop shadows and glows · glass or blur panels · rounded cards and pill shapes · badges, chips and eyebrow labels · uppercase tracked labels · Inter, or a second typeface · an italic-serif word inside a sans headline · gradient text · icon-in-a-rounded-square feature grids · three equal cards in a row · bento grids · decorative icons, sparkles or emoji · blobs, 3D objects, illustrations · stock or AI-made images (including `about-studio.jpg`) · coded device, chat or dashboard mock-ups · the same fade-up on every element · marquees and logo tickers · counters for numbers that are not real · custom cursors · smooth-scroll libraries · hard offset "brutalist" shadows and thick cartoon borders · cream background with serif and terracotta · a giant wordmark in the footer · purple · centred body text · em-dashes and filler phrases in copy · anything from an earlier Verdexo version.

## 10. Checks before hand-over

Use the scripts in `_qa/` (`drive.mjs`, `audit.js`, `contrast.js`, `form-test.js`); they are test tools, not design.

- Contrast: nothing under 4.5:1 on home and contact.
- Widths 320, 390, 768, 1024, 1180, 1440, 1920 and 844×390: no sideways scroll, nothing clipped, tap targets 48px.
- No console errors. The form opens from every primary button, validates, shows success, returns to its place, and makes no network request on localhost.
- With reduced motion and with JavaScript off: every section readable, nothing hidden.
- Keyboard pass: masthead, menu, hero choices, form sheet, ledger rows, accordions, reel strip, player.
- Speed: Lighthouse mobile run for largest paint, layout shift and interaction delay against the budgets. Reels pause off screen; no full reel loads before a click.
- A final read of the page against the banned list, and a diff of every number and sentence against the content deck.

## 11. Decisions for the user (defaults are used unless changed)

1. **Accent colour.** Default: signal yellow `#FFD400`. It is a single token, so it can change in one line.
2. **Headline size.** An earlier rule said "no oversized type". This plan caps the H1 at 84px and uses very large type only for real numbers. Say so if that is still too big.
3. **Scope.** Default: home and contact first; service and location pages follow once the look is approved.
4. Still open from before: the founders' approval of the team note, and which public email to show.
