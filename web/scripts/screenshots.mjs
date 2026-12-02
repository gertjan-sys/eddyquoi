// Screenshot loop (eddy-merk design.md §5): every S0 round-4 screen at 390 px, light + dark.
// Usage: npm run build && node scripts/screenshots.mjs <outDir> [scale] [dir,dir…]
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const out = path.resolve(process.argv[2] ?? "screenshots");
const scale = Number(process.argv[3] ?? 1);
const only = process.argv[4]?.split(",");
const PORT = 3219;
const BASE = `http://localhost:${PORT}`;
mkdirSync(out, { recursive: true });

const server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
for (let i = 0; i < 60; i++) {
  try {
    if ((await fetch(`${BASE}/s0`)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}
const { chromium } = require("playwright");
const browser = await chromium.launch();
const shots = [];
for (const dir of ["clubmakker", "blauw-uur", "kalender", "zacht"].filter((d) => !only || only.includes(d)))
  for (const [name, url] of [["vandaag-60", "vandaag"], ["vandaag-30", "vandaag?min=30"], ["week", "week"], ["voortgang", "voortgang"], ["plan", "plan"]])
    for (const theme of ["light", "dark"]) shots.push({ dir, name, url, theme });
for (const s of shots) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: scale, colorScheme: s.theme });
  const p = await ctx.newPage();
  const sep = s.url.includes("?") ? "&" : "?";
  await p.addInitScript(() => { try { localStorage.setItem("eddy-s0-bu-hint", "seen"); } catch {} });
  await p.goto(`${BASE}/s0/${s.dir}/${s.url}${sep}theme=${s.theme}`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(450);
  // Full-page capture: grow the viewport to the page height so the fixed tab bar sits at the bottom, as on a phone.
  const h = await p.evaluate(() => document.documentElement.scrollHeight);
  await p.setViewportSize({ width: 390, height: Math.max(844, h) });
  await p.waitForTimeout(100);
  await p.screenshot({ path: path.join(out, `${s.dir}-${s.name}-${s.theme}.png`), fullPage: true });
  await ctx.close();
}
await browser.close();
server.kill();
console.log(`screenshots: ${shots.length} in ${out}`);
