# URLs, SEO, tracking and technical facts

## URLs that must keep working (74 indexed + 4 functional)
Every sitemap URL below ranks or is linked; the new site must serve the same paths (or 301 them). Full title and
meta-description table: `data/url-table.md`.

### Main pages (5)
- `/`
- `/about`
- `/contact`
- `/locations`
- `/services`

### Service pages (15)
- `/services/ai-chatbots`
- `/services/ai-customer-support`
- `/services/content-writing`
- `/services/copywriting`
- `/services/crm-automation`
- `/services/crm-development`
- `/services/custom-software`
- `/services/influencer-marketing`
- `/services/performance-marketing`
- `/services/seo`
- `/services/social-media-automation`
- `/services/social-media-marketing`
- `/services/video-editing`
- `/services/website-development`
- `/services/whatsapp-automation`

### Keyword landing pages (service + city) (15)
- `/ai-automation-agency-bangalore`
- `/ai-automation-agency-delhi`
- `/ai-automation-agency-kolkata`
- `/google-ads-agency-bangalore`
- `/google-ads-agency-delhi`
- `/google-ads-agency-kolkata`
- `/seo-company-bangalore`
- `/seo-company-delhi`
- `/seo-company-kolkata`
- `/social-media-marketing-agency-bangalore`
- `/social-media-marketing-agency-delhi`
- `/social-media-marketing-agency-kolkata`
- `/website-development-company-bangalore`
- `/website-development-company-delhi`
- `/website-development-company-kolkata`

### City pages (Chennai, Hyderabad, Mumbai, Pune) (24)
- `/locations/chennai`
- `/locations/chennai/ai-automation`
- `/locations/chennai/google-ads`
- `/locations/chennai/seo`
- `/locations/chennai/social-media-marketing`
- `/locations/chennai/website-development`
- `/locations/hyderabad`
- `/locations/hyderabad/ai-automation`
- `/locations/hyderabad/google-ads`
- `/locations/hyderabad/seo`
- `/locations/hyderabad/social-media-marketing`
- `/locations/hyderabad/website-development`
- `/locations/mumbai`
- `/locations/mumbai/ai-automation`
- `/locations/mumbai/google-ads`
- `/locations/mumbai/seo`
- `/locations/mumbai/social-media-marketing`
- `/locations/mumbai/website-development`
- `/locations/pune`
- `/locations/pune/ai-automation`
- `/locations/pune/google-ads`
- `/locations/pune/seo`
- `/locations/pune/social-media-marketing`
- `/locations/pune/website-development`

### Area pages (digital marketing agency in ...) (15)
- `/digital-marketing-agency-ballygunge`
- `/digital-marketing-agency-bangalore`
- `/digital-marketing-agency-bbd-bagh`
- `/digital-marketing-agency-bowbazar`
- `/digital-marketing-agency-burrabazar`
- `/digital-marketing-agency-delhi`
- `/digital-marketing-agency-esplanade`
- `/digital-marketing-agency-gariahat`
- `/digital-marketing-agency-hatibagan`
- `/digital-marketing-agency-howrah`
- `/digital-marketing-agency-kolkata`
- `/digital-marketing-agency-lalbazar`
- `/digital-marketing-agency-new-town`
- `/digital-marketing-agency-park-street`
- `/digital-marketing-agency-salt-lake`

### Not in the sitemap but live, keep as they are
- `/landing-page` (Google Ads landing page, separate build), `/privacy`, `/lead.php`, `/lp-chat.php`, `/leads/`
  (private lead inbox), `/contact.php` (contact form handler on the current site).

