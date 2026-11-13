# Verdexo website v4: research and build plan

Status: plan only. Nothing here has been built. Written for the executing model to follow step by step.

## 1. Goal

One home page whose only job is conversions: a visitor books a call, sends a WhatsApp or asks for a free growth plan. It should look premium and hand-made, in the spirit of kree8 studio's work, without copying any kree8 layout, copy or art.

## 2. Why both current versions feel flat

Findings from reviewing both versions against the kree8 skill, the unslop skill and conversion research.

1. **The main button leads nowhere.** Every "Book a free discovery call" button links to `/contact`, which does not exist in `verdexo-fresh/`. This is the biggest conversion problem and has nothing to do with looks.
2. **Proof comes too late.** The strongest assets are real: nine ad dashboards, six reels and three founders. The hero shows none of them. A visitor has to scroll past two service sections before seeing a single real number.
3. **No story.** Both versions are a stack of similar blocks (heading, cards, heading, cards). kree8's own page reads like a letter with a problem, a turn and a resolution. Ours never says why a business loses enquiries in the first place.
4. **Every section has the same weight.** kree8's rule is one "hero object" per section with quiet type around it, and never two identical layouts in a row. Ours repeats the card grid.
5. **Invented visuals read as cheap.** The phone and card mock-ups were rejected for this reason. Real material (dashboards, reels, faces) is what makes the page credible, and kree8 presents real work in big frames for the same reason.
6. **The page asks for the biggest commitment first.** "Book a call" is a high-commitment ask. The paid landing page already has a lower-commitment offer (a free growth plan through a 2-step form) with a working lead pipeline, and the main site ignores it.

## 3. Research summary

### kree8 patterns worth borrowing (from the kree8 skill's measured references)

| Pattern | Where kree8 uses it | How we use it |
|---|---|---|
| Framed media with a white border and ledge shadow | Showreel and every project shot | Every real dashboard and reel sits in this frame |
| Hand annotations: highlighter swipe and a drawn ring | Story text on kree8.studio | Ring the key number on a real dashboard; highlight one phrase per section |
| Icon tile inside the headline | kree8 hero | One small glossy tile inside the hero headline |
| Letter-style story with short lines and faded "not this" lines | kree8 home | The "9:42 PM" story section |
| Stats band | Apptics | Three real figures with their source line |
| Tilting price card with glare | kree8 pricing | The "Ongoing" plan card |
| Founders inside a sentence, then a signed note | kree8 "Who are we" and "Final note" | Founder avatars inline, then a short first-person note |
| Section rhythm: split, centred, full-bleed, grid, never twice in a row | All client sites | Layout order in section 5 |
| Quiet motion with 1 to 3 signature moves | All | Ring draw, reel wall, price card tilt. Nothing else loops |

Type stays as kree8's Apptics measurement, already in the unslop version: Inter display cut (optical size 32, weight 600, tight tracking) for headings and regular Inter for text.

### Conversion findings

Sources are mostly vendor blogs, so treat numbers as direction, not fact.

- One primary action per page, repeated, with action wording ("Get my free plan", not "Learn more").
- A specific number in or next to the hero beats a generic image hero.
- Proof belongs next to each call to action, and specific figures beat vague claims.
- Multi-step forms with a progress bar complete more often than one long form. This has the best data of the four.
- A WhatsApp option and a sticky mobile action bar both lift response on lead pages (vendor-reported).
- Short video proof is persuasive; no reliable number exists for it.

