# Verdexo website v5: plan to fix the hero, the dim headings and the missing kree8 feel

Status: plan only. Nothing here has been built. It changes the v4 page in place (`verdexo-fresh/v4/`), after a backup.

## 1. What the user said about v4

1. The second line of most headings is too dim to read.
2. It looks good but the kree8 feel is missing. "I can't imagine this website showing up in their projects section."
3. The hero is not inviting. Nothing holds attention, so people scroll past or leave.
4. Some parts feel great, some feel flat. Keep what works.

What stays exactly as it is: the page order, all copy and facts, the 2-step form and its lead pipeline, tracking, the contact page, the results carousel, the reel wall mechanics and the How it works timeline.

## 2. Diagnosis: why v4 does not read as kree8

Checked against the kree8 skill's measured references (mainly Apptics, tl;dv and kree8.studio).

| kree8 trait | v4 today | Gap |
|---|---|---|
| One accent phrase per heading, in the brand colour | Second line in grey (`#8b94a5`, about 3:1 contrast) | Dim, and not how kree8 client sites do it. Apptics' FAQ heading is slate then blue |
| Ink is never black: slate or navy, with body text a muted tint of it | Near-black `#111827` with neutral grey body | Reads as generic SaaS |
| Soft tinted canvas with white cards and big pastel trays (radius 40 to 60) | Pure white page, cards barely lift | Nothing "pops" |
| Every key section has one art-directed object (Apptics: funnel, icon constellation, glass pocket, floating app-switcher tray) | Flat UI cards in most sections | The unslop pass removed these. This is the main reason it no longer looks like their work |
| Hand-made touches: handwriting notes with drawn arrows, highlighter, ring | One ring, two highlights | Too few to register |
| Hero is a stage: headline plus something alive directly under it (kree8.studio puts its showreel there) | Headline, buttons, a logo row | Nothing to look at or play with |
| Small physical motion on hover (icon hop, straighten, tilt) | Lift on cards only | Feels static |

The unslop rules that still apply: sensible type sizes, no fake product mock-ups in the hero, no invented proof, no looping decoration that means nothing, text contrast of at least 4.5:1.

## 3. The fix, in priority order

### 3.1 Headings (the dim second line)

- Remove the grey tone from every heading. All heading text is full-strength ink.
- Each heading gets one accent phrase in brand blue, chosen for meaning, not always the second line. Examples: "Everything between the ad and the **booking**", "Real dashboards, **real enquiries**", "Made to be watched, **built to be booked**", "From first call to **more enquiries**", "One job, or **the whole thing every month**", "A small team, **no hand-offs**", "Got questions? **Here are straight answers**".
- On dark sections the accent is light blue `#8fc8ff` on white text.
- Story section: the two "what usually happens" lines go from 32% to a readable muted colour (`#6b7487`), not near-invisible.
- Rule for the whole page: every piece of text meets 4.5:1 contrast. Verify with a script, not by eye.

### 3.2 Colour and surfaces

- Ink: `#1e2b45` (deep slate navy) for headings and strong text. Body: `#55637a`. Muted: `#6b7890`. All checked for contrast on both white and the canvas.
- Accent stays the logo blue. Accent text `#1769c4`; glossy buttons keep their gradient.
- Page canvas: `#f3f6fa` instead of white. Cards, pills and frames are white, so they lift off the page.
- Shadows tinted by the ink (blue-grey), never neutral black.
- Section trays: the services panel, the "also from the same team" grid and the hero stage become pastel sky trays with radius 48 and a 1px white inner edge.

### 3.3 Hero (the main problem)

Four hero attempts have been rejected: text left with a phone right, text over ad/chat/calendar mock-ups, giant type alone, and the current plain centred text. The lesson: the hero needs something real and alive, and it must not be a coded mock-up.

**Recommended: "the work is the hero".** Move the reel wall up into the hero.

