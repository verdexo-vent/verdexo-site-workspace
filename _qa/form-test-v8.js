// v8 test: form via sheet, every [data-plan], result viewer, reel theatre, nothing sent.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = {}; window.dataLayer = [];
  const sheet = document.getElementById("sheet");
  document.querySelector("[data-plan]").click(); await sleep(300);
  out.sheetOpen = sheet.open; out.formInSheet = !!sheet.querySelector("[data-form]");
  sheet.querySelector("[data-next]").click(); await sleep(80);
  out.needsError = sheet.querySelector('[data-err="needs"]').textContent;
  sheet.querySelector('input[name=needs][value="Ads"]').click();
  sheet.querySelector("[data-next]").click(); await sleep(120);
  sheet.querySelector("[type=submit]").click(); await sleep(80);
  out.validation = [sheet.querySelector('[data-err="name"]').textContent, sheet.querySelector('[data-err="phone"]').textContent];
  sheet.querySelector("#pf-name").value = "Test Preview"; sheet.querySelector("#pf-phone").value = "+91 90000 00000";
  sheet.querySelector("[type=submit]").click(); await sleep(400);
  out.success = !sheet.querySelector(".done-box").hidden; out.doneHead = sheet.querySelector("[data-done-h]").textContent;
  sheet.close(); await sleep(200);
  out.formBackHome = !!document.querySelector("[data-home] [data-form]");
  const bad = [];
  for (const b of document.querySelectorAll("[data-plan]")) { b.click(); await sleep(60); if (!sheet.open) bad.push(b.dataset.plan); sheet.close(); await sleep(40); }
  out.planButtons = document.querySelectorAll("[data-plan]").length; out.planFailures = bad;
  const cell = document.querySelectorAll("[data-shot]")[4];
  if (cell) { cell.click(); await sleep(300); const s = document.getElementById("shotbox"); out.shot = { open: s.open, num: s.querySelector("[data-shot-num]").textContent, img: s.querySelector("[data-shot-img]").getAttribute("src") }; s.close(); }
  const pick = document.querySelectorAll("[data-pick]")[1];
  if (pick) { pick.click(); await sleep(400); out.theatre = { title: document.querySelector("[data-now]").textContent, src: document.querySelector("[data-tv]").getAttribute("src"), current: pick.getAttribute("aria-current") }; document.querySelector("[data-tv]").pause(); }
  out.events = [...new Set(window.dataLayer.map((e) => e.event))];
  out.leadRequests = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => /formsubmit|lead\.php/.test(n));
  return out;
})()
