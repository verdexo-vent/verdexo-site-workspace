# Verdexo v9: "Follow one enquiry" — plan and workflow

Status: plan only, nothing built. For the executing model (Opus). Read this file and `verdexo-v6-content.md` (the design-free content deck) before writing code. Build in a new folder, `verdexo-fresh/v9/`. Leave every earlier version untouched.

## 1. Every criticism so far, turned into a rule

| What the user said | Rule for v9 |
|---|---|
| v8: "too bulky, cards everywhere" | **At most one container per section.** Lists are plain rows. No grid of boxes anywhere on the page |
| v8: "no unique concepts" | The whole page is **one idea** (section 3), and every section is a step of it |
| v8: "no flow, no unraveling, very linear" | Things **cross section boundaries**. One thread runs the full page. The hero object comes apart as you scroll and its pieces become the sections |
| v8: "very flat, not 3D popping" | Real depth: objects tilted in 3D space, layered tinted shadows, glossy raised buttons, light that follows the pointer |
| v8: "depressing", "generic colour scheme even in dark mode" | **Light and luminous.** No dark theme |
| v8 and v7: left/right hero | **Centred hero, always.** Headline, text and buttons centred, the hero object centred underneath. kree8 never splits the hero |
| v7: "eerily static, no will to scroll, no images, no avatars" | Motion that responds to scroll and pointer in every section. Real reels, dashboards and faces throughout |
| v6: "so much pizzazz, lots of scrolling" | **No pinned scenes** and nothing that blocks scrolling. Effects play while the page moves normally |
| v6: "rough around the edges" | The polish pass in section 9 is required before anything is shown |
| "Every attempt carries the old ones forward" | A new palette, new fonts, new components and new layouts (section 4). The banned list in section 10 names what may not come back |
| "Would Stripe or Vercel have this?", "is it something kree8 would make?" | Restraint in copy and structure; kree8-level art direction in the objects |
| Always | High converting, easy for anyone to use, fast, and never AI slop |

## 2. What kree8's client sites actually do (from the measured notes)

Source: `~/.claude/skills/kree8-studio/references/` (Apptics, Cluely, tl;dv dissections and `motion.md`).

1. **The hero is centred**, and directly under the buttons sits **one art-directed object**.
2. **The hero object flows into the next section.** On Apptics a stream drops from under the buttons, through an icon, widens into a funnel and lands on the next panel. On Cluely the product window rises out of the hero and glows with a blurred copy of itself.
3. **Each section has exactly one object, and no two sections share a layout.** Split, centred, full-width tray, list: they alternate.
4. **Depth is built, not drawn:** a thick white border on media, a solid "ledge" under it, three or four soft shadow layers tinted by the ink colour, glows that bleed past panel edges, pieces tilted about 9 degrees.
5. **Lists have no boxes.** Both FAQs are plain rows with a hairline.
6. **Motion is small and physical:** hero items rise 20px in 0.4s with 0.1s steps; things fade up with a slight blur as they enter; hover lifts 6px and rotates a few degrees; cards tilt toward the pointer with a spring; nothing hijacks scrolling.
7. **The page ends in a colour world:** the final call to action and the footer share one saturated field with one big object.

## 3. The idea: follow one enquiry

Verdexo's own line is "everything between the ad and the booking". v9 shows exactly that. **One enquiry travels down the page, from the ad to the booking, and the page unravels around it.**

- **The thread.** A soft glowing line starts under the hero buttons and runs the whole page. It draws itself as you scroll, with a small bright dot (the customer) at its tip. It passes through each section's object and ends inside the form at the bottom. On phones it is a straight line down the left edge.
- **The stack.** Under the hero buttons floats a 3D stack of four real layers, seen at an angle like sheets of glass: the **ad** (a real dashboard), the **reel** (a real video), the **website** (the real landing page) and the **reply** (the real overnight log lines from the content deck, as plain type). This is "everything between the ad and the booking" as one object.
- **The unravelling.** As the visitor scrolls, the stack comes apart. Each layer drifts out, turns to face the reader and becomes the main object of its own section, with the thread passing through it. Nothing is pinned: the layers move with the normal scroll.
- **The stations.** Each section is one step of the journey, with a small step label on the thread:
  1. They see your ad → Google & Meta ads
  2. They watch → Reels & video
  3. They land → Websites
  4. They message at 9:42 pm → AI receptionist
  5. Proof that it works → Results
  6. How we set it up → Process and the two ways to work
  7. Who answers → The founders
  8. Booked → the form, where the thread ends

## 4. Look and feel (all new)

