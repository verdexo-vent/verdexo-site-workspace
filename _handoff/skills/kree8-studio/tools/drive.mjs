// Real-time headless Chrome over CDP. Usage: STEPS='[...]' node drive.mjs URL OUTDIR [W H PORT]
// Steps: {js, as} evaluate (await) and store; {wait}; {shot}; {full: name} full-page screenshot.
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
const CH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [url, outDir, w = "1440", h = "900", port = "9333"] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const proc = spawn(CH, ["--headless=new", "--hide-scrollbars", "--mute-audio", `--window-size=${w},${h}`, `--remote-debugging-port=${port}`, `--user-data-dir=/private/tmp/claude-501/cdp-${port}`, "--autoplay-policy=no-user-gesture-required", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 60; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const p = l.find((x) => x.type === "page"); if (p) { ws = new WebSocket(p.webSocketDebuggerUrl); break; } } catch {} await sleep(250); }
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true, timeout: 60000 }); return r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value; };
const shot = async (name, full) => {
  const p = { format: "jpeg", quality: 80 };
  if (full) { const m = await ev("({w: document.documentElement.scrollWidth, h: Math.min(document.documentElement.scrollHeight, 16000)})"); p.clip = { x: 0, y: 0, width: m.w, height: m.h, scale: 1 }; p.captureBeyondViewport = true; }
  const r = await send("Page.captureScreenshot", p); writeFileSync(`${outDir}/${name}.jpg`, Buffer.from(r.result.data, "base64"));
};
await send("Page.enable"); await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 600 });
if (+w < 600) await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1" });
await send("Page.navigate", { url }); await sleep(+process.env.LOAD || 6000);
const steps = process.env.STEPS_FILE ? JSON.parse(readFileSync(process.env.STEPS_FILE, "utf8")) : JSON.parse(process.env.STEPS || "[]");
const out = {};
for (const s of steps) {
  if (s.file) out[s.as] = await ev(readFileSync(s.file, "utf8"));
  if (s.js) out[s.as ?? "r" + Object.keys(out).length] = await ev(s.js);
  if (s.wait) await sleep(s.wait);
  if (s.shot) await shot(s.shot);
  if (s.full) await shot(s.full, true);
}
writeFileSync(`${outDir}/result.json`, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out).slice(0, +process.env.PRINT || 4000));
ws.close(); proc.kill();
