# Verdexo website: handoff

Read this first on the new laptop. It covers where everything is, what was done, and what to do next.

## 1. What this project is

A new home page for **Verdexo Ventures** (Kolkata; digital marketing and AI automation agency). The goal is maximum conversions (calls, WhatsApp chats and free growth plan requests), with a premium look inspired by kree8.studio's client websites. kree8 is inspiration only: never copy its layouts, copy or art.

Nothing has been deployed. The live site at verdexoventures.com is unchanged.

## 2. Repos

| Repo | What it holds |
|---|---|
| **This repo** (`verdexo-vent/verdexo-site-workspace`, private) | The new site builds, the content brief, plans, media sources, QA tools, Claude's memory notes and the kree8 skill |
| `verdexo-vent/verdexolandingpage` (also at `Taranveersingh04/verdexolandingpage`) | The live paid-traffic landing page at `/landing-page`, plus `lead.php`, `/leads/` and `lp-chat.php`. **Must keep working unchanged** |
| `verdexo-vent/verdexo-website` | Older site attempt, abandoned. Reference only |

Clone the landing page repo next to this one if you need it:

```bash
git clone https://github.com/verdexo-vent/verdexolandingpage.git
```

## 3. Folder map

| Path | What it is |
|---|---|
| `verdexo-fresh/` | **The site.** Static HTML/CSS/JS, served from this folder as the web root |
| `verdexo-fresh/v4/` | **Current version** (`index.html`, `v4.css`, `v4.js`). Built from `verdexo-v4-plan.md` |
| `verdexo-fresh/contact/` | Contact page that matches v4 |
| `verdexo-fresh/unslop/` | Second version: cleaner, "unslopped" |
| `verdexo-fresh/index.html` + `site.css`, `site.js`, `hero3d.js` | First version: glossy, 3D logo hero, reel wall |
| `verdexo-fresh/media/` | Real assets: ad dashboards (`results/`), reels (`reels/`), team photos, logo |
| `verdexo-fresh/vendor/` | Lenis smooth-scroll library (must be deployed with the site) |
| `verdexo-brief/` | **The only source of facts.** Services, results, FAQs, URLs, gaps and decisions |
| `verdexo-v4-plan.md` | The plan v4 was built from (research and conversion reasoning) |
| `verdexo-v5-plan.md` | **The next plan, not yet built** (see section 6) |
| `_qa/` | Headless Chrome check scripts (`drive.mjs`, `audit.js`, `form-test.js`) |
| `_handoff/claude-memory/` | Claude's memory notes from this project: the user's preferences and the project history |
| `_handoff/skills/kree8-studio/` | The kree8 design-language skill (measured from their sites) |
| `hostinger-upload/public_html/` | Server files for the landing page's lead pipeline (no secrets) |
| `content/`, `live/`, `media-src/`, `previews-fresh/` | Scraped live-site content, source media, old previews |
| `scratch-*.html/.css/.js` | Backups of earlier versions |

## 4. Set up on the new laptop

1. Clone this repo.
2. Run the site locally from the `verdexo-fresh` folder:

   ```bash
   python3 -m http.server 4400 --bind 127.0.0.1 --directory verdexo-fresh
   ```

   Then open:
   - v4: http://localhost:4400/v4/
   - Contact: http://localhost:4400/contact/
   - Unslop version: http://localhost:4400/unslop/
   - First version: http://localhost:4400/

3. **Give Claude Code its context.** Copy the memory notes and the skill into place:

   ```bash
   mkdir -p ~/.claude/skills && cp -R _handoff/skills/kree8-studio ~/.claude/skills/
   ```

   For the memory notes, start a Claude Code session in the cloned folder and ask it to read `HANDOFF.md` and everything in `_handoff/claude-memory/`, then save them as memories.

4. Optional, the unslop skill:

   ```bash
   git clone https://github.com/heydamir/unslop && cp -r unslop/skills/unslop ~/.claude/skills/
   ```

5. The QA scripts need Google Chrome at `/Applications/Google Chrome.app` and Node 22 or later. ImageMagick (`montage`, `convert`) is used for contact sheets. Example:

   ```bash
   cd _qa && STEPS_FILE=steps-full.json node drive.mjs "http://localhost:4400/v4/" out/test 1440 900 9901
   ```

   Some step files have absolute paths from the old laptop; fix them before running.