### Colour: "pearl and violet"
| Token | Value | Use |
|---|---|---|
| `--pearl` | `#F6F5FB` | Page background (a cool pearl, not white, not cream) |
| `--paper` | `#FFFFFF` | Raised surfaces: media borders, the form, buttons |
| `--ink` | `#17123A` | Headings (deep indigo, never black) |
| `--text` | `#4A4668` | Body text (a tint of the ink; 8.4:1 on pearl) |
| `--quiet` | `#625E80` | Notes and captions (5.6:1 on pearl) |
| `--violet` | `#5B3DF5` | The one accent: buttons, the thread, the accent phrase in headings |
| `--violet-deep` | `#4326D9` | Button bottom edge, hover, text links (7:1 on pearl) |
| `--lilac` | `#E9E5FF` | Trays and soft fills |
| `--peach` | `#FFD9C7` | Only inside background glows, mixed with violet. Never a fill or text |
| `--line` | `rgba(23, 18, 58, .10)` | Hairlines |

- Violet is already Verdexo's: the live landing page uses it. It has not been used in v1 to v8.
- Background glows are large, soft and single-purpose: one violet-to-peach glow behind the hero stack, one behind the final form. No gradient text. No purple-to-blue gradients.
- Shadows are tinted indigo: `rgba(23, 18, 58, …)`, never black or grey.

### Type (Fontshare, free)
- Headings: **Cabinet Grotesk**, weight 800 for H1, 700 for H2. Tracking -0.035em.
- Body and UI: **General Sans**, weights 400, 500, 600.
- H1 `clamp(40px, 5.2vw, 72px)`, line-height 1.02. H2 `clamp(30px, 3.4vw, 48px)`. H3 22px. Lead 19 to 21px. Body 17.5px, line-height 1.6. Nothing under 14.5px.
- One accent phrase per heading in `--violet`. Sentence case. No uppercase labels.

### Depth recipes
- **Pane** (any real media): 8px white border, radius 26 (inner 18), a solid ledge `0 10px 0 rgba(23,18,58,.06)`, then `0 2px 4px rgba(23,18,58,.08), 0 24px 40px -12px rgba(23,18,58,.22), 0 60px 80px -40px rgba(91,61,245,.25)`. A soft highlight (`radial-gradient` at the pointer, white 18%) slides across it on hover.
- **Primary button:** violet, radius 16, 56px tall, white 17px weight 600. Top light `inset 0 1px 0 rgba(255,255,255,.35)`, bottom edge `0 4px 0 var(--violet-deep)`, soft glow `0 14px 28px -10px rgba(91,61,245,.6)`. Hover: rises 2px. Press: drops 4px onto its edge, like a real key.
- **Secondary button:** white, same shape, edge `0 4px 0 rgba(23,18,58,.10)`, hairline border.
- **Tray:** a section-wide rounded field (radius 48, phones 28) in `--lilac` with a 1px white inner edge. Used three times at most on the page.
- **Tilt:** objects rest at up to 9 degrees and straighten when hovered or when they reach the middle of the screen.

### Motion (nothing pins, nothing hijacks scroll)
| Move | Where | Spec |
|---|---|---|
| Hero rise | Load | Each hero item rises 20px with a 6px blur clearing, 0.5s, 0.08s apart. The stack settles from 60px lower and 8 degrees more tilt over 1.2s |
| Float | Hero stack, idle | Each layer drifts 6 to 14px on its own 7 to 10s loop |
| Pointer light and lean | Hero stack, panes | The stack leans up to 6 degrees toward the pointer on a spring (stiffness 150, damping 20); the highlight follows |
| Unravel | Hero to first sections | Scroll-linked: over the first 700px of scroll the layers separate (their gaps grow, tilt eases) and the hero copy fades slightly. The page keeps scrolling normally |
| Settle | Each station's pane | Scroll-linked: the pane enters tilted (rotateX 18, rotateY ±10, scale .94) and is flat and full-size when its centre reaches the middle of the screen |
| Thread | Whole page | An SVG path whose drawn length follows scroll; the dot rides its tip; each station label lights up as the dot passes |
| Entrance | Text blocks | Fade up 24px with a 6px blur clearing, 0.6s, once |
| Hover | Buttons, links, rows, panes | 150 to 250ms; panes lift 6px; arrows nudge 4px |
| Count | Result figures | Count up once when first seen, 1.1s |

Everything is `transform`, `opacity` or `filter`. Scroll effects use one small helper that writes a 0 to 1 progress value to a CSS variable inside `requestAnimationFrame`, only for elements near the screen. With `prefers-reduced-motion`: the stack is shown already unravelled, the thread is fully drawn, nothing moves.

## 5. The page, section by section

Centred hero; after that, layouts alternate so no two neighbours match. Target length: under 9,000px at 1440 wide.

### 5.0 Header
A floating bar, centred, 64px tall, radius 20, white at 80% with blur, 12px from the top, max 1120px wide. Logo left, five links centre, phone number and a small primary button right. It shrinks slightly once the page scrolls. Under 900px: logo, a call button and "Menu", which opens a full-width sheet.

