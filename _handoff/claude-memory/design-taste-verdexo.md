---
name: design-taste-verdexo
description: "The user's design taste for Verdexo sites, learned from rejections; check before any visual design work"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 785024cf-c8d0-4a3c-b76a-b2d0608f04ef
  modified: 2026-10-26T10:24:43.403Z
---

For Verdexo web design, the user wants:
- **Clean, premium, uncluttered.** No big bulky cards everywhere; use cards only where content is a unit (forms, an address box). Prefer lists, rows, hairlines, tables and spacing.
- **A neutral palette** (white or soft grey, navy-black text) with violet used sparingly, ideally only on the primary CTA. "All shades of purple", lavender skies, purple gradients and gradient text read as "AI generated".
- **Conversion-first without being obnoxious.** The same CTA appears at decision points (hero, after proof, after services, the end), with real proof beside it, plus a sticky header CTA.
- **UX first and fast.** Keep it light. Purposeful motion only (no gimmicks, no scroll-jacking).
- **Their own style.** Draw individual elements from references (kree8's *client* sites such as Apptics, tl;dv and Cluely, plus their shop project) and turn them into a style of our own. Don't conglomerate the references.

**Why:** On 2026-10-26 the user rejected v1 as flat and AI-looking, then rejected v2 as cluttered, card-heavy and purple-heavy. They approved the direction of v3: an editorial layout with numbered section labels, hairlines and a single violet CTA.

**Then:** v3 (calm editorial, left/right hero) was called "bland, AI slop". They want the kree8 client-site character back: a centred hero (they hate left-right hero splits), the lead-flow scene, parallax, floating 3D objects, marquees and visible motion, but on the neutral palette without clutter. Balance: lively and premium, not flat and not busy.

**Colour rule (2026-10-26):** blue-to-purple gradients, gradient text and multicolour "aurora" glows are "trademark AI slop" to them. Use solid brand colours: ink text, solid violet (#6d3fd0 / #6a3ccd) for accent phrases and CTAs, a hand-drawn violet underline for emphasis, warm neutral frames (#efece6) and a warm paper hero (#faf9f6).

**How to apply:** Start from that editorial system. Before adding a card, a gradient or colour, ask whether it earns its place. Related: [[references-are-inspiration]], [[verdexo-website-v2]].

**v8 rejected too (2026-10-26):** a page of identical rhythm (centred heading with a violet accent phrase, then a white card grid on grey) repeated 8 times reads "really really bland" even when each part is tidy. What the kree8 client sites do instead, measured from full captures: one big atmospheric hero visual (Cluely's painted landscape behind a large product window); solid tinted "plates" holding crafted UI, with the caption *outside* the plate (no bulky card text); one saturated brand colour used as a big surface somewhere (a solid blue card, a colour wedge), not only as accent text; two-tone headings in ink + grey; an integrations constellation (brand tiles linked to the logo) around the final CTA. Vary section shapes; never repeat the same layout twice in a row.

**Readability (2026-10-26):** the user found pale greys "so light it's tough to read". Every text must pass WCAG contrast (4.5:1 body, 3:1 large); the grey half of two-tone headings is #6b7585, not #98a1b0; no real-content text under 14px. Type is now Inter (opsz) with lighter negative tracking than Geist needed. Run a computed-contrast sweep in the browser after any colour change.

**What "kree8 aesthetic" actually means (v10, 2026-10-26, user: "except the hero nothing fits"):** studied kree8.studio/projects/websites live. Their client sites use: big rounded white panels on a soft grey page; square illustration tiles, each a rich single-hue gradient with one glossy 3D object (card, shield, headset) plus floating UI chips; white feature cards holding small product UI; a solid dark panel for contrast; visible scroll motion. Rich single-hue tiles are fine (it's multicolour blue→purple washes and gradient text that read as slop). v10 home built this way with Codex tiles (scripts/gen-tiles.sh) and a scroll engine (--p, --pin, tilt) in motion.ts.

**v10 rejected as "cluttered, AI slop" (2026-10-26).** Generated 3D tiles, floating chips, mock UIs and every section boxed in a panel all read as AI. v11 rules (researched: AI tells = abstract art instead of real product, three-card grids, everything in rounded cards, glows, generic copy): nothing generated below the hero, only real proof (dashboards, reels, founders' photos); hairlines and whitespace instead of boxes; one accent colour; editorial headings (sans ink line + Instrument Serif italic line); calm motion only. Hero stays as is.

**2026-10-27, "so-so, amateur" (verdexo-site, below the hero):** cause was small dense mock UIs (11–13px text), card-in-well-in-card nesting, and chip + centred heading + white card repeated every section. Fix that landed: one big simple view per tinted plate with the caption outside, no text under 14px in visuals, two-tone headings at up to 62px, plain text labels instead of icon pills, varied heads (centred / left / split), one dark navy results panel, hairline lists instead of card grids on inner pages. Rules in verdexo-site/docs/DESIGN.md §9.

**Typography (2026-10-27, user: "fix font and typography"):** verdexo-site had silently been on a system font stack with ~40 sizes. Now Inter (opsz) self-hosted, whole-pixel sizes ≥14px, weights 400/500/600 only, no tiny uppercase tracked labels. Keep it that way; don't add new half-pixel sizes or a second family.
**Then (same day):** plain Inter was "this ain't it". When the user can't say what they want, show 3–4 real directions rendered on the actual page side by side; they were unsure and said "continue", so I built the sans + serif-italic accent direction (Instrument Sans headings, Instrument Serif italic second tone, Inter body). Not yet confirmed as liked.