## 5. What has been done (short history)

1. **v1** (`verdexo-fresh/index.html`): glossy kree8-style page with a three.js 3D Verdexo logo hero, a pinned results section, a spinning 3D reel wall, a scroll-driven How it works and a blue sky footer. Later fixes:
   - Results became an arrow carousel, and Lenis smooth scroll was added.
   - Fully responsive, with a phone menu.
   - The reel videos pause off screen, which was a scroll-performance fix.
2. **Unslop passes**: removed AI-template tells such as status pills, pulsing dots, badges, marquees, glows and uppercase labels, following github.com/heydamir/unslop.
3. **`/unslop/` version**: a clean rebuild. Several heroes were tried and rejected:
   - text left with a phone right
   - text over ad, chat and calendar mock-ups
   - giant type
   - a centred plain hero

   Fonts became Inter only (kree8's Apptics measurements).
4. **v4** (`verdexo-fresh/v4/`), from `verdexo-v4-plan.md`:
   - **Proof moved up:** real results are second on the page, with a featured dashboard and a drawn ring around the key number.
   - **New content:** a "9:42 PM" story section and an icon grid of the other services.
   - **Brought back:** the reel wall and the How it works timeline.
   - **The form:** every main button opens one **2-step free growth plan form**, as a dialog and also embedded in the final section.
   - **Lead pipeline:** the form reuses the landing page's pipeline (`/lead.php` plus FormSubmit, stored as "Free growth plan") and **only sends on verdexoventures.com**. Previews never send.
   - **Tracking:** `dataLayer` events for GTM.
   - **Also:** a new contact page.
5. **User feedback on v4** (latest):
   - The grey second line in headings is too dim.
   - The kree8 feel is missing ("I can't imagine it in their projects section").
   - The hero is not inviting.

## 6. What to do next

Build **`verdexo-v5-plan.md`** on top of v4, backing up `v4/` first. In short:

1. Headings: no grey lines. One blue accent phrase per heading. Every piece of text at least 4.5:1 contrast.
2. Colours: slate-navy ink, a soft tinted page canvas, white cards, blue-tinted shadows.
3. Hero: build both options behind a switch so the user can compare live:
   - **(A, recommended)** move the reel wall into the hero, under the headline and buttons.
   - **(B, at `/v4/?hero=loop`)** the glossy 3D loop with platform tiles flowing in and result tiles flowing out.
4. kree8 set pieces:
   - the floating tab tray on the services panel
   - a glossy icon library for the other services
   - up to four handwritten notes with arrows (Caveat font)
   - the blue sky continuing into the footer
   - small hover motion on tiles and frames
5. Run every check in the plan's section 4, step 8.

The user's open decision: which hero becomes the default. The plan's default is to build both behind the switch.

Still waiting on the user:
- **Founders' approval** of the short team note in v4's "A small team" section.
- **One public email**: the site uses both `verdexoworks1@gmail.com` and `accounts@verdexoventures.com`.
- **Optional extra proof**: testimonials with permission, client logos and the Google rating.

## 7. Rules (the user set these; keep them)

- Never touch the live site, Hostinger or the main branches. **Ask before any deployment.**
- Never send test leads from previews.
- No invented results, reviews, client names, prices, hours or stats. Use only `verdexo-brief/`.
- Keep `/landing-page`, `/privacy`, `/leads/`, `/lp-chat.php`, `/contact.php`, `/lead.php` and GTM-KXVP5ZFP working.
- Real ad screenshots only in the Results section. Reels only in the reel wall.
- No coded phone or card mock-ups in the hero. No oversized type.
- kree8 is inspiration only.
- No permanent deletion: move to the Trash or keep backups.
- The user prefers short, plain answers.
- The user plans with Claude Fable and executes with Claude Opus.

## 8. Secrets (not in this repo)

The server config files `leads-config.php` (the leads page password and database settings) and `lp-chat-config.php` (the chat API key) are deliberately excluded. They live on Hostinger, one folder above `public_html`. Example templates are in the landing page repo (`lp/server/*-config.example.php`).
