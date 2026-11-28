// E2E on 390 px with Playwright. Needs a production build: `npm run build && npm test`.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PORT = 3217;
const BASE = `http://localhost:${PORT}`;
const built = existsSync(".next/BUILD_ID");
let server, browser;

before(async () => {
  if (!built) return;
  server = spawn("node", ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(`${BASE}/s0`)).ok) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  const { chromium } = require("playwright");
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  server?.kill();
});

async function page(url, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
  const p = await ctx.newPage();
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  return p;
}

const GUILT = ["gemist", "je moet", "achterstand", "streak"];

for (const dir of ["a", "b", "c"]) {
  test(`${dir}: Vandaag shows 3 options with budget effect, one primary button (AC1, AC2, AC8)`, { skip: !built && "no build" }, async () => {
    const p = await page(`/s0/${dir}/vandaag`);
    const radios = p.getByRole("radio");
    assert.equal(await radios.count(), 3);
    const labels = await radios.evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")));
    assert.match(labels[0], /Klimblok.*60 minuten/);
    assert.match(labels[1], /duurrit.*75 minuten/i);
    assert.match(labels[2], /Rustdag/);
    for (const zone of ["Z3 pittig", "Z2 duur", "Z1 rust"]) assert.ok(await p.getByText(zone).first().isVisible(), zone);
    assert.equal(await p.getByTestId("primary").count(), 1);
    assert.match(await p.getByTestId("status").innerText(), /binnen de band/);
    // Hero number: ≥ 34 px and tabular figures.
    const hero = await p.getByTestId("hero").evaluate((e) => ({ size: parseFloat(getComputedStyle(e).fontSize), num: getComputedStyle(e).fontVariantNumeric }));
    assert.ok(hero.size >= 34, `hero ${hero.size}`);
    assert.match(hero.num, /tabular-nums/);
    assert.match(labels[0], /Z3 pittig/);
    // Keyboard: one tab stop, arrows move the choice.
    assert.deepEqual(await radios.evaluateAll((els) => els.map((e) => e.tabIndex)), [0, -1, -1]);
    await radios.nth(0).focus();
    await p.keyboard.press("ArrowDown");
    assert.equal(await radios.nth(1).getAttribute("aria-checked"), "true");
    assert.equal(await p.evaluate(() => document.activeElement?.getAttribute("data-option")), "duurrit");
    await p.keyboard.press("Home");
    assert.equal(await radios.nth(0).getAttribute("aria-checked"), "true");
    // Choosing rest changes the button and the status: 2 taps to the core action.
    await radios.nth(2).click();
    assert.equal(await p.getByTestId("primary").innerText(), "Kies rustdag");
    assert.match(await p.getByTestId("status").innerText(), /nog ruimte/);
    // The primary button is visible without scrolling (sticky above the tab bar).
    assert.ok(await p.getByTestId("primary").isVisible());
    const box = await p.getByTestId("primary").boundingBox();
    assert.ok(box.y + box.height <= 844, "primary in viewport");
    // Tap targets ≥ 44 px.
    const small = await p.locator("main a, main button, nav a").evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 44).map((e) => e.textContent));
    assert.deepEqual(small, []);
    await p.context().close();
  });

  test(`${dir}: busy week drops the budget 20% to ~240, 2 options, warm copy (AC3)`, { skip: !built && "no build" }, async () => {
    const p = await page(`/s0/${dir}/vandaag?status=drukke-week`);
    assert.equal(await p.getByRole("radio").count(), 2);
    const text = (await p.locator("main").innerText()).toLowerCase();
    assert.ok(text.includes("~240"));
    assert.ok(text.includes("drukke week"));
    for (const w of GUILT) assert.ok(!text.includes(w), w);
    assert.match(await p.getByTestId("status").innerText(), /binnen de band/);
    await p.context().close();
  });

  test(`${dir}: Score shows ScoreDuo and 3 insights with "+6% in 8 weken" (AC4)`, { skip: !built && "no build" }, async () => {
    const p = await page(`/s0/${dir}/score`);
    assert.deepEqual(await p.getByTestId("score-number").allInnerTexts(), ["72", "58"]);
    assert.equal(await p.getByTestId("insight").count(), 3);
    assert.ok((await p.locator("main").innerText()).includes("+6% in 8 weken"));
    const num = await p.getByTestId("score-number").first().evaluate((e) => getComputedStyle(e).fontVariantNumeric);
    assert.match(num, /tabular-nums/);
    await p.context().close();
  });

  test(`${dir}: micro-interaction ≤ 300 ms, off with reduced motion (AC7)`, { skip: !built && "no build" }, async () => {
    const dur = async (p) => p.getByTestId("motif-projected").evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration) * 1000);
    const normal = await page(`/s0/${dir}/vandaag`);
    const ms = await dur(normal);
    assert.ok(ms > 0 && ms <= 300, `${ms} ms`);
    await normal.context().close();
    const reduced = await page(`/s0/${dir}/vandaag`, { reducedMotion: "reduce" });
    assert.equal(await dur(reduced), 0);
    await reduced.context().close();
  });

  test(`${dir}: dark mode switches the palette`, { skip: !built && "no build" }, async () => {
    const bg = async (scheme) => {
      const p = await page(`/s0/${dir}/vandaag`, { colorScheme: scheme });
      const c = await p.locator(`[data-dir="${dir}"]`).first().evaluate((e) => getComputedStyle(e).backgroundColor);
      await p.context().close();
      return c;
    };
    assert.notEqual(await bg("light"), await bg("dark"));
  });
}
