import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { parseDirections, contrast, PAIRS, UI_PAIRS } from "../scripts/tokens-lib.mjs";

const dirs = parseDirections();

test("four round-4 concepts in docs/design-system.md (Rugnummer archived)", () => {
  assert.deepEqual(Object.keys(dirs), ["clubmakker", "blauw-uur", "kalender", "zacht"]);
});

for (const d of Object.values(dirs)) {
  test(`${d.key}: every text pair ≥ 4.5:1 in light and dark`, () => {
    for (const mode of ["light", "dark"])
      for (const [fg, bg, label] of PAIRS) {
        assert.match(d.color[mode][fg] ?? "", /^#[0-9A-F]{6}$/i, `${mode} ${fg} missing`);
        const r = contrast(d.color[mode][fg], d.color[mode][bg]);
        assert.ok(r >= 4.5, `${d.key} ${mode} ${label}: ${r.toFixed(2)}`);
      }
  });
  test(`${d.key}: shapes (zones, signature, button) ≥ 3:1 in light and dark`, () => {
    for (const mode of ["light", "dark"])
      for (const [fg, bg, label] of UI_PAIRS) {
        const r = contrast(d.color[mode][fg], d.color[mode][bg]);
        assert.ok(r >= 3, `${d.key} ${mode} ${label}: ${r.toFixed(2)}`);
      }
  });
  test(`${d.key}: zone colours follow the cycling convention (r4 §2.1): six zones, Z1 grey … Z6 red`, () => {
    for (const mode of ["light", "dark"]) {
      const hue = (hex) => {
        const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn;
        if (c === 0) return { h: 0, s: 0 };
        const h = mx === r ? ((g - b) / c) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4;
        return { h: (h * 60 + 360) % 360, s: c / (1 - Math.abs(mx + mn - 1)) };
      };
      const z = [1, 2, 3, 4, 5, 6].map((i) => hue(d.color[mode][`z${i}`]));
      assert.ok(z[0].s < 0.25, `${mode} Z1 grey`);
      assert.ok(z[1].h > 195 && z[1].h < 235, `${mode} Z2 blue ${z[1].h}`);
      assert.ok(z[2].h > 110 && z[2].h < 160, `${mode} Z3 green ${z[2].h}`);
      assert.ok(z[3].h > 40 && z[3].h < 60, `${mode} Z4 yellow ${z[3].h}`);
      assert.ok(z[4].h > 20 && z[4].h <= 40, `${mode} Z5 orange ${z[4].h}`);
      assert.ok(z[5].h > 340 || z[5].h < 10, `${mode} Z6 red ${z[5].h}`);
    }
  });
  test(`${d.key}: complete token block (OFL fonts, type scale, shape, motion ≤ 300 ms)`, () => {
    for (const k of ["display", "number", "text"]) assert.equal(d.font[k]?.license, "SIL OFL 1.1", k);
    for (const k of ["hero-number", "display", "title", "number", "body", "label", "caption"]) assert.ok(d.type[k]?.px > 0, k);
    assert.ok(d.type.body.px >= 16, "body ≥ 16 px");
    for (const k of ["radius-card", "radius-row", "radius-control", "rule-weight"]) assert.ok(d.shape[k] >= 0, k);
    for (const k of ["tap", "enter", "signature"]) assert.ok(d.motion[k]?.ms > 0 && d.motion[k].ms <= 300, k);
  });
}

test("brief values are kept: Clubmakker signal orange, Blauw uur dark by default", () => {
  assert.equal(dirs.clubmakker.color.light.signature, "#E4570A");
  assert.equal(dirs.clubmakker.motion.signature.ms, 200);
  assert.equal(dirs["blauw-uur"].darkDefault, true);
  assert.equal(dirs["blauw-uur"].motion.signature.ms, 300);
});

test("generated CSS matches docs/design-system.md (single source of tokens)", () => {
  execFileSync("node", ["scripts/build-tokens.mjs"]);
  const css = readFileSync("app/s0/tokens.generated.css", "utf8");
  for (const d of Object.values(dirs))
    for (const mode of ["light", "dark"]) for (const [k, v] of Object.entries(d.color[mode])) assert.ok(css.includes(`--t-color-${k}: ${v};`), `${d.key} ${mode} ${k}`);
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*--t-motion-signature: 0ms/);
});