- Layout: proof pill, headline (same size as now), intro, the two buttons, then the spinning reel wall directly below, inside a soft sky tray that runs to the bottom of the first screen.
- Why: it is real work, it moves, and it can be dragged, so there is something to do in the first five seconds. It is the part of the site the user called "perfectly amazing". An agency that sells reels should open with them. kree8.studio does the same thing with its showreel frame straight under its headline.
- It keeps the earlier rule that reels only appear in the reel wall: the wall moves, it is not duplicated.
- A handwritten note with a drawn arrow points at the wall: "drag to spin" (Caveat font, kree8's caption style).
- The platform logo row moves below the wall.
- The old "Our work" section becomes a slim band in the same place: heading, one line, and the "Let's plan your next reel" button, so the nav's "Work" link still lands somewhere sensible. Nav "Work" scrolls to the hero wall.
- Performance: videos still load only when a card nears the front and pause off screen. First paint must stay under about 1 second; posters are small JPEGs.
- Phone: wall height 340px, three cards visible, same drag.

**Alternative, built at the same time behind a switch (`/v4/?hero=loop`) so the user can compare live:** the glossy 3D Verdexo loop as an object metaphor.

- The existing 3D infinity logo (`hero3d.js`) sits centred under the buttons on the sky tray.
- Small glossy white platform tiles (Google, Meta, Instagram, YouTube) drift in along one side of the loop and glossy result tiles (call, WhatsApp chat, booking) leave the other side. It shows "ads in, enquiries out" without any fake screens. Tiles hop on hover. The loop tilts with the pointer.
- This is inspired by the idea of Apptics' funnel (an object that explains the product), not its layout or art.
- three.js loads only for this variant.

Whichever hero is not chosen is removed after the user picks.

### 3.4 Art-directed set pieces (one per key section)

1. **Services panel.** Restore the floating tab tray sitting on the panel's top edge, centred, with glossy icons (the original had this and it read as kree8). Panel radius 48, sky tray background. One example card per tab, slightly larger, no overlap.
2. **Results.** Keep. Add a handwritten note beside the ring: "straight from the dashboard", with an arrow.
3. **More services.** The "also from the same team" grid becomes a kree8-style icon library: larger glossy tiles (64px) with labels under them, and the hop on hover (`translateY(-6px) rotate(-8deg)`, 200ms).
4. **Plans.** Keep the tilt card. Add a handwritten note by the Project card: "most people start here".
5. **Final section.** If the reel-wall hero is chosen, the 3D loop moves here as the closing object on the blue sky panel, beside the form (lazy-loaded when the section is near). Handwritten note by the form: "it's free, and takes a minute" (the landing page already uses this line).
6. **Footer.** The blue sky continues into the footer as one world, as the original did, instead of switching to black.

Limit: at most four handwritten notes on the whole page, each pointing at something real.

### 3.5 Small physical motion

- Glossy tiles hop on hover (services grid, tab tray).
- Framed media (website shot, reels) lifts 4px on hover.
- Team photos: gentle zoom-out on hover, grid stays tidy and untilted.
- Nothing else loops. One fade per block on scroll, as now.

### 3.6 Chapter dividers

Between the big chapters (after Results, after Services, before Plans), replace the pill label with kree8's etched hairline and a centred label ("What we do", "Our work", "Working with us"). Pills stay only where they sit above a left-aligned heading.

## 4. Build steps for the executing model

1. Back up `verdexo-fresh/v4/` and `contact/` to the workspace root.
2. Tokens: update ink, body, muted, canvas and shadow tints in `v4.css`. Add the Caveat font (one weight) for notes.
3. Headings: replace every `.tone` span with an `.accent` phrase as listed in 3.1; delete the `.tone` rule; fix the story lines.
4. Hero A: move the reel wall markup and its `#reel-list` into the hero inside a `.stage` tray; turn the old Work section into the slim band; re-point nav "Work".
5. Hero B: add the loop variant behind `?hero=loop`, loading `hero3d.js` and three.js only then; add the drifting tiles.
6. Set pieces 1 to 6 from section 3.4, then the hover motion and the dividers.
7. Contact page: apply the same tokens and heading style.
8. Checks, all required before hand-over:
   - Contrast script over every text node: nothing under 4.5:1 (large headings 3:1 minimum).
   - Widths 320, 390, 768, 1024, 1180, 1440, 1920 and 844x390: no sideways scroll, nothing clipped, tap targets 44px.
   - No console errors; the form still opens from every button and still does not send on localhost.
   - First paint about 1 second or less with the reel wall in the hero; no layout shift; videos pause off screen.
   - Both hero variants captured side by side for the user.
9. Bump the cache versions, reload the preview, report.

## 5. Rules that stay in force

- Do not touch the live site, Hostinger or the main branches. Ask before any deployment.
- Never send test leads from previews.
- No invented results, reviews, client names, prices or statistics.
- Real ad screenshots only in Results. Reels only in the reel wall.
- No coded phone or card mock-ups in the hero. No oversized type.
- kree8 is inspiration only: no copied layouts, copy or art.
- No permanent deletion; keep backups.

## 6. Decision for the user

Which hero to build as the default: the reel wall hero (recommended), the 3D loop hero, or both behind a switch so they can be compared live (the plan's default).
