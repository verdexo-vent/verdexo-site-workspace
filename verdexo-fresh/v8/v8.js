// Verdexo v8: tracking, header, menu, reveals, hero reel, results peek and viewer, reel theatre, growth-plan form.
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
// Only the live site sends leads. Everywhere else the form shows success and logs the lead.
const LIVE = /(^|\.)verdexoventures\.com$/.test(location.hostname);
const announce = (d) => { (window.dataLayer = window.dataLayer || []).push(d); if (!LIVE) console.debug("[dataLayer]", d); };
document.addEventListener("click", (e) => { const a = e.target.closest("[data-wa],[data-call]"); if (a) announce({ event: a.dataset.wa ? "whatsapp_click" : "call_click", where: a.dataset.wa || a.dataset.call }); });

// ---------- Header turns solid once the page moves ----------
const topBar = $("[data-top]");
const onScroll = () => topBar.classList.toggle("solid", scrollY > 10);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// ---------- Live status line with the visitor's time ----------
const clock = $("[data-clock]");
if (clock) {
  const tick = () => { const d = new Date(), h = d.getHours(); clock.textContent = `It's ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${h < 12 ? "am" : "pm"}. ${h >= 20 || h < 7 ? "Who answers your enquiries right now?" : "Your next customer is searching right now."}`; };
  tick(); setInterval(tick, 30000);
}

// ---------- Menu ----------
const burger = $("[data-burger]"), drawer = $("#drawer");
const setMenu = (open) => { drawer.hidden = !open; burger.setAttribute("aria-expanded", open); $("span", burger).textContent = open ? "Close" : "Menu"; $("use", burger).setAttribute("href", open ? "#i-x" : "#i-menu"); if (open) topBar.classList.add("solid"); else onScroll(); };
burger.addEventListener("click", () => setMenu(drawer.hidden));
$$("a", drawer).forEach((a) => a.addEventListener("click", () => setMenu(false)));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) { setMenu(false); burger.focus(); } });
addEventListener("resize", () => { if (innerWidth > 900 && !drawer.hidden) setMenu(false); });

// ---------- Reveal ----------
const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$("[data-in]").forEach((el) => (still ? el.classList.add("in") : seen.observe(el)));

// ---------- Dialog helpers ----------
let lastFocus = null;
const openDlg = (d) => { lastFocus = document.activeElement; root.classList.add("locked", "bar-hide"); d.showModal(); };
const whenClosed = (d, fn) => { d.addEventListener("close", () => { root.classList.remove("locked", "bar-hide"); fn?.(); lastFocus?.focus?.({ preventScroll: true }); }); d.addEventListener("click", (e) => { if (e.target === d) d.close(); }); };

