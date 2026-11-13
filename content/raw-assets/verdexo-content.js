// Verdexo homepage copy update (Oct 2026).
// Rewrites the Framer text in place and adds the proof bar and AI search sections.
// Runs alongside index-*.js and follows the same approach: edit text nodes only,
// insert new sections next to Framer's, and re-apply whenever Framer re-renders.
(function () {
  // Editing Framer's DOM before React has hydrated that part causes a hydration mismatch,
  // and React then throws the page away and re-renders it. So only touch an element once
  // React has claimed it (its node gets a __reactFiber key). Parts of the page hydrate at
  // different times, so this is checked per element, with a fallback in case hydration
  // never happens. Browsers hold back hidden tabs and Framer waits for the tab to be
  // shown before hydrating, so the fallback only counts time the tab is visible.
  let visibleMs = 0;
  // About, Services and Locations are plain HTML (no React), so nothing needs to wait there.
  const STATIC_PAGE = !!document.querySelector("style[data-static-page]");
  const hasFiber = (el) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
  // React's own elements are ready once they have hydrated. Elements index-*.js added
  // never get a fiber, so they're ready once the React element they sit in has hydrated.
  const ready = (el) => {
    if (!el) return false;
    if (visibleMs > 8000 || STATIC_PAGE) return true;
    const added = el.closest(".verdexo-about-extra, .verdexo-section");
    return added ? !!added.parentElement && hasFiber(added.parentElement) : hasFiber(el);
  };

  // Exact on-page text -> new text. Some keys are the text index-*.js has already swapped in.
  const COPY = {
    // Hero
    "Content. Automation. Growth.": "Digital marketing & AI automation agency",

    // Why Verdexo
    "One partner for your next stage of growth.": "We measure our success by the enquiries you receive.",
    "Digital Expertise": "Everything joined up",
    "Content, technology and marketing working together for your business.":
      "Your ads, videos and website are planned together, so they back each other up.",
    "Creative Thinking": "Ideas from real questions",
    "A clear creative direction shaped around your audience and goals.":
      "We write hooks and scripts around the things your customers keep asking you.",
    "Connected Growth": "No lost leads",
    "Bring your content, digital presence and business systems together.":
      "When someone gets in touch, they hear back quickly, from your team or an AI receptionist.",
    "Clear Analytics": "Reports you can read",
    "Understand what is working with useful insights and clear reporting.":
      "Each report shows what you spent and how many people got in touch.",
    "Create with a clear direction": "We’ll start from where you are",
    "From your first reel to your next website, let’s make your brand unmistakable.":
      "Whether it’s your first reel or a new website, we’ll pick up from where you are.",

    // About (the paragraph index-*.js adds under the heading)
    "Verdexo is one studio for AI agents, short-form content, websites, ads and search, planned together so every lead is found, answered and followed up.":
      "Verdexo is a digital marketing and AI automation agency. We handle Google and Meta ads, short-form video, AI agents, websites, SEO and GEO in one place, so you’re not juggling different suppliers.",

    // Our focus
    "Create. Automate. Grow your business.": "How we help your business grow.",
    "From engaging short-form content to custom software, we connect the pieces that help your business move forward.":
      "Videos get people to notice you. Ads bring them to your page. Then automation makes sure nobody who reaches out gets ignored.",
    "Short-form videos and AI avatars for a consistent presence.":
      "Reels and AI avatar videos that people don’t scroll past.",
    "Websites, automation and marketing that work together.":
      "Websites and ads set up so a visit turns into a call or a message.",

    // Process
    "From discovery to a clear growth plan.": "What working with us looks like.",
    "Tell us about your business, audience and what you want to achieve.":
      "Tell us about your business and who you want to reach. We’ll say what we’d do, and if we’re not the right fit, we’ll tell you that too.",
    "Build your action plan": "Get a plan",
    "We recommend the right mix of content, technology and marketing.":
      "You’ll see which channels we’d use, what we’d make, what it costs and what to expect.",
    "Create and launch": "We build it",
    "We bring your content, website, automation or campaign to life.":
      "We set up the ads, videos, site or automation. Nothing goes live until you’ve signed off.",
    "We review performance and refine the work around your goals.":
      "Once things are running, we look at the numbers with you, drop what isn’t working and spend more on what is.",

    // Services
    "Content. AI. Websites. Growth.": "Everything we offer, in one place.",
    "Reels, Shorts and AI avatar videos that turn your knowledge into engaging content. From hooks and scripts to editing, captions and motion graphics.":
      "Reels, Shorts and AI avatar videos built from what you already know. We write the hook and script, edit, add captions and motion graphics, and you sign off before anything is posted.",
    "Web, Apps & AI Automation": "AI Receptionist, Automation & Web",
    "Launch a website, build an app or connect your business tools. We create custom software and AI workflows for lead capture, follow-ups and everyday operations.":
      "An AI receptionist can answer questions and book appointments when you’re closed. WhatsApp automation follows up with leads for you. We also build the websites and apps all of this plugs into.",
    "AI Workflow Automation": "AI Receptionist & WhatsApp",
    "Reach the right audience with paid campaigns, strengthen your search presence with SEO, and make your social profiles work harder with SMO.":
      "Google and Meta campaigns set up to get calls, WhatsApp chats and bookings. We also handle SEO and GEO, which helps you turn up on Google and in AI answers.",
    "Reach the right audience with paid campaigns, show up on Google and in AI answers with SEO and GEO, and make your social profiles work harder with SMO.":
      "Google and Meta campaigns set up to get calls, WhatsApp chats and bookings. We also handle SEO and GEO, which helps you turn up on Google and in AI answers.",

    // Pricing
    "The right scope for your business goals.": "Two ways to work with us.",
    "Bring one focused idea to life.":
      "Good for one job, like a new website, a launch campaign, a batch of videos or a single automation.",
    "Discovery & Direction": "Getting to know you",
    "Understand your business goals.": "We start by learning how your business makes money.",
    "Content or Digital Build": "The build",
    "A scope tailored to your needs.": "Only the work you actually need.",
    "Clear Project Plan": "A written plan",
    "Know the next steps and deliverables.": "What you’ll get, and when.",
    "Progress Updates": "Regular updates",
    "Stay informed throughout the project.": "You’ll hear from us as the work moves along.",
    "Build a connected growth partnership.": "We look after your ads, videos and automation on an ongoing basis.",
    "Connected Strategy": "One plan",
    "Align content, technology and marketing.": "Ads, content and tech planned as one.",
    "Ongoing Delivery": "Steady work",
    "An agreed plan and realistic cadence.": "A pace we agree on up front.",
    "Review & Optimisation": "Ongoing tweaks",
    "Refine the work with useful insights.": "We adjust based on what the numbers show.",
    "Content, tech and marketing together.": "The same people handle all of it.",

    // Who we help
    "Built for businesses across industries.": "Who we usually work with",
    "Share your expertise through clear, engaging short-form content. Support your digital presence with a website and workflows shaped around your practice.":
      "Patients look up symptoms before they look up doctors. Short videos from your clinic can be what they find first.",
    "Turn your knowledge into approachable content, strengthen your website and help prospective clients understand your services.":
      "People tend to hire a lawyer they feel they already know. Simple videos on common legal questions help with that.",
    "Explain your services through content, reach relevant audiences and simplify your enquiry process with connected digital tools.":
      "You want more enquiries without hiring a full marketing team. We can be that team for ads, content and automation.",
    "Consulting businesses": "Visa & immigration",

    // FAQ
    "Clear answers for your brand growth.": "Questions we’re often asked",
    "How does it work?": "How soon will I see results?",
    "Start with a discovery call. We learn about your business and recommend a practical plan for your content, technology and marketing needs.":
      "Depends on what we’re doing. Ads can start bringing in enquiries fairly quickly once they’re live. SEO and content are slower and build up over a few months. We’ll give you an honest estimate on the call.",
    "Who do you work with?": "How much does it cost?",
    "We work with businesses across industries, including doctors, lawyers, visa consultants and growing brands. The approach is tailored to your audience.":
      "That depends on what you need, so we quote each job separately. Your ad budget goes straight to Google or Meta and isn’t part of our fee.",
    "Which services do you offer?": "Do I need a big ad budget?",
    "Our services include short-form content, AI avatars, AI automation, websites, apps, custom software, paid ads, SEO and SMO.":
      "No. Some of our recent results came from small budgets. The packaging supplier spent $2.15K in total, for example. We’ll suggest a budget that makes sense for you.",
    "AI receptionists and AI agents, short-form content and AI avatars, paid ads, SEO, GEO and SMO, websites, apps, custom software and packaging design.":
      "No. Some of our recent results came from small budgets. The packaging supplier spent $2.15K in total, for example. We’ll suggest a budget that makes sense for you.",
    "Do you offer custom pricing?": "What is an AI receptionist?",
    "Yes. We quote around your goals, deliverables and project scope. Your discovery call helps us understand what you need.":
      "It’s an AI assistant that picks up calls or chats when you can’t. It answers common questions, takes down the person’s details and can book appointments at any time of day. Anything it can’t deal with gets passed to you.",
    "What makes Verdexo different?": "Who do you work with?",
    "We bring creative content, digital builds, AI automation and marketing together so your business can work with one connected partner.":
      "Mostly clinics, law firms, visa consultants, growing businesses and people building a personal brand. Our ad clients are in India and Australia.",
    "Absolutely. Start with a focused service or project, then add other support as your business needs evolve.":
      "Yes. Pick ads, content or a website to begin with, and add more later if you want.",
    "How often are reports sent?": "What will reports look like?",
    "We agree on the right reporting and update schedule for your project or ongoing engagement during planning.":
      "Simple ones. They show what we worked on, what it cost and how many people got in touch. We’ll agree how often you get them when we plan the work.",

    // Closing call to action and footer
    "Ready for your next stage of growth?": "Want to talk it through?",
    "Tell us about your business. Let’s explore what content, AI and digital can do for you.":
      "Book a call and tell us what’s going on with your marketing. We’ll point out where we think the quickest wins are.",
    "Content, AI and digital experiences for ambitious businesses.":
      "We help businesses get more calls, chats and bookings from their marketing.",
  };

  // Framer animates the headline one word per span, and the new headline also has 7 words.
  const HEADLINE = ["Turn", "your", "marketing", "into", "calls", "and", "bookings."];
  const SUBHEAD =
    "We run your Google and Meta ads, make videos people watch, and set up AI that replies to every lead.";

  // Remembers what each node was changed to, so a new value that is also a key
  // (e.g. "Who do you work with?") isn't replaced a second time.
  const done = new WeakMap();

  function replaceText() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.textContent.trim();
      if (!COPY[text] || done.get(node) === text || !ready(node.parentElement)) continue;
      node.textContent = node.textContent.replace(text, COPY[text]);
      done.set(node, COPY[text]);
    }
  }

  function hero() {
    const header = document.querySelector("header.framer-8sthun");
    if (!header) return;
    const words = header.querySelectorAll(".framer-sxfeha h1 > span");
    if (words.length === HEADLINE.length && [...words].every(ready)) {
      words.forEach((span, i) => {
        if (span.textContent !== HEADLINE[i]) span.textContent = HEADLINE[i];
      });
    }
    // Subhead: Framer animates it letter by letter, so hide it and show ours in its place.
    const sub = header.querySelector(".framer-w31hpe");
    if (ready(sub) && !header.querySelector(".vx-hero-sub")) {
      const p = document.createElement("p");
      p.className = "vx-hero-sub";
      p.textContent = SUBHEAD;
      sub.after(p);
    }
  }

  function proofBar() {
    const header = document.querySelector("header.framer-8sthun");
    if (!ready(header) || document.getElementById("verdexo-proof")) return;
    const section = document.createElement("section");
    section.id = "verdexo-proof";
    section.className = "vx-proof";
    section.setAttribute("aria-label", "Results at a glance");
    section.innerHTML =
      "<ul>" +
      "<li><strong>34.5K</strong><span>conversions from a single Google Ads account, April to August 2026</span></li>" +
      "<li><strong>₹4.77</strong><span>average cost per click, across 20.5K clicks</span></li>" +
      "<li><strong>13.4M</strong><span>impressions on one account between June 2025 and February 2026</span></li>" +
      "<li><strong>2</strong><span>countries we run campaigns in: India and Australia</span></li>" +
      "</ul><p>All figures are taken from client Google Ads and Meta Ads dashboards.</p>";
    header.after(section);
  }

  // The results section is built by index-*.js; give it the new heading and a line per card,
  // and move it up so it sits right after the proof bar.
  const STORIES = [
    "A fitness studio showing up when people nearby looked for somewhere to train.",
    "Security jobs are high value. Twenty-five people asking for a quote goes a long way.",
    "Tapping the ad opened a WhatsApp chat, so people could ask their question there and then instead of filling in a form.",
    "Ads aimed at business buyers searching for packaging suppliers.",
  ];

  function results() {
    const section = document.getElementById("verdexo-results");
    const proof = document.getElementById("verdexo-proof");
    if (!section || !ready(section.parentElement)) return;
    if (proof && proof.nextElementSibling !== section) proof.after(section);
    if (section.dataset.vxCopy) return;
    section.dataset.vxCopy = "true";
    const h2 = section.querySelector("h2");
    if (h2) h2.innerHTML = "Results from our<br>recent campaigns.";
    const intro = section.querySelector(".verdexo-intro");
    if (intro)
      intro.textContent =
        "We’ve hidden client names, but every number here is copied from their Google Ads and Meta Ads dashboards. Keep scrolling and you’ll see the screenshots too.";
    section.querySelectorAll(".verdexo-results article").forEach((card, i) => {
      if (!STORIES[i] || card.querySelector(".vx-story")) return;
      const p = document.createElement("p");
      p.className = "vx-story";
      p.textContent = STORIES[i];
      card.querySelector(".res-cost").before(p);
    });
  }

  function aiSearch() {
    const services = document.getElementById("services");
    if (!ready(services) || document.getElementById("ai-search")) return;
    const section = document.createElement("section");
    section.id = "ai-search";
    section.className = "verdexo-section vx-geo";
    section.innerHTML =
      '<span class="verdexo-eyebrow">AI search</span>' +
      "<h2>Is ChatGPT<br>recommending you?</h2>" +
      '<p class="verdexo-intro">Plenty of people now type questions like “best skin clinic near me” or “visa consultant for Canada” into ChatGPT or Gemini, and they get back a short list of names. If your business isn’t one of them, a great website won’t help. GEO (generative engine optimisation) is the work of getting onto that list.</p>' +
      '<ol class="vx-geo-steps">' +
      "<li><span>01</span><h3>Answers AI can quote</h3><p>We rewrite and structure your pages so an AI tool can pull a clear answer from them.</p></li>" +
      "<li><span>02</span><h3>Proof you exist</h3><p>Reviews, directory listings and mentions on other sites. AI tools lean on these when deciding who to trust.</p></li>" +
      "<li><span>03</span><h3>Content that answers questions</h3><p>Pages and short videos built around the questions your customers type in.</p></li>" +
      "</ol>" +
      '<a class="verdexo-cta" href="/contact">Find out if AI mentions you</a>';
    services.after(section);
  }

  // Call and WhatsApp. Fill in the numbers with country code; while they are empty
  // nothing is shown. (window.VX_CONTACT can override them, for testing.)
  const CONTACT = Object.assign(
    {
      phone: "+91 98300 92595",
      whatsapp: "", // leave empty to use the phone number
      whatsappText: "Hi Verdexo, I found you on your website and would like to know more.",
    },
    window.VX_CONTACT || {}
  );
  const digits = (n) => String(n || "").replace(/[^\d]/g, "");
  const telHref = () => "tel:+" + digits(CONTACT.phone);
  const waHref = () =>
    "https://wa.me/" + digits(CONTACT.whatsapp || CONTACT.phone) + "?text=" + encodeURIComponent(CONTACT.whatsappText);
  const ICON_CALL =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16 16 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>';
  const ICON_WA =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="wa-bubble" d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path class="wa-phone" d="M9.2 7.6h1.3l.8 2-1 .8a6 6 0 0 0 3.3 3.3l.8-1 2 .8v1.3a1 1 0 0 1-1.1 1A7.5 7.5 0 0 1 8.2 8.7a1 1 0 0 1 1-1.1z"/></svg>';
  const hasContact = () => digits(CONTACT.phone).length >= 8;

  // Floating buttons, bottom-right on every page. They live outside Framer's React tree,
  // so they can go in straight away.
  function floatingContact() {
    if (!hasContact() || document.querySelector(".vx-float")) return;
    const box = document.createElement("div");
    box.className = "vx-float";
    box.innerHTML =
      '<a class="vx-float-btn vx-float-call" href="' + telHref() + '" aria-label="Call Verdexo on ' + CONTACT.phone + '">' +
      ICON_CALL + '<span class="vx-float-tip">Call ' + CONTACT.phone + "</span></a>" +
      '<a class="vx-float-btn vx-float-wa" href="' + waHref() + '" target="_blank" rel="noopener" aria-label="Chat with Verdexo on WhatsApp">' +
      ICON_WA + '<span class="vx-float-tip">Chat on WhatsApp</span></a>';
    document.body.append(box);
    // On the contact page, step aside while the form is on screen so they never cover it.
    const io = new IntersectionObserver(
      (entries) => box.classList.toggle("vx-float-away", entries.some((e) => e.isIntersecting)),
      { rootMargin: "0px 0px -15% 0px" }
    );
    const watch = () => document.querySelectorAll("form:not([data-vx-watched])").forEach((f) => {
      f.dataset.vxWatched = "true";
      io.observe(f);
    });
    watch();
    new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
  }

  // Contact page: "Prefer to talk?" row with both options, just above the form.
  function contactOptions() {
    if (!hasContact()) return;
    const form = document.querySelector("form");
    if (!form || !ready(form) || document.querySelector(".vx-talk")) return;
    const row = document.createElement("div");
    row.className = "vx-talk";
    row.innerHTML =
      "<span>Prefer to talk?</span>" +
      '<a class="vx-talk-btn" href="' + telHref() + '">' + ICON_CALL + "Call " + CONTACT.phone + "</a>" +
      '<a class="vx-talk-btn vx-talk-wa" href="' + waHref() + '" target="_blank" rel="noopener">' + ICON_WA + "WhatsApp us</a>";
    row.style.maxWidth = form.getBoundingClientRect().width + "px";
    form.before(row);
  }

  // Kolkata office (the address on our Google Business Profile).
  const OFFICE = {
    address: "7, Grant Ln, Esplanade, Bow Barracks, Kolkata, West Bengal 700012",
    map: "https://share.google/WbLYNF1B6xNtk5aRm",
  };
  const ICON_PIN =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';

  // Fills the empty middle of the purple footer card with contact details.
  // The email and reply time are the ones the contact form already uses.
  function footerContact() {
    const follow = [...document.querySelectorAll("p")].find((p) => p.textContent.trim() === "Follow us on:");
    const card = follow && follow.closest('[data-framer-name="Content wrapper"]');
    if (!ready(card) || !ready(card.firstElementChild)) return;
    // Pages built from a saved copy of the footer already have the block; just add what's new.
    const existing = card.querySelector(".vx-footer-contact");
    if (existing) {
      if (!existing.querySelector(".vx-fc-addr"))
        existing.insertAdjacentHTML("beforeend",
          '<a class="vx-fc-mail vx-fc-addr" href="' + OFFICE.map + '" target="_blank" rel="noopener">' + ICON_PIN + OFFICE.address + "</a>");
      // Kept short so this card is no taller than the links card next to it.
      existing.querySelectorAll(".vx-fc-note, .vx-fc-places").forEach((el) => el.remove());
      return;
    }
    const block = document.createElement("div");
    block.className = "vx-footer-contact";
    block.innerHTML =
      '<span class="vx-fc-label">Get in touch</span>' +
      '<a class="vx-fc-mail" href="mailto:verdexoworks1@gmail.com">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>' +
      "verdexoworks1@gmail.com</a>" +
      (hasContact()
        ? '<a class="vx-fc-mail" href="' + telHref() + '">' + ICON_CALL + "Call " + CONTACT.phone + "</a>" +
          '<a class="vx-fc-mail vx-fc-wa" href="' + waHref() + '" target="_blank" rel="noopener">' + ICON_WA + "Chat on WhatsApp</a>"
        : "") +
      '<a class="vx-fc-mail vx-fc-addr" href="' + OFFICE.map + '" target="_blank" rel="noopener">' + ICON_PIN + OFFICE.address + "</a>" +
      "";
    card.firstElementChild.after(block);
  }

  // SEO clean-up: alt text for images index-*.js swaps in (they kept the template's
  // descriptions), labels for the screenshot links, the real Instagram profile, and
  // emptying the hidden template sections so search engines don't read their demo text.
  const ALT = {
    "visuals/why-billboard.jpg": "Blank billboard lit up against a city skyline at dusk",
    "visuals/process-call.jpg": "Office desk by a window overlooking a city skyline at night",
    "visuals/process-plan.jpg": "Content planning board with a YouTube logo in a video studio",
    "visuals/process-create.jpg": "Video editor cutting a short-form video in a dark studio",
    "visuals/process-results.jpg": "Phone showing local business listings in Google search results",
    "previews/verdexo.jpg": "Verdexo agency short-form video",
    "previews/get-found.jpg": "‘Let’s get you found’ AI avatar ad by Verdexo",
    "previews/prachi.jpg": "Personal brand reel for Prachi by Verdexo",
    "previews/billboard.jpg": "‘The billboard story’ AI avatar explainer video by Verdexo",
    "previews/immunitywize.jpg": "ImmunityWize brand story video by Verdexo",
    "previews/same.jpg": "‘Why they get the calls’ AI avatar ad by Verdexo",
    "brand/icon-round.png": "Verdexo logo",
    "about-studio.jpg": "Modern office overlooking a city skyline at night",
  };
  const INSTAGRAM = "https://www.instagram.com/verdexomedia/";
  const TEMPLATE_LEFTOVERS = ".framer-bd1vgh, .framer-21bdsa, .framer-ou0gup, a.__framer-badge";

  function seo() {
    document.querySelectorAll("img").forEach((img) => {
      const src = img.getAttribute("src") || "";
      const key = Object.keys(ALT).find((k) => src.endsWith("/" + k));
      if (key && img.alt !== ALT[key]) img.alt = ALT[key];
    });
    document.querySelectorAll("a.proof-shot:not([aria-label])").forEach((a) => {
      const img = a.querySelector("img");
      if (img) a.setAttribute("aria-label", "Open full screenshot: " + img.alt);
    });
    document.querySelectorAll('a[href="https://instagram.com"], a[href="https://instagram.com/"]').forEach((a) => {
      a.href = INSTAGRAM;
    });
    // "About" links in the menu and footer go to the About page, not the homepage section.
    document.querySelectorAll('a[href$="#about"]').forEach((a) => {
      if (a.getAttribute("href") !== "/about") a.setAttribute("href", "/about");
    });
    // "Services" links go to the Services page.
    document.querySelectorAll('a[href$="#services"]').forEach((a) => {
      if (a.getAttribute("href") !== "/services") a.setAttribute("href", "/services");
    });
    // Parts of these hydrate later than the rest of the page (the badge especially),
    // so each text node is cleared only once its own element has hydrated.
    document.querySelectorAll(TEMPLATE_LEFTOVERS).forEach((el) => {
      if (!ready(el)) return;
      el.setAttribute("aria-hidden", "true");
      if (el.matches("a")) el.removeAttribute("href");
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.textContent && ready(node.parentElement)) node.textContent = "";
      }
      el.querySelectorAll("img[alt]:not([alt=''])").forEach((img) => {
        if (ready(img)) img.alt = "";
      });
    });
  }

  // Contact form: index-*.js posts it to /contact.php and, when that succeeds, marks the
  // form with data-local-request-saved. Then hide the form and show a thank-you panel.
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function formThanks() {
    document.querySelectorAll('form[data-local-request-saved="true"]:not(.vx-form-done)').forEach((form) => {
      if (!ready(form)) return;
      const name = (form.elements["Name"]?.value || "").trim().split(/\s+/)[0];
      const email = (form.elements["Email Address"]?.value || "").trim();
      const first = name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
      const panel = document.createElement("div");
      panel.className = "vx-thanks";
      panel.setAttribute("role", "status");
      panel.setAttribute("tabindex", "-1");
      panel.innerHTML =
        '<span class="vx-thanks-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>' +
        "<h3>" + (first ? "Thanks, " + esc(first) + "! " : "Thanks! ") + "We’ve got your request.</h3>" +
        "<p>We’ll get back to you within one working day" + (email ? " at <strong>" + esc(email) + "</strong>" : "") + ".</p>" +
        '<p class="vx-thanks-small">Need us sooner? Email <a href="mailto:verdexoworks1@gmail.com">verdexoworks1@gmail.com</a></p>' +
        '<a class="vx-thanks-home" href="/">Back to homepage</a>';
      panel.style.maxWidth = form.getBoundingClientRect().width + "px";
      form.classList.add("vx-form-done");
      form.after(panel);
      panel.scrollIntoView({ behavior: "smooth", block: "center" });
      panel.focus({ preventScroll: true });
    });
  }

  // Framer's runtime writes its own titles, descriptions and robots tag on load (some
  // still from the template); set the ones we want for each page.
  const ROBOTS = "index, follow, max-image-preview:large";
  const HEADS = {
    "/": {
      title: "Google Ads, Video & AI Automation Agency | Verdexo",
      description:
        "Verdexo runs Google and Meta ads, makes reels and AI avatar videos, and sets up AI receptionists that turn your marketing into calls and bookings.",
      canonical: "https://verdexoventures.com/",
    },
    "/contact": {
      title: "Contact Verdexo | Book a Discovery Call",
      description:
        "Tell Verdexo what you need, from Google and Meta ads to short-form video and AI automation. Send an enquiry and we’ll reply within one working day.",
      canonical: "https://verdexoventures.com/contact",
    },
  };

  function setMeta(selector, attr, value) {
    document.querySelectorAll(selector).forEach((m) => {
      if (m.getAttribute(attr) !== value) m.setAttribute(attr, value);
    });
  }

  function head() {
    const path = location.pathname.replace(/\/index\.html$/, "/").replace(/(.)\/$/, "$1");
    const page = HEADS[path];
    if (!page) return;
    if (document.title !== page.title) document.title = page.title;
    setMeta('meta[name="robots"]', "content", ROBOTS);
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('meta[property="og:title"], meta[name="twitter:title"]', "content", page.title);
    setMeta('meta[property="og:description"], meta[name="twitter:description"]', "content", page.description);
    setMeta('meta[property="og:url"]', "content", page.canonical);
    setMeta('link[rel="canonical"]', "href", page.canonical);
  }

  // Contact page subtitle: Framer animates it letter by letter and it still says the
  // form only saves enquiries locally, so hide it and show the real text in its place.
  const CONTACT_SUB = "Tell us what you need and which services interest you. We’ll reply within one working day.";

  function contactSubtitle() {
    const old = [...document.querySelectorAll("p")].find((p) => p.textContent.includes("This local preview saves your enquiry"));
    const box = old && old.closest('[data-framer-component-type="RichTextContainer"]');
    if (!box || box.classList.contains("vx-hide") || !ready(box)) return;
    const copy = box.cloneNode(false);
    const p = document.createElement("p");
    p.className = old.className;
    p.setAttribute("style", old.getAttribute("style") || "");
    p.textContent = CONTACT_SUB;
    copy.append(p);
    box.classList.add("vx-hide");
    box.after(copy);
  }


  // Internal links. Only added inside blocks this script (or index-*.js) creates, never
  // inside Framer's React tree, so hydration is not affected.
  const svc = (slug) => "/services/" + slug;

  // Wraps the first match of each phrase in el's text in a link (once per element).
  function linkify(el, pairs) {
    if (!el || el.dataset.vxLinked) return;
    el.dataset.vxLinked = "true";
    pairs.forEach(([phrase, href]) => {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const i = node.textContent.indexOf(phrase);
        if (i < 0 || node.parentElement.closest("a")) continue;
        const after = node.splitText(i);
        after.splitText(phrase.length);
        const a = document.createElement("a");
        a.className = "vx-inline-link";
        a.href = href;
        a.textContent = phrase;
        after.replaceWith(a);
        break;
      }
    });
  }

  const STRIP = [
    ["Google & Meta ads", "performance-marketing"],
    ["SEO & GEO", "seo"],
    ["Social media marketing", "social-media-marketing"],
    ["Website development", "website-development"],
    ["Video editing", "video-editing"],
    ["Content writing", "content-writing"],
    ["AI chatbots", "ai-chatbots"],
    ["AI receptionist", "ai-customer-support"],
    ["WhatsApp automation", "whatsapp-automation"],
    ["CRM automation", "crm-automation"],
    ["Custom software", "custom-software"],
  ];

  function internalLinks() {
    linkify(document.querySelector(".vx-hero-sub"), [
      ["Google and Meta ads", svc("performance-marketing")],
      ["make videos people watch", svc("video-editing")],
      ["AI that replies to every lead", svc("ai-customer-support")],
    ]);
    const results = document.getElementById("verdexo-results");
    if (results && results.dataset.vxCopy)
      linkify(results.querySelector(".verdexo-intro"), [["Google Ads and Meta Ads", svc("performance-marketing")]]);
    const geo = document.querySelector("#ai-search .verdexo-intro");
    linkify(geo, [["GEO (generative engine optimisation)", svc("seo")]]);

    // Homepage About block: the capability list links to the matching services,
    // and a line points to the About page.
    const extra = document.querySelector(".verdexo-about-extra");
    if (extra && !extra.dataset.vxLinked) {
      extra.dataset.vxLinked = "true";
      const map = {
        "AI receptionists & agents": svc("ai-customer-support"),
        "Content & AI avatars": svc("video-editing"),
        "Ads, SEO & GEO": svc("performance-marketing"),
        "Websites & apps": svc("website-development"),
      };
      extra.querySelectorAll("li").forEach((li) => {
        const href = map[li.textContent.trim()];
        if (!href) return;
        const a = document.createElement("a");
        a.href = href;
        a.textContent = li.textContent.trim();
        li.textContent = "";
        li.append(a);
      });
      const p = extra.querySelector("p");
      if (p) {
        const more = document.createElement("a");
        more.className = "vx-inline-link vx-about-more";
        more.href = "/about";
        more.textContent = "Meet the team behind Verdexo →";
        p.after(more);
      }
    }

    // Homepage: a row of service links between "Our Services" and the AI search section.
    const ai = document.getElementById("ai-search");
    if (ai && !document.querySelector(".vx-svc-strip")) {
      const nav = document.createElement("nav");
      nav.className = "vx-svc-strip";
      nav.setAttribute("aria-label", "Our services");
      nav.innerHTML =
        "<p>Jump straight to a service</p><div>" +
        STRIP.map(([t, slug]) => '<a href="' + svc(slug) + '">' + t.replace("&", "&amp;") + "</a>").join("") +
        '</div><a class="vx-svc-all" href="/services">See all 15 services →</a>' +
        '<p class="vx-svc-where">Based in Kolkata · <a href="/digital-marketing-agency-kolkata">Digital marketing agency in Kolkata</a> · <a href="/locations">All locations</a></p>';
      ai.before(nav);
    }

    // Contact page: a short line under the form for people still deciding.
    const form = location.pathname.replace(/\/$/, "") === "/contact" && document.querySelector("form");
    if (form && ready(form) && !document.querySelector(".vx-contact-links")) {
      const p = document.createElement("p");
      p.className = "vx-contact-links";
      p.innerHTML =
        'Still deciding? Browse <a href="/services">all our services</a>, read how we run ' +
        '<a href="' + svc("performance-marketing") + '">Google and Meta ads</a>, ' +
        '<a href="' + svc("ai-customer-support") + '">AI receptionists</a> and ' +
        '<a href="' + svc("website-development") + '">websites</a>, or ' +
        '<a href="/about">meet the team</a> first.';
      p.style.maxWidth = form.getBoundingClientRect().width + "px";
      const panel = form.nextElementSibling && form.nextElementSibling.classList.contains("vx-thanks") ? form.nextElementSibling : form;
      panel.after(p);
      const office = document.createElement("div");
      office.className = "vx-office";
      office.style.maxWidth = p.style.maxWidth;
      office.innerHTML =
        '<span class="vx-office-ico">' + ICON_PIN + "</span><div><b>Visit our Kolkata office</b>" +
        "<address>" + OFFICE.address + "</address>" +
        '<a href="' + OFFICE.map + '" target="_blank" rel="noopener">Get directions on Google Maps →</a> · ' +
        '<a href="/digital-marketing-agency-kolkata">Digital marketing agency in Kolkata</a></div>';
      p.after(office);
    }
  }

  // Links like /#verdexo-results point at sections built after load, so the browser
  // can't jump to them by itself. Scroll there once the section exists.
  let hashDone = location.pathname !== "/" || !location.hash || location.hash.length < 2;
  function hashScroll() {
    if (hashDone) return;
    let el = null;
    try { el = document.querySelector(location.hash); } catch (e) { hashDone = true; return; }
    if (!el || !ready(el.parentElement)) return;
    hashDone = true;
    setTimeout(() => el.scrollIntoView({ block: "start" }), 400);
  }

  // Menu, footer and button links. Framer sends each of these to a section of the homepage
  // (that's how the template was set up), whatever the link's address says. So we handle
  // the click ourselves and go where the link should go.
  const NAV = {
    About: "/about",
    Services: "/services",
    Process: "/#process",
    Pricing: "/#pricing",
    "Who We Help": "/#testimonials",
    "Our Work": "/#our-work",
    Contact: "/contact",
    Locations: "/locations",
  };
  const NAV_AREAS = ".framer-1wdr2wx-container, .framer-1mfc41g-container";
  // Framer repeats button text for its hover animation ("AboutAbout").
  function label(a) {
    const t = a.textContent.replace(/\s+/g, " ").trim();
    const h = t.length / 2;
    return t.length % 2 === 0 && t.slice(0, h) === t.slice(h) ? t.slice(0, h) : t;
  }
  function destination(a) {
    const l = label(a);
    if (NAV[l] && a.closest(NAV_AREAS)) return NAV[l];
    const href = a.getAttribute("href") || "";
    return /case-studies/.test(href) ? "/#our-work" : href;
  }
  const samePath = (a, b) => (a.replace(/\/+$/, "") || "/") === (b.replace(/\/+$/, "") || "/");

  // The open menu's dropdown only exists while the menu is open.
  const menuOpen = () => !!document.querySelector('.framer-1wdr2wx-container [data-framer-name="Dropdown"]');
  function tapMenuButton() {
    const btn = document.querySelector(".framer-1wdr2wx-container nav .framer-rryuka");
    if (!btn) return false;
    // The menu button reacts to a tap (pointer down + up), not to a plain click.
    const r = btn.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, composed: true, button: 0, buttons: 1, pointerType: "mouse",
      isPrimary: true, pointerId: 1, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2 };
    btn.dispatchEvent(new PointerEvent("pointerdown", o));
    btn.dispatchEvent(new PointerEvent("pointerup", Object.assign({}, o, { buttons: 0 })));
    return true;
  }
  function closeMenu(then, tries = 3) {
    if (!menuOpen() || tries === 0) return then();
    tapMenuButton();
    setTimeout(() => closeMenu(then, tries - 1), 450);
  }

  // The Framer link to take over for this event, if any.
  function takeOver(e) {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || !/(^|\s)framer-/.test(a.className) || a.target === "_blank") return null;
    const url = new URL(destination(a), location.href);
    return url.origin === location.origin ? url : null;
  }
  // Framer navigates on the tap gesture (pointer down + up) and redraws the menu before a
  // click is fired, so stop the gesture from starting. The normal click then follows.
  // Listening on window (capture) runs before the design script's own handlers on document,
  // which scroll to Our Work without closing the menu.
  window.addEventListener(
    "pointerdown",
    (e) => {
      if (e.button === 0 && takeOver(e)) e.stopImmediatePropagation();
    },
    true
  );
  window.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = takeOver(e);
      if (!url) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!samePath(url.pathname, location.pathname)) {
        location.assign(url.pathname + url.search + url.hash);
        return;
      }
      // Same page: close the menu if it's open (checking it really closed), then scroll.
      closeMenu(() => {
        const target = url.hash.length > 1 && document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        else if (!url.hash) window.scrollTo({ top: 0, behavior: "smooth" });
        if (url.hash !== location.hash) history.pushState(null, "", url.hash || url.pathname);
      });
    },
    true
  );

  // Give the menu and footer links their real addresses too (for search engines and for
  // opening in a new tab), and tidy up the template's leftovers in the open menu.
  const MENU_WA = "https://wa.me/919830092595?text=" +
    encodeURIComponent("Hi Verdexo, I found you on your website and would like to know more.");
  function navLinks() {
    document.querySelectorAll(NAV_AREAS).forEach((area) => {
      area.querySelectorAll("a[href]").forEach((a) => {
        const dest = NAV[label(a)];
        if (dest && ready(a) && a.getAttribute("href") !== dest) a.setAttribute("href", dest);
      });
    });
    // Add "Locations" under "Other Pages", copying the Contact link so it looks the same.
    document.querySelectorAll(NAV_AREAS).forEach((area) => {
      const contact = [...area.querySelectorAll("a[href]")].find((a) => label(a) === "Contact" && ready(a));
      const item = contact && (contact.closest('[class*="-container"]') || contact);
      if (!item || !item.parentElement || item.parentElement.querySelector(".vx-loc-item")) return;
      const copy = item.cloneNode(true);
      copy.classList.add("vx-loc-item");
      const a = copy.matches("a") ? copy : copy.querySelector("a");
      a.setAttribute("href", "/locations");
      const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) if (walker.currentNode.textContent.trim() === "Contact") walker.currentNode.textContent = "Locations";
      item.after(copy);
    });
    // The open menu showed a stock template video; put a short Verdexo card in its place.
    const slot = document.querySelector(".framer-1wdr2wx-container .framer-1fc18iw-container");
    if (slot && ready(slot.parentElement) && !slot.querySelector(".vx-menu-card")) {
      slot.querySelectorAll("video").forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      const card = document.createElement("div");
      card.className = "vx-menu-card";
      card.innerHTML =
        '<span class="vx-mc-pill">Free discovery call</span>' +
        "<h3>Let’s turn your marketing into calls and bookings.</h3>" +
        "<p>Tell us where things stand and we’ll show you what we’d change first. We reply within one working day.</p>" +
        '<div class="vx-mc-stats"><span><b>34.5K</b>conversions from one Google Ads account</span>' +
        "<span><b>₹4.77</b>average cost per click</span></div>" +
        '<a class="vx-mc-btn" href="/contact">Book a discovery call</a>' +
        '<a class="vx-mc-btn vx-mc-wa" href="' + MENU_WA + '" target="_blank" rel="noopener">Chat on WhatsApp</a>';
      slot.append(card);
    }
  }

  function apply() {
    head();
    hero();
    proofBar();
    results();
    aiSearch();
    footerContact();
    replaceText();
    seo();
    formThanks();
    contactSubtitle();
    floatingContact();
    contactOptions();
    internalLinks();
    hashScroll();
    navLinks();
  }

  // setTimeout rather than requestAnimationFrame so the copy still applies
  // in tabs that load in the background, where animation frames are paused.
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(() => {
      queued = false;
      apply();
    });
  }
  // Apply straight away when Framer changes the page (observer callbacks run before the
  // browser draws), so visitors never see Framer's text first and the layout doesn't jump.
  let applying = false;
  new MutationObserver(() => {
    if (applying) return;
    applying = true;
    try {
      apply();
    } finally {
      applying = false;
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
  // Hydration doesn't change the DOM, so the observer won't notice it; keep checking
  // until the page has been visible for a while.
  const poll = setInterval(() => {
    if (document.visibilityState !== "visible") return;
    visibleMs += 300;
    schedule();
    if (visibleMs > 12000) clearInterval(poll);
  }, 300);
  apply();
})();
