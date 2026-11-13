(async () => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const out = {};
  window.dataLayer = [];
  document.querySelector('.hero [data-plan="hero"]').click(); await sleep(500);
  const dlg = document.getElementById("pf-dialog");
  out.dialogOpen = dlg.open; out.formInDialog = !!dlg.querySelector("[data-pf-form]");
  dlg.querySelector("[data-pf-next]").click(); await sleep(200);
  out.needsError = dlg.querySelector('[data-err="needs"]').textContent;
  dlg.querySelector('input[name=needs][value="Ads"]').click();
  dlg.querySelector("[data-pf-next]").click(); await sleep(300);
  out.onStep2 = dlg.querySelectorAll(".pf-step-body")[1].classList.contains("on");
  dlg.querySelector("[type=submit]").click(); await sleep(200);
  out.validation = [dlg.querySelector('[data-err="name"]').textContent, dlg.querySelector('[data-err="phone"]').textContent];
  dlg.querySelector("#pf-name").value = "Test Preview"; dlg.querySelector("#pf-phone").value = "+91 90000 00000";
  dlg.querySelector("[type=submit]").click(); await sleep(600);
  out.success = !dlg.querySelector(".pf-ok").hidden; out.okHead = dlg.querySelector("[data-pf-ok-h]").textContent;
  out.events = window.dataLayer.map(e => e.event + (e.where ? ":" + e.where : ""));
  dlg.close(); await sleep(300);
  out.formBackHome = !!document.querySelector("[data-form-home] [data-pf-form]");
  return out;
})()
