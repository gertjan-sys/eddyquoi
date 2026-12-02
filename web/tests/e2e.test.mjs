// E2E on 390 px with Playwright. Needs a production build: `npm run build && npm test`.
// One contract for all four concepts (spec docs/specs/S0-stijlrichtingen-r4.md): same test ids, same sample data.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const PORT = 3217;
const BASE = `http://localhost:${PORT}`;
const built = existsSync(".next/BUILD_ID");
const DIRS = ["clubmakker", "blauw-uur", "kalender", "zacht"];
// Where each concept's signature micro-interaction lives (r4 §3, brief point 4).
const SIGNATURE_URL = { clubmakker: "vandaag", "blauw-uur": "vandaag", kalender: "voortgang", zacht: "vandaag" };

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
  await p.locator("main").first().waitFor();
  await p.waitForTimeout(50);
  return p;
}
const text = async (p) => (await p.locator("main").innerText()).toLowerCase();
// "uitgerust" is allowed since D1 (r4 §1). "klimblok staat nog open", "langer dan 2 uur" and the "stappen" fold are gone (r4 §2.1).
const BANNED = ["gemist", "je moet", "achterstand", "streak", "binnen", "vrij", "bereik", "trainingspunten", "check-in", "klimblok staat nog open", "langer dan 2 uur", "conditiescore", "gefaald"];
const noBanned = (t) => {
  for (const w of BANNED) assert.ok(!new RegExp(`\\b${w}\\b`).test(t), `banned word: ${w}`);
};
const smallTargets = (p) =>
  p.locator("main a, main button, main summary, main [role=slider], nav a").evaluateAll((els) =>
    els
      .filter((e) => {
        const r = e.getBoundingClientRect();
        if (r.height === 0 || e.closest(".sr-only")) return false;
        // Charts and profiles are large drag/tap surfaces; buttons and links must be ≥ 44 px both ways.
        return r.height < 44 || r.width < 44;
      })
      .map((e) => e.getAttribute("aria-label") || e.textContent),
  );
const valueText = (p) => p.getByTestId("duration").first().getAttribute("aria-valuetext");

