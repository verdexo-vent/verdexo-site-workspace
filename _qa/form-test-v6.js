// v6 form test: hero prefill, validation, success, return home, every [data-plan] opens the sheet, nothing sent.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = {}; window.dataLayer = [];
  const sheet = document.getElementById("sheet");
  // hero: tick one need, then open
  const hero = document.querySelector("[data-hero-go]");
  if (hero) {
    document.querySelector('input[name=heroNeeds][value="Ads"]').click();
    hero.click(); await sleep(500);
    out.sheetOpen = sheet.open; out.formInSheet = !!sheet.querySelector("[data-pf-form]");
    out.prefilled = [...sheet.querySelectorAll("input[name=needs]:checked")].map((c) => c.value);
    out.openedOnStep2 = sheet.querySelector('[data-step="2"]').classList.contains("on");
    sheet.querySelector("[data-pf-back]").click(); await sleep(100);
    sheet.querySelectorAll("input[name=needs]").forEach((c) => { c.checked = false; });
    sheet.querySelector("[data-pf-next]").click(); await sleep(100);
    out.needsError = sheet.querySelector('[data-err="needs"]').textContent;
    sheet.querySelector('input[name=needs][value="AI receptionist"]').click();
    sheet.querySelector("[data-pf-next]").click(); await sleep(200);
    sheet.querySelector("[type=submit]").click(); await sleep(100);
    out.validation = [sheet.querySelector('[data-err="name"]').textContent, sheet.querySelector('[data-err="phone"]').textContent];
    sheet.querySelector("#pf-name").value = "Test Preview"; sheet.querySelector("#pf-phone").value = "+91 90000 00000";
    sheet.querySelector("[type=submit]").click(); await sleep(500);
    out.success = !sheet.querySelector(".ok").hidden; out.okHead = sheet.querySelector("[data-ok-h]").textContent;
    sheet.close(); await sleep(400);
    out.formBackHome = !!document.querySelector("[data-form-home] [data-pf-form]");
  }
  const bad = [];
  for (const b of document.querySelectorAll("[data-plan]")) { b.click(); await sleep(80); if (!sheet.open) bad.push(b.dataset.plan); sheet.close(); await sleep(60); }
  out.planButtons = document.querySelectorAll("[data-plan]").length; out.planFailures = bad;
  out.events = [...new Set(window.dataLayer.map((e) => e.event))];
  out.network = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => /formsubmit|lead\.php/.test(n));
  // ledger toggle and player
  const v = document.querySelector(".view"); if (v) { v.click(); await sleep(450); out.ledgerOpen = document.getElementById(v.getAttribute("aria-controls")).classList.contains("open"); }
  const rb = document.querySelector(".reel-btn"); if (rb) { rb.click(); await sleep(300); const p = document.getElementById("player"); out.player = { open: p.open, src: p.querySelector("video").getAttribute("src") }; p.close(); }
  return out;
})()
