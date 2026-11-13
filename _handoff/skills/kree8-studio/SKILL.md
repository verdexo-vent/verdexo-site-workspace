---
name: kree8-studio
description:
  Recreate the kree8.studio design language (the studio behind Cluely, Apptics, Anything, tl;dv, Terac, Ticketapp,
  Spotlight…) in web pages: its app-shell "letter" site, its SaaS client sites, its portfolio presentation, tokens,
  components, sections and motion, with measured values and drop-in CSS/JS. Use when asked for a kree8, kree8.studio or
  "kree8-style" design, or when building a premium, tactile, soft-grey studio/SaaS site in that manner.
---

# kree8.studio design language

Everything here was measured from the live sites (computed styles, stylesheets, JS bundles, frame captures) on
2026-10-28. Values are exact unless marked approximate. The assets are original code that reproduces the look; never
copy kree8's or its clients' copywriting, illustrations, photos, logos or 3D renders. Make or source your own.

## Two modes, pick one first

kree8 runs **two distinct languages**. Mixing them is the most common way to get it wrong.

1. **Studio mode (kree8.studio itself).** A desktop "app": left sidebar + one rounded light-grey sheet that scrolls
   inside. The page reads like a **letter**: short 24px lines in slate blue `#304F67`, one 660px column, sections
   separated by **etched hairlines with an uppercase label**, emphasis done by hand (lime highlighter swipes, a
   drawn ring, inline app-icon tiles, letter tiles, polaroids with Caveat captions). Saturated colour appears only as
   content (lime/blue price cards, 3D grass art, client shots). Use for studios, personal brands, founder-led
   services, "about us"-heavy pages.
2. **Client/SaaS mode (what they ship for clients).** Centred two-tone hero over a product or an atmospheric
   painted/3D scene, white or near-white canvas, rich single-hue gradient panels, glossy 3D icon tiles, product UI
   cards in bento grids, logo marquees, testimonial blocks, gradient CTA panel, big footer. Each client gets its
   own palette and type ("Versatility" is kree8's stated philosophy). Use for product landing pages.

Read `references/foundations.md` for both, then the mode's sections.

## Files

| File | What it gives you |
|---|---|
| `references/foundations.md` | Colour, type, spacing, radii, depth recipes, layout grid: both modes, exact values |
| `references/components.md` | Every component with exact CSS: pills, nav, tabs, chips, toggles, steppers, tiles, frames, cards, price cards, inputs, dividers, annotations |
| `references/sections.md` | Section catalogue with anatomy, studio mode in page order + client-site patterns |
| `references/motion.md` | Every animation: triggers, durations, easings, springs, shaders, Lottie, with code (vanilla + Framer Motion) |
| `references/portfolio.md` | How kree8 presents work (galleries, frames, mockups, App Store shots) and the range of client styles |
| `references/sites/*.md` | Full measured dissections: kree8.studio, Terac, tl;dv, Apptics, Cluely, Anything (kree8 work), Contra, time.fun (archived), Bags (client brands; kree8 only did parts, attributions flagged inside) |
| `assets/kree8.css` | Drop-in tokens + classes for every studio-mode piece (`.k8-*`) |
| `assets/kree8-motion.js` | Dependency-free interactions: reveal, ring draw, spring tilt + glare, fan stack, slider, infinite canvas, WebGL liquid gradient |
| `assets/demo.html` | A working studio-mode page using both; open it (serve over http) to see the kit |
| `assets/client-starter.html` | A client-mode SaaS page skeleton (tl;dv/Apptics school) driven by six brand variables |
| `tools/` | The CDP measuring kit used for this research (`run.sh`, `drive.mjs`, `dissect.js`…) to re-measure kree8 or study a new client site |

## Workflow

1. **Choose the mode** and, for client mode, choose ONE client-site reference whose mood fits (see `sites/`), then
   change its palette and type to the brand. Never clone a site layout or its art.
2. **Set tokens** from `foundations.md` (or `kree8.css` for studio mode). Keep the slate ink + soft-grey neutrals
   unless the brand needs otherwise.
3. **Lay out sections** from `sections.md`. Studio mode: hero → showreel frame → story → labelled dividers between
   chapters → proof (carousel/icon grid) → pricing → testimonial fan → team marquee → signed final note → scene
   footer. Client mode: hero + product → logos → bento features → stats/testimonials → CTA panel → footer.
4. **Add depth with the shadow recipes**, never flat borders alone: long lavender-grey layered shadows, a white 8px
   border on media frames with a solid "ledge", 1px gradient hairlines on pills, inset white glows on raised greys.
5. **Add motion from `motion.md`**: quiet by default (150–200ms hovers, fades on view), with 1–3 signature moves
   (ring draw, spring-tilt price card, fan stack, marquee, liquid gradient, swinging badge, word scramble).
6. **Check**: contrast (slate on grey passes; the `#A0AFBB` muted words are for large headings only), nothing
   bounces, phone layout (story collapses, Phudu uppercase section titles appear, buttons go full-width),
   reduced-motion fallback.

## Non-negotiables (what makes it read as kree8)

- Ink is **slate blue `#304F67`**, never black. Muted second tone **`#A0AFBB`**. Neutrals **`#E8E8E8` / `#EFEFEF` /
  `#F0F2F5`**, not pure white backgrounds (white is for pills, cards and frame borders).
- Headings **600 weight, −0.04em tracking, 119% line height**; story text **24px/160%/500**. Display labels in
  **Phudu 800 UPPERCASE**. Handwriting (Caveat) only for captions.
- **Pills everywhere**: 50px radius, white, 1px white-gradient hairline, 4-layer lavender shadow. Icons inside are
  glossy 3D emoji-style, 22–28px.
- **Etched hairline** = `#D6DCE1` line over a 50% white line.
- **Radii**: sheet 29, cards 26, media frame 40 (inner 32), price card 20, rows 18, tiles 12, polaroids 11.
- Motion is **small, physical, hover-led**: lift −6px + rotate −8.8deg, straighten on hover, spring tilts, 50s
  marquees. No scroll-jacking, no smooth-scroll library, no parallax overload.
- Annotations are **hand-made**: lime highlighter at ~27% opacity, a 3px `#6FCB00` ring drawn over 2s.

## Anti-patterns

- Copying kree8's own sidebar shell for a client product page (studio mode is for studios).
- Pure black text, grey `#666` body text, blue links, drop shadows with black at high alpha.
- Purple-to-blue multi-stop gradients across whole sections, rainbow/multicolour gradient text, glowing "AI orb"
  clichés (unless the chosen client reference genuinely uses one, e.g. Contra's orb). A subtle same-hue text gradient
  (Cluely: near-black → slate) or a timed shine sweep (Anything) is fine.
- Dense card grids of identical boxes with icons + 3 lines of text.
- Bouncy springs, big parallax, everything animating at once.