for (const dir of DIRS) {
  test(`${dir}: Vandaag 60 min: Sweetspot 3×10 ★, profile, "Waarom vandaag?" in 2 lines, one primary button, 3 alternatives, week goal`, async () => {
    const p = await open(`/s0/${dir}/vandaag?theme=light`);
    const hero = await p.getByTestId("hero").innerText();
    assert.match(hero, /sweetspot/i);
    assert.match(hero, /3×10/);
    const why = await p.getByTestId("why").innerText();
    assert.match(why, /Waarom vandaag\?/);
    assert.match(why, /Je bent uitgerust/);
    assert.match(why, /Kwaremont/);
    assert.equal(await p.getByTestId("primary").count(), 1);
    assert.equal((await p.getByTestId("primary").innerText()).trim(), "Stuur naar je toestel");
    assert.equal(await p.getByTestId("alternative").count(), 3);
    const t = await text(p);
    for (const w of ["vo2max", "duur", "herstel", "rust", "kasseien", "weekdoel", "240"]) assert.ok(t.includes(w), w);
    noBanned(t);
    assert.equal(await valueText(p), "60 minuten");
    assert.equal(await p.getByText(/^stappen$/i).count(), 0, "no Stappen fold");
    assert.deepEqual(await smallTargets(p), []);
    // "kassei" is explained one tap further
    assert.ok(!t.includes("1 kassei = 1 trainingspunt"));
    await p.getByRole("button", { name: /kassei/i }).first().click();
    assert.match(await p.locator("main").innerText(), /1 kassei = 1 trainingspunt/);
    await p.context().close();
  });

  test(`${dir}: tap a block in the profile shows "Blok i van n · min · W · type" with the zone`, async () => {
    const p = await open(`/s0/${dir}/vandaag`);
    const prof = p.getByTestId("profile").first();
    await prof.scrollIntoViewIfNeeded();
    const box = await prof.boundingBox();
    // the second block of Sweetspot 3×10 (warm-up 14 of 60 min) sits at ~30% of the time axis
    const horizontal = box.width >= box.height;
    await p.mouse.click(horizontal ? box.x + box.width * 0.3 : box.x + box.width / 2, horizontal ? box.y + box.height / 2 : box.y + box.height * 0.3);
    const strip = await p.getByTestId("block-strip").first().locator("p").first().innerText(); // visible line only, not the VoiceOver list
    assert.match(strip, /Blok 2 van 7 · 10 min · 220–235 W · sweetspot/);
    assert.match(strip, /Z4/);
    // keyboard walks through the blocks
    await prof.focus();
    await p.keyboard.press("ArrowRight");
    assert.match(await prof.getAttribute("aria-valuetext"), /Blok 3 van 7/);
    await p.context().close();
  });

  test(`${dir}: duration is one value: +/−, keyboard and long press; 30 min puts every option on 30 min`, async () => {
    const p = await open(`/s0/${dir}/vandaag?min=30`);
    assert.equal(await valueText(p), "30 minuten");
    assert.match(await p.getByTestId("hero").innerText(), /sweetspot/i);
    await p.getByTestId("shorter").first().click();
    await p.getByTestId("shorter").first().click();
    assert.equal(await valueText(p), "20 minuten");
    assert.match(await p.getByTestId("why").innerText(), /past niet in 20 min/i);
    await p.getByTestId("duration").first().focus();
    await p.keyboard.press("ArrowRight");
    assert.equal(await valueText(p), "25 minuten");
    // long press: 60 → well past 2 hours without 30 taps
    const b = await p.getByTestId("longer").first().boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await p.mouse.down();
    await p.waitForTimeout(2200);
    await p.mouse.up();
    const m = Number((await valueText(p)).split(" ")[0]);
    assert.ok(m > 120, `long press reached ${m} min`);
    await p.context().close();
  });

  test(`${dir}: above 120 min only Duur and Lange rit; steps of 15 min`, async () => {
    const p = await open(`/s0/${dir}/vandaag?min=150`);
    assert.match(await p.getByTestId("hero").innerText(), /lange rit/i);
    assert.equal(await p.getByTestId("alternative").count(), 1);
    await p.getByTestId("longer").first().click();
    assert.equal(await valueText(p), "165 minuten");
    await p.context().close();
  });

  test(`${dir}: tapping an alternative makes it the hero`, async () => {
    const p = await open(`/s0/${dir}/vandaag`);
    await p.getByTestId("alternative").first().click();
    assert.match(await p.getByTestId("hero").innerText(), /vo2max/i);
    await p.context().close();
  });

  test(`${dir}: signature micro-interaction ≤ 300 ms, 0 ms with reduced motion`, async () => {
    const probe = (p) =>
      p.locator("[data-signature]").first().evaluate((e) => {
        const s = getComputedStyle(e);
        const ms = (v) => Math.max(...v.split(",").map((x) => parseFloat(x) * (x.trim().endsWith("ms") ? 1 : 1000)));
        return Math.max(ms(s.animationDuration), ms(s.transitionDuration));
      });
    const url = `/s0/${dir}/${SIGNATURE_URL[dir]}`;
    const n = await open(url);
    const ms = await probe(n);
    assert.ok(ms > 0 && ms <= 300, `${ms} ms`);
    await n.context().close();
    const r = await open(url, { reducedMotion: "reduce" });
    assert.equal(await probe(r), 0);
    await r.context().close();
  });

  test(`${dir}: Week: blocks to the goal, 7 days with Rust, swap (allowed and refused), replace from the library, "Plan aanpassen"`, async () => {
    const p = await open(`/s0/${dir}/week`);
    const t = await text(p);
    for (const n of ["8", "9", "10", "11", "12", "13", "14"]) assert.ok(t.includes(n), n);
    assert.ok(t.includes("rust"));
    noBanned(t);
    const strip = p.getByTestId("phase-strip");
    assert.match(await strip.innerText(), /je bent hier/);
    const sl = strip.getByRole("slider");
    await sl.focus();
    await p.keyboard.press("End");
    await p.keyboard.press("ArrowLeft");
    assert.match(await sl.getAttribute("aria-valuetext"), /^Taper/);
    assert.match(await p.getByTestId("phase-what").innerText(), /fris aan de start/);
    assert.equal((await p.getByTestId("primary").innerText()).trim(), "Pas je week aan");
    assert.equal(await p.getByRole("link", { name: "Plan aanpassen" }).getAttribute("href"), `/s0/${dir}/plan`);
    // refused swap: Thursday VO2max to Wednesday
    await p.getByTestId("swap-do").click();
    await p.getByTestId("swap-to-wo").click();
    assert.match(await p.getByTestId("swap-message").innerText(), /Dat gaat niet\. .*twee stevige dagen/);
    // allowed swap: Thursday ↔ Friday
    await p.getByTestId("swap-do").click();
    await p.getByTestId("swap-to-vr").click();
    assert.match(await p.getByTestId("swap-message").innerText(), /Gewisseld/);
    assert.match(await p.locator('[data-day="vr"]').first().innerText(), /VO2max/);
    // replace from the library
    await p.getByTestId("replace-za").click();
    assert.match(await p.getByTestId("library").innerText(), /bibliotheek van 40 trainingen/);
    assert.deepEqual(await smallTargets(p), []);
    await p.context().close();
  });

  test(`${dir}: Plan aanpassen start screen`, async () => {
    const p = await open(`/s0/${dir}/plan`);
    const t = await p.getByTestId("plan-settings").innerText();
    for (const w of ["Doelen", "Uren per week", "Ambitie", "Start en lengte"]) assert.ok(t.includes(w), w);
    noBanned(await text(p));
    assert.deepEqual(await smallTargets(p), [], "tap targets ≥ 44 px on Plan");
    await p.context().close();
  });

  test(`${dir}: Voortgang: 3 abilities with goal, load timeline with blocks, PR moments and A/B goals, swipe to read a day, power web`, async () => {
    const p = await open(`/s0/${dir}/voortgang`);
    const t = await text(p);
    for (const w of ["ronde van vlaanderen-cyclo", "za 3 april", "drempelvermogen", "duurvermogen", "explosiviteit", "doel 262 w", "trainingsbasis", "vermoeidheid", "frisheid", "langste rit 3u10", "oude kwaremont"]) assert.ok(t.includes(w), w);
    assert.match(t, /25\s+dagen|nog 25 dagen/, "25 days to go");
    noBanned(t);
    assert.equal(await p.getByTestId("fresh-band").count(), 1, "freshness band on the goal day");
    assert.equal(await p.getByTestId("lt-pr").count(), 5, "PR moments on the timeline");
    assert.equal(await p.getByTestId("lt-goal").count(), 2, "A and B goal on the timeline");
    const chart = p.getByTestId("lt-chart");
    await chart.scrollIntoViewIfNeeded();
    const box = await chart.boundingBox();
    assert.ok(box.height >= 220, `chart height ${box.height}`);
    assert.ok(box.width >= 340, `chart width ${box.width}`);
    await p.mouse.click(box.x + box.width * 0.1, box.y + box.height * 0.5);
    assert.match(await chart.getAttribute("aria-valuetext"), /(dec|jan)/);
    await p.getByRole("button", { name: "A-doel" }).click();
    assert.match(await p.getByTestId("lt-event").innerText(), /A-doel/);
    // power web: tap an axis = record + date
    await p.getByRole("button", { name: /^2 min/ }).click();
    assert.match(await p.getByTestId("spider-detail").innerText(), /record 392 W op 6 maart/);
    assert.equal(await p.getByTestId("spider-goal").count(), 1);
    assert.deepEqual(await smallTargets(p), []);
    await p.context().close();
  });

  test(`${dir}: dark and light differ; Blauw uur is dark by default`, async () => {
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

test("blauw-uur: +/− moves the end of the line (the r3 bug): number, buttons and line are one value", async () => {
  const p = await open(`/s0/blauw-uur/vandaag`);
  const end = () => p.getByTestId("profile-end").getAttribute("cx").then(Number);
  const x0 = await end();
  await p.getByTestId("longer").click();
  await p.getByTestId("longer").click();
  const x1 = await end();
  assert.ok(x1 > x0 + 3, `end moved ${x0} → ${x1}`);
  assert.equal(await p.getByTestId("minutes").innerText(), "70");
  await p.getByTestId("shorter").click();
  assert.ok((await end()) < x1);
  await p.context().close();
});

test("overview lists the four concepts, not Rugnummer", async () => {
  const p = await open(`/s0`);
  const t = await p.locator("main").innerText();
  for (const w of ["Clubmakker", "Blauw uur", "Kalender", "Zacht"]) assert.ok(t.includes(w), w);
  assert.ok(!/rugnummer/i.test(t));
  await p.context().close();
});
