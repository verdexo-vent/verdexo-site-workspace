# Handoff: get the Verdexo landing page ready for Google Ads

Paste everything below into Claude Code, opened in your local copy of the `Taranveersingh04/verdexolandingpage` repo.

---

You're picking up work on the Verdexo Ventures paid-traffic landing page (repo `Taranveersingh04/verdexolandingpage`, live at https://verdexoventures.com/landing-page, hosted on Hostinger shared hosting). My sibling prepared a set of changes with Claude Code, and they're already merged into `main`:

**PR:** https://github.com/Taranveersingh04/verdexolandingpage/pull/1 (merged)

Your job is to get everything live and ready before we start Google Ads. Work through the steps in order, explain each one to me in plain words, and stop to ask me whenever you need a decision, a login or a password. I'm the one with Hostinger and GitHub access, so I'll do anything that needs a password myself. Never put passwords or API keys in the repo, a commit or the chat.

## 1. Get the latest code (the PR is already merged)
- PR #1 was merged into `main` on 19 Oct 2026. Run `git pull` on `main` so you have it.
- Read the README's "AI chat" and "Leads" sections, and skim the PR description for what changed:
  - spin wheel, floating buttons and chat popup removed
  - mobile header and menu fixes
  - toned-down claims (screenshots untouched)
  - a new privacy policy at `/privacy`
  - the AI chat moved from Gemini to Groq
  - a new lead inbox: `lp/server/lead.php` plus `lp/server/leads/`

## 2. Check what's on Hostinger today
Ask me for access to hPanel's File Manager, or have me describe what's there, and confirm this layout:
- `public_html/landing-page/` serves the page. Note whether it's `index.html` inside a folder or a single file.
- `public_html/lp-assets/proof/*.webp` (screenshots) and `public_html/lp-assets/media/*.mp4` (reels).
- `public_html/lp-chat.php` (the chat backend).
- `lp-chat-config.php` one folder **above** `public_html`. It currently holds a `gemini_key`.
- The PHP version in hPanel (Advanced > PHP Configuration). It must be **8.0 or newer**.

Take a backup copy of the current `landing-page` page and `lp-chat.php` before replacing anything.

## 3. Create the leads database (I'll do the clicking; you guide me)
- hPanel > Databases > Management > create a MySQL database and user. I'll choose the password and keep it to myself.
- One folder above `public_html`, create `leads-config.php` from `lp/server/leads-config.example.php` with the database name, user and host, plus an `admin_password` for the private leads page. **I type the passwords in myself.**
- The `leads` table creates itself when the first lead arrives.

## 4. Switch the chat to Groq
- I'll create a free key at https://console.groq.com/keys (with my own account) and turn on **Zero Data Retention** under Settings > Data Controls.
- Update `lp-chat-config.php` (above `public_html`) to:
  `<?php return ['groq_key' => 'MY-KEY', 'model' => 'openai/gpt-oss-120b', 'fallback_model' => 'openai/gpt-oss-20b'];`
  I paste the key myself.
- Groq's free plan allows roughly 7 messages a minute and 170 a day per model. Past that, the chat falls back to tap-to-answer buttons, which still capture leads. Tell me if we should move to Groq's paid Developer tier once ads run.

## 5. Build the upload files from the repo and upload them
The repo and Hostinger use different image folders, so rewrite the paths in the page when copying:
- `lp/index.html` → `public_html/landing-page/index.html`, replacing `/lp/img/proof/` with `/lp-assets/proof/` and `/media/previews/` with `/lp-assets/media/`. Check no `/lp/img/` or `/media/previews/` paths remain.
- `lp/privacy.html` → `public_html/privacy/index.html`, so it opens at `/privacy`. Check that `/privacy` loads.
- `lp/server/lp-chat.php` and `lp/server/lead.php` → `public_html/`
- `lp/server/leads/index.php` and `lp/server/leads/lib.php` → `public_html/leads/`

## 6. Test on the live site, on a phone
- Page: the hero form fits on the first screen, the menu works, the call and WhatsApp icons in the top strip work, and no floating buttons cover the form.
- Chat: one message in English, one in Hindi. Both should get real AI replies, not just the buttons.
- Leads: I submit the form once with my real number. Confirm it arrives **both** by email (FormSubmit, to `demandgenleads@verdexoventures.com`) **and** at `https://verdexoventures.com/leads/` after logging in. Test call/WhatsApp, status, notes, follow-up date and CSV export, then delete the test lead.
- FormSubmit: if this is the first email sent to that address, FormSubmit sends an "Activate Form" email first. Make sure I click it.
- `/privacy` loads and the footer links work.

## 7. Add Google Ads conversion tracking (before any ad spend)
The page has **no Google tag yet**. It already pushes these events to `window.dataLayer`:
- `lead_submit` (forms and chat lead)
- `call_click`
- `whatsapp_click`
- `chat_open`

- Ask me for the Google Ads **conversion ID and labels**. I'll create the conversion actions: "Lead form" as the primary conversion, and call and WhatsApp clicks as secondary.
- Add the Google tag (gtag.js) to `lp/index.html`, and fire the matching conversions on those events. Load it in a way that doesn't slow the first screen.
- The page already captures `gclid`/UTM parameters and stores them with each lead. The `/leads/` CSV export includes the gclid, so later we can upload "became a client" as offline conversions.
- Update the "Cookies and tracking" section of `lp/privacy.html`, which currently says no advertising cookies are used, to mention Google Ads tracking. Update the "Last updated" date too.
- Verify with Google Tag Assistant, then redeploy `landing-page/index.html` and `privacy/index.html`.

## 8. Remaining checklist before ads go live
Remind me of these and tick them off with me:
- [ ] Email addresses `privacy@verdexoventures.com` and `accounts@verdexoventures.com` exist. The privacy page and footer use them.
- [ ] Written OK from each client whose ad dashboard appears in the proof section (names are hidden, but the ASCI code expects permission).
- [ ] The AI receptionist really handles Hindi, because the page says so.
- [ ] My sibling shared a test Groq key in a chat while building this. Make sure we use **my own new key**, and that the test key is deleted in Groq.
- [ ] Ads point to `https://verdexoventures.com/landing-page` (with the dash).
- [ ] Decide whether we target Australia. If yes, the privacy page needs a short Australia note (Spam Act consent records).
- [ ] Someone calls every lead within one working day, as the page promises, and updates its status in `/leads/`.

## Ground rules
- Don't remove or edit the proof screenshots. They're real client dashboards.
- Keep the page calm on phones: no popups or extra floating buttons.
- Keep secrets out of git: `leads-config.php`, `lp-chat-config.php` and any keys are already in `.gitignore`.
- Commit any code changes on a branch with a clear message, and show me the diff before pushing.
