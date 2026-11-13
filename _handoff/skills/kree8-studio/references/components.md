# Components

Studio-mode components are implemented in `assets/kree8.css` (class in brackets). Values below are what was measured;
the CSS reproduces them. Client-site components follow; each site file in `sites/` has the full list.

## Studio mode

### Sidebar nav item (`.k8-navi`)
54px tall, `padding 16px 20px`, radius 50, 1px transparent border, 16px/500 `#456176`, icon 20px + label gap 6px, a
22px arrow at the right on the active item. Inactive hover: `opacity .7` (200ms). **Active**: `#F0F2F5`, border
`rgba(255,255,255,.4)`, pill shadow + `inset 0 7px 32px #fff`, weight 600. Disabled: opacity .7, `cursor-not-allowed`,
"Coming soon" chip (25px tall, radius 8, `#D5DBE073`, 12px/500).
Sidebar groups: logo row (120×40 wordmark + 42px kebab button) → etched hairline → nav → "START PROJECT" label
(14px/700 uppercase `#304F68`@40%) with two text links (glossy rocket icon "Start Project", telegram "Send a
Message") → bottom: "WORKED WITH **130+ BRANDS**" + a wrap of client wordmarks (each `p-2`, siblings dim on hover).

### Pill button (`.k8-pill`, `.dark`, `.raised`)
White, radius 50, `padding 15px 20px` (also `py-4 px-5.75`, `py-3.25 px-3.5`), 1px `rgba(255,255,255,.4)` border,
16px/500 `#304F67`, 6px gap to a 25px glossy icon nudged down 1px, pill shadow, 1px gradient hairline
(`::before`). Hover `opacity .7`; active `scale(.95)`. Dark: `#304F67` fill, white text, telegram icon. Pairs: white
"Start Project" + dark "Send a Message", each 190–201px wide, gap 10px; full width stacked on phone.

### Round button (`.k8-round`)
44px circle (40 on phone), 1px white border, `linear-gradient(135deg,#fff,#F0F2F5)`, shadow
`2px 4px 7px rgba(48,79,103,.1), inset 0 1px 2px #fff`, lucide arrow 22px `#304F67`. Hover: navy fill, white
glyph, `translateY(-2px)` (180ms); active `scale(.95)`. Glass variant on media: 40px `bg-black/20` disc with a white
arrow. Big play disc on video: 105px, `bg-black/7`, `backdrop-blur 10px`.

### Tabs (`.k8-tab`)
Row of pills, `padding 16px 22px`, 57px tall; selected = raised grey pill with shadow + inner glow; others
transparent; 200ms. Project pages use the same with white/70 active.

### Chips (`.k8-chip`, `.k8-chip.line`)
Service chips: white, 28px, `px 11px`, 14px/20px, shadow `0 1.67px 4.18px rgba(181,186,203,.21), 0 17.57px
10.88px rgba(181,187,203,.06), inset 0 7px 32px #fff`. Line chip ("15–20 Days"): 1px `#E8E8E8`, radius 9,
`padding 5px 9px 4px 6px`, 16px clock icon + 12px `#456176`.

### Toggle (`.k8-toggle`)
32×18 track `#D6DCE1` (on: green), 24px white knob overhanging the track (`-top 3px`) with a 5-layer lavender
shadow; 200ms.

### Stepper (`.k8-stepper`)
82×31 green `#68C810` capsule, radius 10, padding 2; two 27px `#F0F2F5` buttons (radius 8, 1px white/40 border,
15px minus/plus icons, `active:scale-95`); centre number Phudu 20px/700 white tabular.

### Add-on row (`.k8-row`)
`#F0F0F0D1`, radius 18, `padding 13px` (or `12px 16px 12px 12px` when it holds a toggle), label 16px/500 ink,
value Phudu 18px/800 `#6E8495` ("+$800/PAGE"). Optional overlapping 20px tech-logo stack (each next one
`translateX(-10px)`, z-index descending).

### Check list (`.k8-check`)
22px check icon `#6E8495` + 16px/500 ink, rows `gap 16px`.

### Highlighter (`.k8-hl`)
kree8 uses an SVG of a ragged brush stroke (fill `#71FF19`, fill-opacity .27, 258×35 viewBox) placed absolutely
behind the words (`h 42px`, `opacity .9`, slightly offset left/top). The CSS class approximates it with a skewed
gradient; for fidelity draw your own ragged path SVG and use it as the background.

### Hand-drawn ring (`.k8-ring`)
SVG `viewBox 0 0 121 66`, one open cubic path that overshoots its start (a loose ellipse drawn in one stroke),
`stroke #6FCB00`, width 3, round caps, `pathLength=1`. Positioned `-top-3 -left-2/-4` around the word, slightly
larger than it. Draws in once (see motion.md). Usually combined with a highlighter.

### Inline icon tiles in sentences (`.k8-inline-icon`, `.boxed`)
31px app icons sit on the text baseline (`align-middle`); hover lifts `-6px` and rotates `-8.8deg` (200ms). The
"boxed" version has a white rounded-md frame and the pill shadow. Also: an inline hand-lettered word image ("A
Sketch") at text height, and the 96px Lottie app-icon tile inside the H1 (`translate-y-3 -translate-x-3`).

### Letter tiles (`.k8-tiles`)
36px squares (24 on small screens), radius 12, white @70%, 0.66px gradient hairline, small 4-layer shadow,
`rotate(var(--r))` random per letter; hover lift + rotate 8.8deg. 18px/500 `#14334D`, −3% tracking.

### Etched divider (`.k8-divider`)
Three grooves (each = `#D6DCE1` line over a white/50 line): left short (20px, flex-1 ≥xl, `mr 10px`), centre
660px containing the 14px uppercase `#A0AFBB` label then a groove, right flex-1. 70px margin below.

### Media frame (`.k8-frame`)
860px, 8px white border, radius 40.15, `#FAFAFA` inside, ledge shadow; media radius 32 aspect 841/441; control bar
under the media inside the same frame (`p 9px`): round play (78px wide pill), "Mute" pill, and right "Full Screen"
pill (167px), icons via Lottie. Used for the showreel and every animation-video project.

### Shot frame (`.k8-shot`)
Project galleries: 1100px wide, `#EFEFEF`, radius 29, sheet shadow, one full-bleed image or autoplay video.

### Polaroid (`.k8-polaroid`)
White, radius 11, `p-1`/`p-2`/`p-2.5` with no bottom padding, `shadow 0 3px 4px rgba(0,0,0,.25)`, rotated −8.7° to
+3°, inner image counter-rotated slightly (e.g. card −2.09°, image +2.09°) so the photo reads straight while the paper
is skewed; caption 32px row Caveat 17px/700. Props: push-pins (red/green 3D), paper-clips, washi tape strip, a
"half-pin"; arranged on a 7×6 CSS grid with spans so cards overlap. Hover → straighten (`origin top-left`, 200ms).

### Price card (`.k8-price` + `[data-k8-tilt]`)
390×237, radius 20, `padding 16px 20px`, column `justify-between`: ghost brand word (Phudu 30px/800 at 15–25%
alpha) top; bottom: mono uppercase label (15px/700, 0.2em) + Phudu 40px price. Background: 123° two-stop gradient +
a subtle tiled texture (`background-blend-mode: overlay`) + a large line-art mascot at bottom-right; shadow
`inset 0 1px 1px rgba(255,255,255,.43), 0 77px 27px rgba(181,186,203,.31)` (a long floor shadow). Spring tilt and
glare follow the pointer.

### Pricing card shell
`max-w 860`, radius 26, `bg white/70`, pill shadow, 2-column grid (`pl 22px pr 14px`), left = name + chip + rows +
checks, right = price card + 2 pills. Second plan below a hairline (`px-10`).

### Testimonial fan (`.k8-fan`)
See motion.md for the deal maths. Card: width `clamp(184px,31cqw,310px)`, height ×1.12, radius 25 (21 phone),
2px `#F7F8F9` border, `bg #D6DCE1` while loading, photo cover, shade `linear-gradient(transparent 56%, rgba(25,58,84,.73))`,
label 13px white name + 9px role at white 88%, 35px glass play disc (`white/10`, 1px white/44, `blur(6px)`).
Sticker: 88px circle, `linear-gradient(135deg,#fff,#F0F2F5)`, rotate 11°, logo 32px + 10px/600 uppercase two-line
text, pinned at the active card's top-right. Controls: two round buttons + "↔ Drag to explore" 11px `#6E8495`.
Video opens in a `<dialog>`: `#EFEFEF`, 1px white, radius 28, backdrop `rgba(48,79,103,.6)` + blur 10.

### Team card (`.k8-person`)
290×385, radius 26, big lavender shadow, photo covers with `scale(1.05)`; hover `scale(1)` + `blur(1px)`; name 20px
and role 14px@70% centred at the top in white (or `#14334D` on light photos). In a 50s marquee.

### Avatar mentions
42px circle, 3px white ring, `shadow 0 10px 13px rgba(0,0,0,.11)`, inline in a sentence; hover scales the photo 110%
and pops a note above in Nanum Brush Script + tiny social icons.

### Signature block
Two scanned signatures (≈143×73, one rotated 10°), name 16px ink, role 14px `#A0AFBB`, centred columns, `gap 32px`.

### Font-editor input ("Versatility")
660×55 input with only a bottom border `#D6DCE1` and rounded bottom corners (10px), a white outer-glow shadow stack,
and a 5% opaque grid-paper texture (`background-size 27.5px`) masked `linear-gradient(to top, black, transparent)`.
On focus a toolbar floats above (radius 18.9, 0.55px white border, padding 6.3px): "Inter • Regular" picker
(14px/520 `#666`), a `#EDEDED` 38px size select (radius 12.6), separators `1px × 26px rgba(0,0,0,.08)`, three 38px
icon buttons (radius 12), and a segmented control (`#EDEDED`, radius 12, inset shadow) with a sliding 30px white
thumb (radius 9, layered soft shadow). Slides in from `translateY(calc(-100% - 24px))`, 320ms `cubic-bezier(.22,1,.36,1)`.

### Glass intake (contact) (`.k8-intake-shell`, `.k8-intake`, `.k8-progress`, `.k8-choice`, `.k8-field`)
Two-layer glass card (outer white/20 radius 40 padding 10, inner white/83 blur 20 radius 32 padding 34/38) with a
blue-tinted shadow; 58px mascot tile; highlighted kicker; Phudu 38px/800 uppercase title (2 lines, 1.16); 16px helper
`#737373`; 56px navy "Start ↵" pill; striped blue progress bar with 19px chevron buttons each side (opacity .16 →
.7 hover); choices `white/50` radius 13 → `#D9E8F2` selected with a 20px navy radio; text fields radius 16, 1.5px
`rgba(63,112,151,.17)` border, 17px padding, focus ring `0 0 0 3px rgba(48,79,103,.1)`.

### Footer (`.k8-foot`)
Outside the sheet: 14px links `#457176` (current page underlined) left, `#6E8495` copyright right, `pt 40px`.
Projects pages add a centred Phudu "LET'S CREATE SOMETHING / BIG TOGETHER :)" (24px/38px/800) + the two pills above it,
and a floating "↑ Scroll to Top" white pill fixed bottom-right.

## Client mode (cross-site patterns)
- **Primary button**: solid brand colour, 48px tall, radius 16 (tl;dv) or full pill (Apptics, Terac), 600 weight
  15–18px, soft ink-tinted shadow; hover opacity .9 / deeper shade, 150ms.
- **Secondary**: white with 1px light border (`#EBEBEB`) or a 3px soft border (`#E3E2ED`) for a cushioned look.
- **Frosted pills** for trust rows: `white/40–70`, 1px white/60, `backdrop-blur 8–12px`, `padding 8px 16px`.
- **Caps role chips**: 11px/600 uppercase, tracking 0.2em, white on a pastel fill, radius 9.
- **Integration/app tiles**: 72px white rounded-2xl tiles, white/60 border, `0 4px 16px rgba(ink,.1)`.
- **Glass prompt cards**: `linear-gradient(white/95, white/60)`, 1px white/90, `backdrop-blur 40px`, radius 18,
  `0 15px 45px rgba(47,35,146,.18)`.
- **Badge tiles**: 144px squares radius 32, white→white/40 gradient, line illustrations.
- **Accordions**: items radius 16 on `#FAFAFF` with 1px `#EDECF4`, the whole group inside a 3px pale ring radius 32.
- **Avatars**: 4–7px white ring + shadow.
- **Header**: transparent over the hero → solid white (or shrinks into a floating pill: Terac) after scroll.
- **Glossy 3D icon tiles** next to coloured words in headlines (Apptics: the icon sits inline before "Subscribers").
- **ID-badge / lanyard card** (Terac) with mono serials, barcodes and binder clips as recurring props.
