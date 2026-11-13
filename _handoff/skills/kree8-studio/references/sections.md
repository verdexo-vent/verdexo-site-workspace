# Sections

## A. Studio mode: kree8.studio home, in order

The page is a letter. Every block sits in the 660px column unless it is media (860) or wide (1036). Between
chapters: an etched divider with an uppercase label. Copy is first-person, conversational, short lines, ellipses,
smileys (":)"), dashes as list bullets. Write your own words in that voice; never reuse theirs.

| # | Section | Anatomy | Signature move |
|---|---|---|---|
| 1 | **Hero** | Eyebrow (social proof figure) → 3-line two-tone H1 with an inline animated app-icon tile after the first word → two white pills with glossy icons | Icon tile inside the headline; muted phrase in the middle lines |
| 2 | **Showreel frame** | 860 ledge frame, autoplay muted video (3D brand film), glass play disc, control bar (play, mute, full screen) inside the frame | The frame itself (8px white border + solid ledge) |
| 3 | **Story: the struggle** | 4–6 short 24px lines; inline images inside sentences (hand-lettered word, store icons that hop on hover); a highlighter on the punch phrase | Objects living inside the text |
| 4 | **Divider "What's the real problem?"** → named problem | "It's" + the problem word spelt in tilted letter tiles; dash list; a highlighter on the resolution | Letter tiles |
| 5 | **Divider "What's the solution?"** → product reveal | "That's why we built [logo]" (logo is a live shader through a mask) → polaroid board of brand artefacts with pins, clips, tape and Caveat captions | Polaroid board; straightens on hover |
| 6 | **Contrast lines** | Two lines at 30% ink ("Not as…"), then the full-colour line with a highlighter | Faded negatives |
| 7 | **Divider "About"** → philosophy | Mascot story → a live font-editor input with one word in it (focus shows a floating type toolbar) → 3 short lines | Interactive type toy |
| 8 | **Work carousel** | 1036×742 full slides of client hero shots, right arrow, drag | Ease `(.76,0,.24,1)` slide |
| 9 | **Service grid** | 5×2 grid of 76px glossy 3D icons + labels; last cell "See all Projects" (folder) links out | Icon library as a menu |
| 10 | **Decision nudge** | 4 lines; the last word ringed by a hand-drawn green ellipse over a highlighter | Ring draws itself |
| 11 | **Divider "Pricing"** → pricing | One line explaining plans → panel with a live liquid gradient → tab pills → plan card (rows, toggle, checks) + tilting price card + 2 pills; retainer plan below (stepper, chips, lime card) | Tilting gradient price cards |
| 12 | **Reassurance** | 3 lines leading into proof ("Still in doubt?") | — |
| 13 | **Testimonial fan** | Fanned deck of founder video portraits, round sticker, arrows + drag hint, video dialog | Fan deal |
| 14 | **Divider "Who are we"** → founders + team | Sentence with inline founder avatars (hover notes) → 3 lines → team marquee of tall photo cards | Avatars in a sentence; 50s marquee |
| 15 | **Divider "Final note"** → sign-off | Letter close with a ring + highlights, emoji image inline, dotted pause lines ". .", "You just need [brand]" highlighted, two signatures, two pills | Scanned signatures |
| 16 | **Scene footer** | The sheet's last 300–440px is a 3D illustration (grass hill) faded in from the sheet colour, inside the sheet's rounded bottom | Sheet ends in a world |
| 17 | **Footer** | Small link row + copyright outside the sheet | — |

Other studio pages: **Projects** (tab pills → stacked 1100px shot frames, autoplay videos, CTA, scroll-to-top
pill); **Playground** (icon-rail sidebar + infinite pannable dot-grid canvas of tilted glass tiles that pop in);
**Pricing** (the pricing module alone); **Contact** (full-viewport scene + glass intake wizard, 8 steps, progress
bar, review step).

Phone: keep hero, frame, pricing, testimonials, final note and footer; drop most story blocks; insert Phudu
uppercase section titles ("PRICING", "TESTIMONIAL"); everything centred and full-width.

## B. Client mode: section patterns that recur

Pick per brand. Sources in brackets; full anatomy in `sites/`.

1. **Hero over a world**: full-bleed painted sky / grass / flowers (Cluely, Anything, Max), headline on the
   sky (serif or sans), product window or prompt box anchored below; sometimes the product is cut off by the fold.
2. **Hero over a soft gradient image** with a rounded bottom (radius 80) tucked under a transparent header,
   centred 2-line headline (one accent phrase), lead, 2 buttons, frosted trust pill row (rating stars, user
   count, compliance badge) + a gradient success pill, then a row of product cards and a big prompt/search bar
   (tl;dv).
3. **Hero with an object metaphor**: an ID badge on a lanyard that swings, scrambles its text every ~5s
   (Terac); a pipe/funnel through which grey placeholder cards become filled cards (Apptics); glossy 3D tiles
   floating around a central icon.
4. **Logo marquee**: monochrome/tinted logos, 30s linear, edge fades (white gradient divs or mask).
5. **Split feature**: fixed 340–384px text column (H2 with accent phrase, 2 paragraphs, button) + a pastel
   gradient tray (radius 48–60) holding a product screenshot with floating UI fragments and a cursor.
6. **Centred feature + full-width tray**: headline, centred paragraphs, CTA, then a wide tray with a product
   composition (integration tiles around a glass record card; rows fading at the sides).
7. **Bento of product cards**: 2–3 columns of white cards, each "title + one line + a small live UI" (checkout,
   chart, cart), on a light grey canvas (Apptics, Cluely); or one saturated colour card among white ones (Cluely's
   blue card).
8. **Scattered glass prompt cards** on a lavender cloud background, sized by depth, each with a caps role chip
   (tl;dv).
9. **Badge tiles** (security/compliance): 144px rounded squares with line illustrations and caps labels.
10. **Stats band**: a single-hue gradient panel with 3–4 big numbers + up/down arrows (Apptics).
11. **Testimonials**: one big centred quote with logo + avatar (tl;dv), or a 3-card row with one tinted card
    (Apptics), or a founders' letter on stacked paper with a signature (Terac), or video cards.
12. **Video/award block**: framed video thumbnail (8px white border) + laurel award lockup.
13. **Pricing**: tab pills, plan cards with a highlighted plan glowing from behind (kree8 retainer glow, Article
    Hero purple cards).
14. **FAQ**: native `<details>` items inside a pale ring, chevrons rotating 200ms.
15. **CTA panel**: gradient panel (`linear-gradient(75deg,#F1E7FF,#F0FAFD)`) or a white card straddling the boundary
    between white and a dark footer (tl;dv), or a full-width scene with an input ("Build literally Anything").
16. **Footer**: dark navy with a soft glow, big wordmark (sometimes a giant clipped wordmark filled with the hero
    art: Anything), link columns, award badges, small "made in" line.

## C. Section rhythm rules
- Never two identical layouts in a row: alternate split / centred / full-bleed / grid.
- Each section has exactly one "hero object" (a frame, a board, a card fan, a tray) and quiet type around it.
- Studio mode stays inside one sheet; client mode lets trays and panels breathe on white with 80–96px gaps.