### 5.1 Hero (centred)
- A small centred proof line as a text link: Meta mark, "628 WhatsApp chats in 30 days for one client", arrow down. Links to Results.
- H1, centred, max 14 words wide: "Turn your marketing into **calls and bookings.**"
- Lead, centred, max 34em.
- Two buttons, centred: "Get my free growth plan" and "Chat on WhatsApp".
- A centred line with the three founders' faces: "Free, no obligation. You talk to the founders."
- The **thread** begins at the bottom centre of the buttons.
- The **stack**, centred below, about 560px tall, overlapping the bottom of the first screen so the visitor sees there is more. Order from back to front: ad dashboard, landing page, reply log, reel (playing, muted). A violet-and-peach glow sits behind it.
- A slow row of platform names under the stack ("We run campaigns and automations on…"), fading at the edges.

### 5.2 Station 1: They see your ad (Google & Meta ads)
- Layout: the ad pane on the left, large; copy on the right.
- The pane is the real Meta dashboard (628 chats), arriving from the hero stack and settling flat.
- Copy: step label, H2, two lines, three points as plain ticked lines, a text link "Explore ads".
- A small real figure floats at the pane's corner: "₹86.74 per chat".

### 5.3 Station 2: They watch (Reels & video)
- Layout: centred heading, then a **film strip** across the full width.
- The strip holds all six reels as panes, each tilted a few degrees in alternating directions. It slides sideways as the page scrolls (scroll-linked, about 200px of travel). The one nearest the centre straightens and plays muted. Dragging or swiping also moves it.
- Clicking a reel opens it large with sound and native controls.
- Under it, centred: one line and a text link "Explore reels".

### 5.4 Station 3: They land (Websites)
- Layout: copy on the left, pane on the right (mirror of station 1), on the first **tray**.
- The pane is the real landing page screenshot, **rising out of the tray's bottom edge** and cropped by it.
- Copy: step label, H2, two lines, three points, text link.

### 5.5 Station 4: They message at 9:42 pm (AI receptionist)
- Layout: centred. The story from the content deck (C4) as large centred lines that light up one by one as they cross the middle of the screen.
- Under it, the **reply pane**: a narrow pane of plain type with the three real overnight log lines (11:47 PM, 12:05 AM, 2:13 AM) and "0 missed calls". Plain text rows, no chat bubbles, no phone frame.
- A text link "Explore the AI receptionist" and a primary button "Set this up for my business".

### 5.6 Station 5: Proof (Results), `#results`
- Layout: a centred heading, then **one** big pane with a plain list beside it.
- Left: nine results as plain text rows (figure in Cabinet Grotesk, one line of description, platform mark). No boxes. The active row has a violet marker on the thread side.
- Right: one large pane showing the active row's real dashboard. Changing row flips the pane in 3D (rotateY, 0.5s) to the new screenshot. Rows change on hover, focus or tap; the first is active on load.
- Under 900px: the pane sits on top and the rows scroll sideways under it as a snap row of figures.
- Footnote and a primary button "Get a plan like this".

### 5.7 Station 6: How we set it up (Process and ways to work), `#process`
- The four steps sit **on the thread itself** as four nodes, alternating left and right of it, each a number, a title and two lines. No boxes.
- Then the two ways to work side by side as plain columns divided by the thread; "Ongoing" sits on the second **tray**. The three notes follow as one plain line each.

### 5.8 Station 7: Who answers (Founders)
- Layout: a centred heading, then the founders' note as a **letter**: one white pane, tilted 2 degrees, in body type with the three names signed below.
- The three portraits overlap the letter's top edge as large circles (120px) with thick white rings, each tilted a little; they straighten and lift on hover. Names and roles under the letter.

### 5.9 FAQ, `#faq`
Centred heading, then a single 720px-wide column of plain rows with hairlines and a plus that turns. No boxes.

### 5.10 Station 8: Booked (final section and form), `#contact`
- A full-width violet field (the third and last coloured area) that the page **ends in**, with a soft peach glow.
- The thread arrives from above, and its dot settles on the form's top edge.
- Centred heading in white: "Let's get you more **calls and bookings.**" Lead and the three "what happens next" steps as one centred row.
- The form on a white pane, centred, 520px wide, slightly lifted. Two steps, as in the content deck. Every "growth plan" button elsewhere opens this same form in a centred dialog.
- The footer continues inside the same violet field: logo, three link columns, the base line.

### 5.11 Phones
- Centred hero stays centred. The stack is smaller (about 380px tall) with three layers.
- The thread is a straight line down the left edge, 20px in, with the dot and step labels.
- Split sections stack: object first, then copy.
- A floating bar at the bottom: Call, WhatsApp, Free growth plan.

