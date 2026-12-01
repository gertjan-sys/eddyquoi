import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { parseDirections, contrast, PAIRS, UI_PAIRS } from "../scripts/tokens-lib.mjs";

const dirs = parseDirections();

test("three round-3 directions in docs/design-system.md", () => {
  assert.deepEqual(Object.keys(dirs), ["clubmakker", "rugnummer", "blauw-uur"]);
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
  test(`${d.key}: complete token block (OFL fonts, type scale, shape, motion ≤ 300 ms)`, () => {
    for (const k of ["display", "number", "text"]) assert.equal(d.font[k]?.license, "SIL OFL 1.1", k);
    for (const k of ["hero-number", "display", "title", "number", "body", "label", "caption"]) assert.ok(d.type[k]?.px > 0, k);
    assert.ok(d.type.body.px >= 16, "body ≥ 16 px");
    for (const k of ["radius-card", "radius-row", "radius-control", "rule-weight"]) assert.ok(d.shape[k] >= 0, k);
    for (const k of ["tap", "enter", "signature"]) assert.ok(d.motion[k]?.ms > 0 && d.motion[k].ms <= 300, k);
  });
}

test("brief values are kept: Clubmakker signal orange, Rugnummer 168 px number, Blauw uur dark by default", () => {
  assert.equal(dirs.clubmakker.color.light.signature, "#E4570A");
  assert.equal(dirs.clubmakker.motion.signature.ms, 200);
  assert.equal(dirs.rugnummer.type["hero-number"].px, 168);
  assert.equal(dirs.rugnummer.motion.signature.ms, 120);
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
