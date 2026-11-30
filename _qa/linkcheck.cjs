// Checks every internal href/src/srcset in verdexo-fresh/site resolves to a file.
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..", "verdexo-fresh", "site"); const bad = {}; let pages = 0;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []);
const exists = (u) => { u = decodeURI(u.split("#")[0].split("?")[0]); if (!u || u === "/") return true; const p = path.join(R, u); return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html"))); };
const external = ["/privacy", "/landing-page", "/lead.php", "/contact.php", "/lp-chat.php", "/leads/"];
const add = (u, f) => (bad[u] = bad[u] || []).push(path.relative(R, f));
for (const f of walk(R)) {
  pages++; const h = fs.readFileSync(f, "utf8");
  for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { const u = m[1]; if (external.some((x) => u.startsWith(x))) continue; if (!exists(u)) add(u, f); }
  for (const m of h.matchAll(/srcset="([^"]*)"/g)) for (const part of m[1].split(",")) { const u = part.trim().split(" ")[0]; if (!exists(u)) add(u, f); }
}
console.log("pages", pages); for (const [k, v] of Object.entries(bad)) console.log("BROKEN", k, v.length, v[0]);