## 6. UX and conversion rules
- One primary action everywhere: the free growth plan. WhatsApp and call always beside it. The phone number is always one tap away.
- Proof appears three times before the form: the hero proof line, the figure on station 1, and the Results station.
- Body text 17.5px, contrast at least 4.5:1 for all text, tap targets at least 48px, labels always visible, plain words on buttons.
- Nothing essential depends on hover or on JavaScript. With JavaScript off, every section is readable and the stack is shown unravelled.
- Full keyboard use, visible focus, focus kept inside dialogs and returned after.

## 7. Speed
- No libraries. CSS 3D only: no WebGL, no three.js.
- Fonts: two Fontshare families, four weights in total, `display=swap`, preconnect.
- The hero stack uses WebP images at display size; the one reel preview (about 170 KB) starts after the page has loaded. No other video loads before a click or before its pane is on screen.
- Budgets: CSS under 45 KB, JavaScript under 20 KB. Largest paint is the H1. Layout shift under 0.02.
- The thread and scroll effects must hold 60 frames a second on a mid-range phone; if a device is slow (`navigator.hardwareConcurrency <= 4` or reduced motion), show the static version.

## 8. Workflow for Opus (in this order, with a stop)

1. **Branch** `feat/v9`, folder `verdexo-fresh/v9/`. Start from empty files. Do not open v1 to v8 files except to copy the lead-sending function and the `<head>` metadata (function, not design).
2. **Tokens and base:** colours, fonts, buttons, pane, tray. Build a tiny private test page to check the button, pane and tray look right in 3D before using them.
3. **Hero only:** header, centred hero, the stack, the glow, the start of the thread, load motion, pointer lean.
4. **Stations 1 and 2 only,** with the unravel and settle effects and the thread running through them.
5. **STOP and show the user.** Capture the hero and stations 1 and 2 at 1440 and 390 wide, plus a short description of how it moves. Do not build the rest until the user says the direction is right. Eight full builds have missed; this checkpoint costs little.
6. On approval: stations 3 to 8, FAQ, footer, the form and dialog, phone bar, contact page.
7. **Polish pass** (section 9), then **checks** (section 11), then show the user.

## 9. Polish pass (required)
Capture every section at 1440, 1024, 768 and 390 wide. Fix and recapture until all of these hold:
- Spacing uses one 8px scale; section gaps are equal; left and centre lines hold down the page.
- No heading leaves one word alone on a line. Paragraphs are 45 to 75 characters wide.
- Every pane has the same border, radius, ledge and shadow. Images are sharp at 2×.
- 3D pieces never clip, flicker or overlap text at any width. Nothing causes sideways scroll.
- Every control has hover, focus and pressed states that match.
- Opening a dialog does not shift the page.
- The thread meets each object cleanly and ends exactly on the form.
- Side-by-side check: put each capture next to the Apptics and Cluely captures in `~/.claude/skills/kree8-studio/tools/out/` (or fresh ones) and ask honestly whether it would sit in the same portfolio. If not, fix that section before moving on.

## 10. Banned list
- **From earlier versions:** sky-blue and white with glossy icon tiles (v1 to v5); yellow and black (v6); monochrome with blue links and hairline frames (v7); dark with green (v8); Inter, Archivo, Geist, Satoshi; the 3D logo loop; the spinning reel wall; the fanned card stack; floating stat chips; the 3×3 number grid; the cursor-following preview; tabbed dashboard viewer; ledger table; pinned scroll scenes; handwritten notes and drawn rings; the left/right hero.
- **Slop:** grids of identical boxes; three icon cards in a row; bento grids; decorative icons, emoji, blobs, stock or AI images (including `about-studio.jpg`); gradient text; purple-to-blue gradients; glass panels as decoration; uppercase tracked labels; marquees of logos Verdexo does not have; invented proof; coded phone or chat mock-ups; em-dashes and filler in copy.
- **Behaviour:** scroll hijacking, smooth-scroll libraries, custom cursors, autoplaying sound, anything that blocks reading.

## 11. Checks before the final hand-over
Use `_qa/` (`drive.mjs`, `audit.js`, `contrast.js`, a form test like `form-test-v8.js`):
- Contrast: nothing under 4.5:1 on either page, desktop and phone.
- Widths 320, 390, 768, 1024, 1180, 1440, 1920 and 844×390: no sideways scroll, nothing clipped, tap targets 48px.
- No console errors. The form opens from every primary button, validates, succeeds, returns to its place, and sends nothing on localhost.
- JavaScript off and reduced motion: every section readable, nothing hidden.
- No video request before a click, except the one hero preview after load.
- The banned list.

## 12. Still open (not blocking)
- Git has no name or email on this laptop, so nothing can be committed.
- The founders' approval of the team note, and which public email to show.
