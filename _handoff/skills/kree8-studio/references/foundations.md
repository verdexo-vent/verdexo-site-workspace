# Foundations: colour, type, layout, depth

Measured 2026-10-28. "Studio" = kree8.studio itself. "Client" = sites kree8 designed (details in `sites/`).

## 1. Colour

### Studio mode (exact)
| Token | Hex | Role |
|---|---|---|
| app | `#E8E8E8` | Behind everything; sidebar fades into it (`linear-gradient(270deg, transparent, #E8E8E8 60%)`) |
| sheet | `#EFEFEF` | The single rounded content sheet |
| raise | `#F0F2F5` | Active nav pill, active tab, stepper buttons, round-button gradient end |
| row | `#F0F0F0` @ 82% | Rows inside cards |
| card | white @ 70% | Cards on the sheet |
| frame | `#FAFAFA` | Inside media frames |
| track | `#D6DCE1` | Hairlines, toggles off, dot grid |
| chip | `#D5DBE0` @ 45% | "Coming soon" chips |
| **ink** | **`#304F67`** | Headings, story, buttons. Used ~100× per page |
| ink-deep | `#14334D` | Letter tiles, names on light photos |
| nav | `#456176` | Sidebar items, emphasised figures in labels |
| **mute** | **`#A0AFBB`** | Second tone in headlines, divider labels (large text only: 2.3:1 on #EFEFEF) |
| mute-2 | `#6E8495` | Captions, add-on prices, copyright (3.4:1, use ≥14px) |
| label | `#304F68` @ 40% | Uppercase sidebar/eyebrow labels |
| link | `#457176` | Footer links |
| lime | `#71FF19` @ 27% | Highlighter brush |
| ring | `#6FCB00` | Hand-drawn ring stroke |
| green | `#68C810` | Stepper body |
| blue | `#007BE5` | Blue price card text (`#007BE540` ghost word) |
| blue card | `linear-gradient(123deg,#BBE0FA,#82CCFF)` | Price card |
| lime card | `linear-gradient(123deg,#9DF71F,#89E00F)`, text `#237F00`, ghost `#237F0026` | Price card |
| dark pill | `#304F67` | "Send a Message", contact "Start"; hover `#243E52` |
| intake blue | `#39ABFF → #0094FF` | Progress bar; card shadow tint `rgba(10,121,169,…)` |

Rule: chrome is slate-on-grey; saturation lives only in content (price cards, 3D art, client shots, emoji-style icons).

### Client mode (patterns across sites)
- **Ink is never black**: deep navy/indigo (`#000852` tl;dv, Terac's near-black with blue-tinted shadows, `#304F67` studio).
- **One brand accent** at full saturation used for CTAs and one accent phrase per heading (`#1D1DFF` + `#8585FF` tl;dv; electric blue `#0A06F7` panels Terac; sky blue Apptics).
- **Body text is a muted tint of the ink** (`#5A5D8D` tl;dv), not neutral grey.
- **Backgrounds**: white sections + rounded "trays" of pastel single-hue gradients (`linear-gradient(135deg,#F7FBFF,#F0F0FF 50%,#E8E8FF)`), or warm creams (`#F0F0EE/#FBFBF9/#DEDEDA` Terac), or a full-bleed painted/3D scene (Cluely, Anything, kree8 grass).
- **Shadows tinted by the ink colour** (`rgba(0,8,82,.10)`, lavender `#B7B5CB`), never black.
- **Footer often the only dark block** (`#010131` tl;dv).
- Gradients are single-hue or two neighbouring hues. Multi-stop rainbow gradients only appear in deliberate brand moments (tl;dv's prompt text `#4F4FD4→#DC62E3`).

## 2. Type

### Studio mode
| Role | Spec |
|---|---|
| Body/UI family | system UI stack (`ui-sans-serif, system-ui, -apple-system…` → SF Pro on Apple). Inter is an acceptable consistent substitute. |
| Display labels | **Phudu** 800, UPPERCASE, −0.02 to −0.04em (section titles on phone 28px, card names 24px, prices 40/40px, CTA "Let's create something big together :)") |
| Handwriting | **Caveat** 700, 17px, `#304F68` (polaroid captions). **Nanum Brush Script** 12px for tiny hover notes |
| Mono | `ui-monospace` 700, 15px, UPPERCASE, tracking 0.2em (price card labels) |
| Hero H1 | 56px / 1.19 / 600 / −0.04em (−2.24px), `#304F67`, muted phrases `#A0AFBB`, explicit line breaks; phone 34px centred |
| Story | 24px / 1.6 / 500 / −0.018em (also −0.01, −0.03 per line), max 660px; phone 18px |
| Eyebrow | 14px / 20px / 700 UPPERCASE `#304F68`@40% with one figure in `#456176` |
| Divider label | 14px / 600 / −0.01em UPPERCASE `#A0AFBB` |
| Nav | 16px / 24px / 500 (active 600) `#456176` |
| Button | 16px / 22–24px / 500 `#304F67` |
| Chip | 14px / 20px |
| Small | 12–14px `#456176` / `#6E8495` |
| Team card | 20px white name, 14px white @70% role |

### Client mode (measured)
| Site | Families | Hero H1 | H2 | Signature |
|---|---|---|---|---|
| tl;dv | Work Sans | 64px/1.1/700/−2px navy | 40.5px/600/−0.05em navy + one `#8585FF` phrase | Blend-mode inked headline, gradient typewriter |
| Terac | Geist (450) + Geist Mono caps | huge, −0.06em | ~ | Mono uppercase "spec" labels, ID-badge |
| Apptics | Inter Variable | 600, −0.03em, slate `#444B59` | 600 | Sky-blue accent family `#42ADFC→#188EFA`, glossy bevelled blue buttons/icons with a 20px offset glow, word blur-in + typewriter inside blue {braces}, an inline icon tile before the coloured word |
| Cluely | Geist + EB Garamond (serif hero only) | 80px serif on a painted sky fading to white (phone: flat blue gradient) | 56px/500, near-black→slate text gradient | Verbs inside headings set in small glass pills; periwinkle radial cards `#DDE2EE→#BBC5DD`; glossy noisy blue buttons with a masked glass rim and coloured glow; screenshot glow = blurred copy of itself |
| Anything | Instrument Sans (headings) + Instrument Serif italic (names) + Inter (body) | over a blurred meadow photo | 42px/600 `#ACADAE` with a sweeping shine | Flat `#F9F9F9` cards, 1px `#C4C4C4`, radius 20, no shadows; one near-black bento |
| Contra | GT Standard | — | — | Tight body, loose mid-size tracking |

Common rules: negative tracking on everything ≥20px (−0.02 to −0.06em); headings 500–700, never 800+ except Phudu labels; **one accent phrase per heading** (colour, never gradient text); uppercase micro-labels at 10–14px with +0.1–0.2em tracking only in mono or caps chips.

## 3. Layout and spacing

### Studio mode
- Shell: sidebar 270px (320 ≥1280) `p-5`; content scroller `py-60 px-10`; sheet `max-w 1100`, `pt 100`, radius 29.
- Measures: **text 660**, media 860, wide 1036, icon grid 700.
- Rhythm: 70px between blocks (`my-17.5`), 32px between paragraphs, 18px inside hero stack, 10px between pills.
- Divider: three grooves; the label starts exactly at the 660 column's left edge.
- Phone (<768): no sidebar; 74px top bar (logo + burger in a 56px circle); sheet padding 30px top; most story blocks hidden; Phudu uppercase titles inserted; buttons full width stacked; hero centred.

### Client mode
- Containers 1152–1280 content (`max-w-[1200px] px-6`), header up to 1392.
- Section padding 80–96px desktop, 48–64 phone; no dividers, separation by whitespace and rounded trays (radius 48–60, phone 32).
- Split sections: fixed text column 340–384px + media tray filling the rest, `gap 48px`; alternate with centred headline + full-width tray.
- Hero sections often have a rounded bottom (radius 80) and tuck under the sticky header (`-mt-[72px] pt-[72px]`).
- Panels inset from the viewport edge (Terac: 16px gutter, radius 20) rather than full bleed.

## 4. Radii
Studio: sheet 29 · cards 26 (`rounded-4xl`) · media frame 40 (inner 32) · price card 20 · rows 18 · glass intake 40/32 · round sticker 50% · tiles 12 · polaroids 11 · chips 8–9 · pills 50/9999.
Client: buttons 16 (tl;dv) or full pill · cards 8–24 · trays 48–60 · badge tiles 32 · panels 20.

## 5. Depth recipes (studio, exact; tokens in `assets/kree8.css`)
- **Sheet**: `0 1.67px 4.18px rgba(183,181,203,.31), 0 8.37px 8.37px rgba(183,181,203,.27), 0 17.57px 10.88px rgba(183,181,203,.16), 0 31.8px 12.55px rgba(183,181,203,.05), 0 50.21px 14.23px rgba(183,181,203,.01)`
- **Pill**: `0 1.67px 4.18px rgba(181,186,203,.31), 0 17.57px 10.88px rgba(181,187,203,.16), 0 31.8px 12.55px rgba(181,187,203,.05), 0 50.21px 14.23px rgba(181,193,203,.01)` (+ `inset 0 7px 32px #fff` when the pill is grey)
- **Gradient hairline** (pills, tiles): pseudo-element, 1px padding, `linear-gradient(98.08deg, rgba(255,255,255,.4) 32.28%, rgba(255,255,255,.04) 67.72%)`, mask-composite exclude.
- **Ledge frame**: `8px solid #fff` border + `0 11px 0 rgba(206,215,222,.75)` + 4 soft lavender layers.
- **Glass tile**: 4.5px white border + inset bottom shade + a solid `0 5.89px 0 #E7EAEC` slab + soft layers.
- **Round button/sticker**: `linear-gradient(135deg,#fff,#F0F2F5)` + `2px 4px 7px rgba(48,79,103,.1), inset 0 1px 2px #fff`.
- **Photo card**: `0 16px 25px -12px rgba(48,79,103,.27)` + 2px `#F7F8F9` border.
- **Polaroid**: `0 3px 4px rgba(0,0,0,.25)` (the one place a near-black shadow is used: paper on a board).
- **Panel well**: inset `0 -3px 2px rgba(48,79,102,.11), 0 1px 2px rgba(48,79,102,.11)`.
- **Etched hairline**: `1px #D6DCE1` then `1px rgba(255,255,255,.5)`.
Client sites use the same idea tinted with the brand ink: `0 4px 16px rgba(0,8,82,.10)` (tl;dv), blue-tinted on Terac, giant blooms for menus (`0 4px 148px #9492ff69`).

## 6. Iconography and imagery
- **Glossy 3D emoji-style icons** (rocket, folder, telegram plane, app-store tiles) at 22–30px inside pills and sentences; 76px glossy service icons in grids.
- Line icons (lucide-style, 1.5–2px stroke) only for UI controls (arrows, play, move-horizontal).
- Imagery: soft 3D renders (grass hill with pebbles and daisies, chameleon mascot), painted skies, product screenshots in frames, iPhone mockups, scanned signatures, push-pins/paper-clips/tape PNGs.
- Logos of clients in a monochrome-ish row that dims siblings on hover.