### 301 redirects already live (keep them)
| From | To |
|---|---|
| `/locations/kolkata` | `/digital-marketing-agency-kolkata` |
| `/locations/kolkata/seo` | `/seo-company-kolkata` |
| `/locations/kolkata/google-ads` | `/google-ads-agency-kolkata` |
| `/locations/kolkata/ai-automation` | `/ai-automation-agency-kolkata` |
| `/locations/kolkata/social-media-marketing` | `/social-media-marketing-agency-kolkata` |
| `/locations/kolkata/website-development` | `/website-development-company-kolkata` |
| `/locations/bengaluru` | `/digital-marketing-agency-bangalore` |
| `/locations/bengaluru/seo` | `/seo-company-bangalore` |
| `/locations/bengaluru/google-ads` | `/google-ads-agency-bangalore` |
| `/locations/bengaluru/ai-automation` | `/ai-automation-agency-bangalore` |
| `/locations/bengaluru/social-media-marketing` | `/social-media-marketing-agency-bangalore` |
| `/locations/bengaluru/website-development` | `/website-development-company-bangalore` |
| `/locations/delhi-ncr` | `/digital-marketing-agency-delhi` |
| `/locations/delhi-ncr/seo` | `/seo-company-delhi` |
| `/locations/delhi-ncr/google-ads` | `/google-ads-agency-delhi` |
| `/locations/delhi-ncr/ai-automation` | `/ai-automation-agency-delhi` |
| `/locations/delhi-ncr/social-media-marketing` | `/social-media-marketing-agency-delhi` |
| `/locations/delhi-ncr/website-development` | `/website-development-company-delhi` |
(Found by probing; there may be more on the server's .htaccess. Check it on Hostinger before launch.)

### Anchors used in navigation
`/#process`, `/#pricing` (the "Two ways to work" section), `/#testimonials` (labelled "Who We Help"), `/#our-work`.

## Schema (JSON-LD) on the current site
Types used: Organization + ProfessionalService (one entity, `@id …/#organization`), WebSite, WebPage, AboutPage,
CollectionPage, Service, Person (the 3 leaders), BreadcrumbList, FAQPage. Organization fields: name, alternateName,
url, logo (`/media/brand/icon-round.png`), image (`/media/brand/og-image.jpg`), email, telephone, PostalAddress
(7, Grant Lane, Bow Barracks, Esplanade · Kolkata · West Bengal · 700012 · IN), hasMap, priceRange ₹₹, sameAs
(Instagram, Google share link, knowledge-graph search), areaServed India + Australia, knowsLanguage (13), description,
knowsAbout. Every page's exact JSON-LD is in `data/pages/*.json` (`jsonLd`).

## Meta conventions
- Titles: "{Topic} | Verdexo" (e.g. "Google Ads Agency in Kolkata | Verdexo"); OG image `/media/brand/og-image.jpg`.
- Every page has a unique meta description; canonical = own URL; robots index, follow.

## Tracking and IDs
- Google Tag Manager: **GTM-KXVP5ZFP** (landing page; must also load on the new site if ads point there).
- Google Ads: **AW-18077017999** (conversion tracking, via GTM).
- No Meta Pixel or GA4 ID found on the main site pages.

## Forms and lead flow
- Main site `/contact`: fields Full Name, Phone Number, Email Address, Select Service (Short-form Content & AI
  Avatars · AI Receptionist, Automation & Web · Paid Ads, SEO & SMO), Message; button "Request a discovery call";
  posts to `/contact.php`; many hidden honeypot fields.
- Landing page: free growth plan (2 steps), call-back form, AI chat → `/lead.php` + FormSubmit email + `/leads/`
  inbox (see 05-landing-page.md). Lead inbox email: demandgenleads@verdexoventures.com.
- WhatsApp deep link text: "Hi Verdexo, I found you on your website and would like to know more."

## Privacy policy facts (for the new site's /privacy)
- Controller: Verdexo Ventures Private Limited; contact privacy@verdexoventures.com, +91 98300 92595.
- Collected: name, phone/WhatsApp, optional business/website, services picked, chat messages, page + time + campaign
  codes (gclid, fbclid, utm), IP (chat abuse limit ~10 min), host logs. Not wanted: passwords, bank/card, ID, health.
- Uses: call/WhatsApp about the plan or call-back, answer chat, measure which ads bring enquiries, keep a record of
  consent, prevent spam. No selling; marketing only with separate consent.
- Processors: FormSubmit (USA), Groq (USA, doesn't train on data), Google Fonts and Google Ads via GTM (USA),
  Hostinger (hosting + database); WhatsApp/Meta for chats.
- Retention: clients for the relationship + legal periods; non-clients deleted within 18 months of last contact or
  sooner on request; security logs a few weeks.
- Rights: stop contact (reply STOP), access, correct, delete, withdraw consent, nominate, complain to the Grievance
  Officer (reply within 30 days) or the Data Protection Board of India. Not for under-18s. Last updated 19 Oct 2026.

## Hosting and stack today
- Hostinger shared hosting (bot check page "Checking your browser…" sometimes shows to crawlers).
- Home and contact are Framer exports; other pages are static HTML ("static-vx" template). The landing page is a
  static page from the `verdexolandingpage` repo with PHP endpoints.
