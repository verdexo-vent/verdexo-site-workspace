// v7 form test: validation, success, return home, every [data-plan] opens the dialog, tabs, table, player, nothing sent.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = {}; window.dataLayer = [];
  const dlg = document.getElementById("dialog");
  out.videoRequestsAtLoad = performance.getEntriesByType("resource").filter((e) => /\.mp4/.test(e.name)).length;
  const first = document.querySelector("[data-plan]");
  first.click(); await sleep(300);
  out.dialogOpen = dlg.open; out.formInDialog = !!dlg.querySelector("[data-form]");
  dlg.querySelector("[data-next]").click(); await sleep(80);
  out.needsError = dlg.querySelector('[data-err="needs"]').textContent;
  dlg.querySelector('input[name=needs][value="Ads"]').click();
  dlg.querySelector("[data-next]").click(); await sleep(120);
  dlg.querySelector("[type=submit]").click(); await sleep(80);
  out.validation = [dlg.querySelector('[data-err="name"]').textContent, dlg.querySelector('[data-err="phone"]').textContent];
  dlg.querySelector("#pf-name").value = "Test Preview"; dlg.querySelector("#pf-phone").value = "+91 90000 00000";
  dlg.querySelector("[type=submit]").click(); await sleep(400);
  out.success = !dlg.querySelector(".ok").hidden; out.okHead = dlg.querySelector("[data-ok-h]").textContent;
  dlg.close(); await sleep(200);
  out.formBackHome = !!document.querySelector("[data-home] [data-form]");
  const bad = [];
  for (const b of document.querySelectorAll("[data-plan]")) { b.click(); await sleep(60); if (!dlg.open) bad.push(b.dataset.plan); dlg.close(); await sleep(40); }
  out.planButtons = document.querySelectorAll("[data-plan]").length; out.planFailures = bad;
  const tabs = document.querySelectorAll('[role="tab"]');
  if (tabs.length) { tabs[2].click(); await sleep(250); out.tab3 = { panel: !document.getElementById("panel-2").hidden, img: document.querySelectorAll("[data-shots] img")[2].classList.contains("on"), cap: document.querySelector("[data-cap]").textContent }; }
  const all = document.querySelector("[data-toggle-all]");
  if (all) { all.click(); await sleep(100); const v = document.querySelector(".view"); v.click(); await sleep(100); out.table = { open: !document.getElementById("all-results").hidden, rowOpen: !document.getElementById(v.getAttribute("aria-controls")).hidden }; }
  const rb = document.querySelector(".reel-btn");
  if (rb) { rb.click(); await sleep(250); const p = document.getElementById("player"); out.player = { open: p.open, src: p.querySelector("video").getAttribute("src") }; p.close(); }
  out.events = [...new Set(window.dataLayer.map((e) => e.event))];
  out.leadRequests = performance.getEntriesByType("resource").map((e) => e.name).filter((n) => /formsubmit|lead\.php/.test(n));
  return out;
})()