// ---------- Hero reel: starts playing quietly once the page has loaded ----------
const screen = $("[data-screen]");
if (screen) {
  const v = $("[data-screen-video]", screen);
  if (!still) {
    const go = () => { v.src = v.dataset.src; v.play().then(() => screen.classList.add("live")).catch(() => {}); };
    addEventListener("load", () => setTimeout(go, 400), { once: true });
    new IntersectionObserver(([e]) => { if (v.src) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(screen);
  }
}

// ---------- Results: the screenshot follows the cursor; click opens it full size ----------
const peek = $("[data-peek]"), shotbox = $("#shotbox");
const cells = $$("[data-shot]");
if (peek && fine && !still) {
  const pimg = $("img", peek);
  let raf = 0, tx = 0, ty = 0;
  cells.forEach((c) => {
    c.addEventListener("mouseenter", () => { pimg.src = c.dataset.img; pimg.height = c.dataset.h; peek.classList.add("on"); });
    c.addEventListener("mouseleave", () => peek.classList.remove("on"));
    c.addEventListener("mousemove", (e) => {
      tx = e.clientX + 24; ty = e.clientY + 24;
      if (tx + 440 > innerWidth) tx = e.clientX - 444;
      const ph = peek.offsetHeight || 300; if (ty + ph > innerHeight - 12) ty = innerHeight - ph - 12;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { peek.style.setProperty("--x", tx + "px"); peek.style.setProperty("--y", ty + "px"); });
    });
  });
  addEventListener("scroll", () => peek.classList.remove("on"), { passive: true });
}
if (shotbox) {
  cells.forEach((c) => c.addEventListener("click", () => {
    peek?.classList.remove("on");
    const img = $("[data-shot-img]", shotbox);
    img.src = c.dataset.img; img.alt = c.dataset.alt; img.height = c.dataset.h;
    $("[data-shot-t]", shotbox).textContent = "From the client's dashboard. Name hidden.";
    $("[data-shot-num]", shotbox).textContent = c.dataset.num;
    $("[data-shot-what]", shotbox).textContent = c.dataset.what;
    $("[data-shot-about]", shotbox).textContent = c.dataset.about;
    openDlg(shotbox); announce({ event: "result_open", where: c.dataset.num });
  }));
  whenClosed(shotbox);
  $("[data-shot-x]", shotbox).addEventListener("click", () => shotbox.close());
}

// ---------- Reel theatre: pick one, press play ----------
const theatre = $("[data-theatre]");
if (theatre) {
  const stage = $("[data-stage]", theatre), tv = $("[data-tv]", stage), poster = $("[data-poster]", stage), amb = $("[data-amb]", stage), playBtn = $("[data-play]", stage);
  const picks = $$("[data-pick]", theatre);
  let cur = 0;
  const select = (i, play) => {
    cur = i; const p = picks[i];
    picks.forEach((x, k) => x.toggleAttribute("aria-current", k === i) || x.setAttribute("aria-current", k === i ? "true" : "false"));
    picks.forEach((x, k) => x.setAttribute("aria-current", k === i ? "true" : "false"));
    tv.pause(); tv.removeAttribute("src"); stage.classList.remove("playing");
    poster.src = amb.src = `/media/webp/reel-${p.dataset.file}.webp`;
    $("[data-now]", stage).textContent = p.dataset.title;
    $("[data-now-len]", stage).textContent = `${p.dataset.label} · ${p.dataset.len}`;
    playBtn.setAttribute("aria-label", `Play ${p.dataset.title}`);
    if (play) start();
  };
  const start = () => {
    const p = picks[cur];
    tv.src = p.dataset.src; tv.muted = false;
    tv.play().then(() => stage.classList.add("playing")).catch(() => { tv.muted = true; tv.play().then(() => stage.classList.add("playing")).catch(() => {}); });
    announce({ event: "reel_play", reel: p.dataset.file });
  };
  picks.forEach((p, i) => p.addEventListener("click", () => select(i, true)));
  playBtn.addEventListener("click", start);
  tv.addEventListener("ended", () => select((cur + 1) % picks.length, true));
  new IntersectionObserver(([e]) => { if (!e.isIntersecting && !tv.paused) tv.pause(); }).observe(stage);
  $$("[data-reel-open]").forEach((b) => b.addEventListener("click", () => { $("#work").scrollIntoView({ behavior: still ? "auto" : "smooth" }); select(+b.dataset.reelOpen, true); }));
}

// ---------- Growth-plan form: one form, at home in the page or moved into the sheet ----------
const pf = $("[data-pf]");
if (pf) {
  const form = $("[data-form]", pf), home = $("[data-home]"), sheet = $("#sheet"), slot = $("[data-slot]", sheet);
  const steps = $$(".step", form), track = $("[data-track]", pf), count = $("[data-count]", pf);
  let source = "final", step = 1;
  const setErr = (k, t) => { const p = $(`[data-err="${k}"]`, form); p.textContent = t; p.closest(".field")?.classList.toggle("bad", !!t); };
  const go = (n, focus = true) => {
    step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n - 1));
    track.classList.toggle("two", n === 2); count.textContent = `Step ${n} of 2`;
    if (focus) setTimeout(() => $(n === 2 ? "#pf-name" : "input[name=needs]", form)?.focus({ preventScroll: true }), 30);
    announce({ event: "form_step", step: n, where: source });
  };
  $("[data-next]", form).addEventListener("click", () => { if (!$("input[name=needs]:checked", form)) { setErr("needs", "Pick at least one, or the closest match."); return; } setErr("needs", ""); go(2); });
  $("[data-back]", form).addEventListener("click", () => go(1));
  $$("input[name=needs]", form).forEach((c) => c.addEventListener("change", () => setErr("needs", "")));
  $("#pf-name").addEventListener("input", () => setErr("name", ""));
  $("#pf-phone").addEventListener("input", () => setErr("phone", ""));
  form.addEventListener("keydown", (e) => { if (e.key === "Enter" && step === 1 && e.target.tagName !== "BUTTON") { e.preventDefault(); $("[data-next]", form).click(); } });

  // Same lead shape as the landing page, so it lands in the same inbox and the same /leads/ list
  const FORM_ID = "a566b2b102e559919d6cba261587a8e0";
  async function sendLead(d) {
    const q = new URLSearchParams(location.search), page = `${location.origin}${location.pathname}#${source}`;
    const mail = {
      _subject: `New lead: ${d.name}${d.business ? ` (${d.business})` : ""} - free growth plan (website)`, _template: "table", _captcha: "false",
      "Name": d.name, "Phone / WhatsApp": d.phone,
      ...(d.business && { "Business or website": d.business }), ...(d.needs && { "Wants help with": d.needs }), ...(d.plan && { "Plan they asked about": d.plan }),
      "Form": `Free growth plan (main site, ${source})`, "Submitted (IST)": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), "Page": page,
    };
    const rec = { name: d.name, phone: d.phone, business: d.business || "", needs: [d.needs, d.plan && `Plan: ${d.plan}`].filter(Boolean).join(", "), form: "lead-form", page };
    for (const k of ["gclid", "gbraid", "wbraid", "fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) if (q.get(k)) mail[k] = rec[k] = q.get(k);
    if (!LIVE) { console.info("[preview] lead not sent:", rec); return true; }
    const post = async (url, body, ok) => { try { const r = await fetch(url, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) }); return ok(r, await r.json().catch(() => ({}))); } catch { return false; } };
    const [a, b] = await Promise.all([
      post(`https://formsubmit.co/ajax/${FORM_ID}`, mail, (r, j) => r.ok && String(j.success) !== "false"),
      post("/lead.php", rec, (r, j) => r.ok && j.ok === true),
    ]);
    return a || b;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const d = { name: String(fd.get("name") || "").trim(), phone: String(fd.get("phone") || "").trim(), business: String(fd.get("business") || "").trim(), needs: fd.getAll("needs").join(", "), plan: String(fd.get("plan") || "") };
    let bad = null;
    if (!d.name) { setErr("name", "Please add your name."); bad ||= $("#pf-name"); }
    if (d.phone.replace(/\D/g, "").length < 8) { setErr("phone", "Please add a phone or WhatsApp number we can reach."); bad ||= $("#pf-phone"); }
    if (bad) { bad.focus(); return; }
    const bot = !!fd.get("company_website"), btn = $("[type=submit]", form), fail = $(".fail", form);
    if (btn.disabled) return;
    btn.disabled = true; fail.hidden = true;
    const sent = bot || await sendLead(d);
    btn.disabled = false;
    if (!sent) { fail.hidden = false; announce({ event: "lead_send_failed", where: source }); return; }
    pf.classList.add("done"); $(".done-box", pf).hidden = false;
    const h = $("[data-done-h]", pf); h.textContent = `Thanks, ${d.name.split(/\s+/)[0]}. You're in.`; h.focus({ preventScroll: true });
    if (!bot) announce({ event: "form_submit", where: source, lead_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) });
  });
  const openPlan = (where, plan = "") => {
    source = where; $("input[name=plan]", form).value = plan;
    announce({ event: "cta_click", where }); announce({ event: "form_open", where });
    if (typeof sheet.showModal !== "function") { home.scrollIntoView({ block: "center" }); return; }
    slot.append(pf); openDlg(sheet); if (!pf.classList.contains("done")) go(step);
  };
  whenClosed(sheet, () => home.append(pf));
  $("[data-sheet-x]", sheet).addEventListener("click", () => sheet.close());
  $$("[data-plan]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openPlan(b.dataset.plan, b.dataset.planPick || ""); }));
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { announce({ event: "form_view", where: "final" }); o.disconnect(); } }, { threshold: 0.5 }).observe(home);
  new IntersectionObserver(([e]) => { if (!sheet.open) root.classList.toggle("bar-hide", e.isIntersecting); }, { threshold: 0.1 }).observe(home);
}