Sources: [Digital Applied 2,000-page study](https://www.digitalapplied.com/blog/landing-page-conversion-study-2000-pages-tested-2026), [Clay: website conversion tips](https://clay.global/blog/web-design-guide/tips-to-boost-website-conversions), [ManyRequests: agency websites](https://manyrequests.com/blog/agency-website/), [Rework: landing pages and web forms](https://resources.rework.com/libraries/lead-management/landing-page-lead-capture), [Apexure: lead generation landing pages](https://www.apexure.com/blog/landing-page-lead-generation-guide-to-generate-business-leads), [VWO: lead generation landing pages](https://vwo.com/blog/lead-generation-landing-page/), [Orbitforms: lead generation landing pages](https://orbitforms.ai/blog/lead-generation-landing-pages), [Impeccable: tells of AI design](https://impeccable.style/slop), [unslop skill](https://github.com/heydamir/unslop).

## 4. Direction for v4

- **Base:** the clean discipline of the unslop version (proportions, one accent, Inter, 4px grid) plus kree8 craft applied only to real material.
- **Bring back from the original, because the user said they love them:** the spinning 3D reel wall in "Our work" and the "How it works" timeline with glossy tiles.
- **Never again:** coded phone or card mock-ups in the hero, oversized type, uppercase tracked labels, looping decoration, invented proof.
- **One primary action everywhere:** "Get my free growth plan" opens the 2-step form. Secondary: "Chat on WhatsApp". Phone number stays in the header and the mobile dock. "Book a call" becomes a choice inside the form's success step and on the contact page.

## 5. Page structure, in order

Each section lists its layout, its one hero object and its call to action.

| # | Section | Layout | Hero object | Action |
|---|---|---|---|---|
| 1 | Header | Plain sticky bar | none | Primary button + phone |
| 2 | Hero | Centred, short | Headline with one inline glossy tile, plus a real-number proof line | Primary + WhatsApp |
| 3 | Results | Dark full-bleed | Featured real dashboard in a ledge frame with a drawn ring on the key number | Primary beside the featured result |
| 4 | Story | Narrow letter column | Short lines with one highlighter swipe and faded "what usually happens" lines | Text link to the form |
| 5 | What we do | Split with tabs | The existing service panel, tidied | "Explore" links |
| 6 | Our work | Full-bleed | The original 3D reel wall | "Let's make your next reel" |
| 7 | More services | Grid | Five cards plus a small icon grid for the remaining services | "See all 15 services" |
| 8 | Who we work with | Split list | Etched list | none |
| 9 | How it works | Split, sticky heading | The original timeline with glossy tiles | "Start with step one" opens the form |
| 10 | Plans | Two cards | Tilting "Ongoing" card | Two plan buttons open the form with the plan preselected |
| 11 | Team | Centred | Founders' photos and a short first-person note | Primary |
| 12 | FAQ | Split | Questions list | WhatsApp link |
| 13 | Final call to action | Blue sky panel | The 2-step form itself, embedded, next to "what happens next" | The form |
| 14 | Footer | Dark | none | WhatsApp |
| – | Mobile dock | Fixed bar | none | Call, WhatsApp, Free plan |

### Section notes

**Hero.** Headline 56 to 60px on desktop, 36 to 40px on phones, two lines. Above the buttons, one proof line taken from a real dashboard, linking down to Results: "628 WhatsApp chats in 30 days for one client, at ₹86.74 each. See the dashboard." Under the buttons, the one-line reassurance already written ("We reply within one working day. Your ad budget goes straight to Google and Meta."). No image, no mock-up. The Results section starts within the first scroll so proof is visible almost immediately.

**Results (moved up to second).** Lead with one featured result at large size: the 628-chat Meta dashboard, in a kree8 ledge frame, with a hand-drawn ring animating once around the "628" and a plain caption. Beside it, the number, the cost per chat and the primary button. Below, the existing arrow carousel with the other eight. Keep the disclaimer line. A stats band of three real figures sits at the top of the section: 34,500 conversions, 628 chats, $15.36 per conversion, each with its account and date range.

**Story.** New section, written from the landing page's "9:42 PM" idea, which is already approved copy territory: someone searches at night, messages, and the business that answers first gets the booking. Six to eight short lines at 22 to 24px in a 660px column. Two lines faded to 30% for the usual outcome ("Not a missed call. Not a reply the next afternoon."), then the full-colour line with a highlighter swipe. No pictures. End with a text link: "See how we'd set this up for you."

**What we do.** Keep the three-tab panel. Remove the auto-switch (already off in the unslop version). Keep the small coded UI examples here, since the user has not objected to these, but reduce each to one card so nothing floats or overlaps.

**Our work.** Port the original reel wall (`site.js` reel section, `site.css` `.arc*` rules), including the fix that pauses videos off screen. Keep the JSON list so reels can be added.

**More services.** Keep the five cards as built (Websites, WhatsApp and CRM, SEO and AI search, Social media, Copywriting). Replace the "Also:" sentence with a compact kree8-style icon grid of the remaining services, each a small glossy tile and a label linking to its page.

**How it works.** Port the original version with glossy step tiles, numbered dots and the scroll-filled rail.

**Plans.** Keep content. Add the kree8 spring tilt and glare to the blue "Ongoing" card on pointer devices only (spring 150/20/0.5, ±6 degrees, perspective 1000px). No tilt on touch or with reduced motion.

**Team.** Photos in white frames as now. Add a short note in the founders' voice, three or four sentences, built only from facts in `verdexo-brief/01-business.md`. Mark it in the hand-over as "needs the founders' approval before going live". Use typed names, not signatures, since no signature files exist.

**Final call to action.** The blue sky panel holds the embedded form on the right and the three "what happens next" steps on the left. This replaces the dead `/contact` link as the end point of every button.

## 6. Conversion mechanics

### The form

- **Reuse the landing page's pipeline.** Same fields and endpoint as `verdexolandingpage/lp/index.html`: step 1 `needs` (multi-select: AI receptionist, Google and Meta ads, SEO and AI search, Content and web), step 2 `name`, `business`, `phone`, plus the hidden honeypot `company_website`. It posts JSON to `/lead.php` and FormSubmit, as the landing page does. Read lines 850 to 880 and 1080 to 1200 of that file and mirror the payload exactly, adding a `source` field with the section the form was opened from.
- **Two places:** embedded in the final section, and as a dialog opened by every primary button (`<dialog>`, focus trapped, Esc closes, the page behind does not scroll).
- **Progress:** "Step 1 of 2" with a thin bar. Step 1 has no typing, only taps.
- **Success step:** confirmation, the "reply within one working day" promise, and two follow-ups: "Chat on WhatsApp now" and "Call us".
- **Safety:** on any host other than `verdexoventures.com`, the form must not send. It shows the success step and logs the payload to the console. No test leads from previews, ever.

### Other paths

- **WhatsApp links** carry a prefilled message naming the section they were tapped in.
- **Phone** in the header from 1140px up, and in the mobile dock.
- **Contact page:** build `/contact/index.html` as a short page with the same form, phone, WhatsApp, address and map link, so old links and the footer resolve.

### Tracking

GTM-KXVP5ZFP already loads only on the production host. Push these events to `dataLayer`: `cta_click` (with section), `form_open`, `form_step`, `form_submit`, `whatsapp_click`, `call_click`, `reel_play`, `results_arrow`. This is what lets the team see which section actually converts.

### Speed

- No three.js on the page unless the reel wall needs it (it does not; the wall is CSS 3D).
- Largest paint under 1 second on the test machine, no layout shift, no long task over 200ms.
- Lenis stays for wheel scrolling, served from `vendor/`.

## 7. Visual system

One stylesheet, written fresh. The unslop stylesheet is three layers of overrides on top of `site.css` and should not be extended further.

- **Colour:** ink `#111827`, body `#4b5565`, muted `#6b7487`, hairline `rgba(17,24,39,.09)`, raised `#f5f7fa`, accent blue `#1769c4`, night `#0b0d14`. Semantic green only for "booked" and "posted" states.
- **Type scale:** hero 60, section title 40, panel title 30, card title 20, body 17, small 14. Weights 400, 500, 600 only. Sentence case everywhere.
- **Spacing:** 4px grid. Section padding 112 on desktop, 72 on phones. Card padding 32. Gaps 16.
- **Radius:** buttons and chips full pill; cards 24; frames 28 with a 6px white border; panels 40.
- **Depth:** kree8 lavender-grey layered shadows (`--k8-sh-pill`, `--k8-sh-card`, `--k8-sh-ledge` values from `~/.claude/skills/kree8-studio/assets/kree8.css`). No coloured glows.
- **Glossy tiles:** only as category markers (service tabs, service card titles, step tiles, the hero's inline tile). Never as decoration.
- **Motion:** one fade-and-rise per block on scroll. Signature moves: ring draw on the featured result (2s, once), the reel wall, the price card tilt. One easing curve, `cubic-bezier(.22,1,.36,1)`.

## 8. Build steps for the executing model

Work in a new folder so both existing versions stay untouched for comparison.

1. **Scaffold.** Create `verdexo-fresh/v4/` with `index.html`, `v4.css`, `v4.js`. Add `noindex`. Copy the head, the icon sprite and the GTM snippet from `verdexo-fresh/unslop/index.html`.
2. **Stylesheet.** Write `v4.css` from the tokens in section 7. Port only the rules needed, renamed cleanly. Do not link `site.css` or `unslop.css`.
3. **Sections 1 to 4.** Header, hero, results (featured result, stats band, carousel), story. Port the carousel logic from `unslop/site.js`.
4. **Sections 5 to 9.** Service panel, reel wall (from the original `site.js` and `site.css`), more services, who, how it works (original).
5. **Sections 10 to 14.** Plans with tilt, team with note, FAQ, final section, footer, mobile dock.
6. **Form.** Build the 2-step form component and the dialog. Mirror the landing page payload. Add the host guard. Wire every primary button to it.
7. **Contact page.** `verdexo-fresh/contact/index.html` using the same styles and form.
8. **Tracking.** Add the `dataLayer` events.
9. **Responsive pass.** Check 320, 390, 768, 1024, 1180, 1440 and 1920 wide, and 844x390 landscape: no sideways scroll, nothing clipped, tap targets at least 44px, the nav keeps its links down to 760px and shows the menu below that.
10. **Quality pass.** Run the unslop checklist and the kree8 anti-pattern list against the page. Measure paint time, layout shift and long tasks. Confirm no console errors and that the form does not send on localhost.
11. **Hand-over.** Open `http://localhost:4400/v4/` and report what was built, what was checked and what needs the user's input.

## 9. Rules that stay in force

- Do not touch the live site, Hostinger or the main branches. Ask before any deployment.
- Never send test leads from previews.
- No invented results, reviews, client names, prices, hours or statistics. Use only facts from `verdexo-brief/`.
- Keep `/landing-page`, `/privacy`, `/leads/`, `/lp-chat.php`, `/contact.php`, `/lead.php` and GTM-KXVP5ZFP working.
- Reels appear only in "Our work". Real ad screenshots appear only in Results.
- kree8 is inspiration only: no copied layouts, copy, art or logos.
- No permanent deletion. Move files to the Trash or keep backups.
- No coded phone or card mock-ups in the hero. No oversized type.

## 10. What the user could supply to lift conversions further

The page works without these. Each one would add real proof, which research and kree8's own page both lean on most.

1. Two or three client testimonials with permission to publish, ideally 30 to 60 seconds on video.
2. Client logos or business types that can be named.
3. The Google Business Profile rating and review count.
4. Full-length versions of the three reels that only exist as 6-second previews.
5. One public email address (the site currently uses two).
6. The founders' approval of the short team note.

## 11. Decisions for the user before the build starts

1. **Primary action:** "Get my free growth plan" (recommended, lower commitment and the pipeline exists) or keep "Book a free discovery call".
2. **Hero proof line:** allow one real figure in the hero as text (recommended). This keeps screenshots inside Results.
3. **Chat assistant:** bring the landing page's "Ask us anything" assistant onto the main site, or leave it for later (recommended: later).
4. **Which version becomes the base afterwards:** v4 replaces both, or stays a third option until compared.
