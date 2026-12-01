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
const skip = false;

test("a production build exists (run `npm run build` first)", () => {
  assert.ok(built, "no .next/BUILD_ID: the E2E tests need `npm run build`");
});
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

async function open(url, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
  const p = await ctx.newPage();
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  await p.getByTestId("hero").or(p.locator("main")).first().waitFor();
  return p;
}
const text = async (p) => (await p.locator("main").innerText()).toLowerCase();
const BANNED = ["gemist", "je moet", "achterstand", "streak", "uitgerust", "binnen", "vrij", "bereik", "trainingspunten", "check-in"];
const smallTargets = (p) =>
  p.locator("main a, main button, main summary, main [role=slider], nav a").evaluateAll((els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && (r.height < 44 || r.width < 44); }).map((e) => e.textContent || e.getAttribute("aria-label")),
  );

for (const dir of ["clubmakker", "rugnummer", "blauw-uur"]) {
  test(`${dir}: Vandaag 60 min shows Sweetspot 3×10 ★, profile, why, one primary button, 3 alternatives`, { skip }, async () => {
    const p = await open(`/s0/${dir}/vandaag?theme=light`);
    const hero = await p.getByTestId("hero").innerText();
    assert.match(hero, /sweetspot/i);
    assert.match(hero, /3×10/);
    assert.match(hero, /klimblok staat nog open/i);
    assert.equal(await p.getByTestId("primary").count(), 1);
    assert.equal(await p.getByTestId("primary").innerText(), "Stuur naar je toestel");
    assert.equal(await p.getByTestId("alternative").count(), 3);
    const t = await text(p);
    for (const w of ["vo2max", "duur", "herstel", "kasseien", "weekdoel", "240"]) assert.ok(t.includes(w), w);
    for (const w of BANNED) assert.ok(!new RegExp(`\\b${w}\\b`).test(t), `banned word: ${w}`);
    assert.equal(await p.getByTestId("duration").getAttribute("aria-valuetext"), "60 minuten");
    assert.deepEqual(await smallTargets(p), []);
    // "kassei" is explained one tap further
    assert.ok(!t.includes("1 kassei = 1 trainingspunt"));
    await p.getByRole("button", { name: /kassei/i }).click();
    assert.match(await p.locator("main").innerText(), /1 kassei = 1 trainingspunt/);
    await p.context().close();
  });

  test(`${dir}: slider on 30 min puts every option on 30 min; keyboard and −/+ change the duration`, { skip }, async () => {
    const p = await open(`/s0/${dir}/vandaag?min=30`);
    for (const a of await p.getByTestId("alternative").all()) assert.match((await a.getAttribute("aria-label")) ?? "", /Kies/);
    assert.match(await p.locator("main").innerText(), /iets anders, 30 min/i);
    assert.equal(await p.getByTestId("duration").getAttribute("aria-valuetext"), "30 minuten");
    assert.match(await p.getByTestId("hero").innerText(), /sweetspot/i);
    await p.getByRole("button", { name: "5 minuten korter" }).click();
    await p.getByRole("button", { name: "5 minuten korter" }).click();
    assert.equal(await p.getByTestId("duration").getAttribute("aria-valuetext"), "20 minuten");
    assert.match(await p.getByTestId("hero").innerText(), /past niet in 20 min/i);
    await p.getByTestId("duration").focus();
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.getByTestId("duration").getAttribute("aria-valuetext"), "25 minuten");
    await p.context().close();
  });

  test(`${dir}: tapping an alternative makes it the hero`, { skip }, async () => {
    const p = await open(`/s0/${dir}/vandaag`);
    await p.getByTestId("alternative").first().click();
    assert.match(await p.getByTestId("hero").innerText(), /vo2max/i);
    await p.context().close();
  });

  test(`${dir}: signature micro-interaction ≤ 300 ms, 0 ms with reduced motion`, { skip }, async () => {
    const probe = {
      clubmakker: (p) => p.getByTestId("preview").evaluate((e) => parseFloat(getComputedStyle(e).animationDuration) * 1000),
      rugnummer: (p) => p.locator(".rn-strip").first().evaluate((e) => parseFloat(getComputedStyle(e).transitionDuration) * 1000),
      "blauw-uur": (p) => p.locator(".bu-draw").first().evaluate((e) => parseFloat(getComputedStyle(e).animationDuration) * 1000),
    }[dir];
    const n = await open(`/s0/${dir}/vandaag`);
    const ms = await probe(n);
    assert.ok(ms > 0 && ms <= 300, `${ms} ms`);
    await n.context().close();
    const r = await open(`/s0/${dir}/vandaag`, { reducedMotion: "reduce" });
    assert.equal(await probe(r), 0);
    await r.context().close();
  });

  test(`${dir}: Week shows 7 days with Rust (no Vrij) and one "Pas je week aan"`, { skip }, async () => {
    const p = await open(`/s0/${dir}/week`);
    const t = await text(p);
    for (const n of ["8", "9", "10", "11", "12", "13", "14"]) assert.ok(t.includes(n), n);
    assert.ok(t.includes("rust"));
    for (const w of BANNED) assert.ok(!new RegExp(`\\b${w}\\b`).test(t), `banned word: ${w}`);
    assert.equal(await p.getByTestId("primary").innerText(), "Pas je week aan");
    assert.deepEqual(await smallTargets(p), []);
    await p.context().close();
  });

  test(`${dir}: Voortgang shows goal, training base 45 → 60, freshness chart and evaluation`, { skip }, async () => {
    const p = await open(`/s0/${dir}/voortgang`);
    const t = await text(p);
    for (const w of ["ronde van vlaanderen-cyclo", "za 3 april", "45", "doel 60", "conditiescore", "prestatie", "doelscore 95", "trainingsbasis (ctl)", "vermoeidheid (atl)", "frisheid (tsb)", "hoe evalueren we je conditie?", "248 w", "vermogenscurve", "langste rit 3u10", "oude kwaremont", "frisheid op 3 april"]) assert.ok(t.includes(w), w);
    assert.match(t, /25\s+(dagen|nog)|nog 25 dagen/, "25 days to go");
    assert.ok(!t.includes("+6%"), "no +6% cards");
    assert.equal(await p.getByTestId("fresh-band").count(), 1, "freshness band on the goal day");
    assert.equal(await p.getByTestId("goal-mark").count(), 1, "goal score as a line");
    for (const w of BANNED) assert.ok(!new RegExp(`\\b${w}\\b`).test(t), `banned word: ${w}`);
    assert.deepEqual(await smallTargets(p), []);
    await p.context().close();
  });

  test(`${dir}: dark and light differ; Blauw uur is dark by default`, { skip }, async () => {
    const bg = async (scheme) => {
      const p = await open(`/s0/${dir}/vandaag`, { colorScheme: scheme });
      const c = await p.locator(`[data-dir="${dir}"]`).first().evaluate((e) => getComputedStyle(e).backgroundColor);
      await p.context().close();
      return c;
    };
    const [l, d] = [await bg("light"), await bg("dark")];
    if (dir === "blauw-uur") assert.equal(l, d, "dark by default, also on a light system");
    else assert.notEqual(l, d);
    const p = await open(`/s0/${dir}/vandaag?theme=${dir === "blauw-uur" ? "light" : "dark"}`);
    const c = await p.locator(`[data-dir="${dir}"]`).first().evaluate((e) => getComputedStyle(e).backgroundColor);
    assert.notEqual(c, dir === "blauw-uur" ? d : l);
    await p.context().close();
  });
}

test("clubmakker: palette page shows B-original next to the adjusted palette", { skip }, async () => {
  const p = await open(`/s0/clubmakker/palet`);
  const sig = await p.locator('[data-palette="compare"]').evaluate((e) => getComputedStyle(e).getPropertyValue("--t-color-signature").trim());
  assert.equal(sig.toUpperCase(), "#B8400D");
  const own = await p.locator('[data-dir="clubmakker"]').first().evaluate((e) => getComputedStyle(e).getPropertyValue("--t-color-signature").trim());
  assert.equal(own.toUpperCase(), "#E4570A");
  assert.deepEqual(await smallTargets(p), []);
  assert.match(await p.locator("main").innerText(), /Bijgestuurd/);
  await p.context().close();
});
