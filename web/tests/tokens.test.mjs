import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { parseDirections, contrast, PAIRS, UI_PAIRS } from "../scripts/tokens-lib.mjs";

const dirs = parseDirections();

test("three directions A, B, C in docs/design-system.md", () => {
  assert.deepEqual(Object.keys(dirs), ["a", "b", "c"]);
});

for (const d of Object.values(dirs)) {
  test(`${d.key}: every text pair ≥ 4.5:1 in light and dark (AC5)`, () => {
    for (const mode of ["light", "dark"]) {
      for (const [fg, bg, label] of PAIRS) {
        assert.match(d.color[mode][fg] ?? "", /^#[0-9A-F]{6}$/i, `${mode} ${fg} missing`);
        const r = contrast(d.color[mode][fg], d.color[mode][bg]);
        assert.ok(r >= 4.5, `${d.key} ${mode} ${label}: ${r.toFixed(2)}`);
      }
    }
  });

  test(`${d.key}: band edge and motif fill ≥ 3:1 against the track (AC5, shapes)`, () => {
    for (const mode of ["light", "dark"]) {
      for (const [fg, bg, label] of UI_PAIRS) {
        const r = contrast(d.color[mode][fg], d.color[mode][bg]);
        assert.ok(r >= 3, `${d.key} ${mode} ${label}: ${r.toFixed(2)}`);
      }
    }
  });

  test(`${d.key}: complete token block (fonts with free license, type scale, radius, motion ≤ 300 ms)`, () => {
    for (const k of ["display", "text"]) assert.equal(d.font[k]?.license, "SIL OFL 1.1");
    for (const k of ["hero-number", "title", "body", "label", "caption"]) assert.ok(d.type[k]?.px > 0, k);
    assert.ok(d.type["hero-number"].px >= 34, "hero number ≥ 34");
    for (const k of ["sm", "md", "lg", "pill"]) assert.ok(d.radius[k] >= 0, k);
    for (const k of ["tap", "enter", "signature"]) assert.ok(d.motion[k]?.ms > 0 && d.motion[k].ms <= 300, k);
  });
}

test("generated CSS matches docs/design-system.md (single source of tokens)", () => {
  execFileSync("node", ["scripts/build-tokens.mjs"]);
  const css = readFileSync("app/s0/tokens.generated.css", "utf8");
  for (const d of Object.values(dirs)) {
    for (const [k, v] of Object.entries(d.color.light)) assert.ok(css.includes(`--t-color-${k}: ${v};`), `${d.key} ${k}`);
    for (const [k, v] of Object.entries(d.color.dark)) assert.ok(css.includes(`--t-color-${k}: ${v};`), `${d.key} dark ${k}`);
  }
  assert.match(css, /prefers-reduced-motion: reduce[\s\S]*--t-motion-signature: 0ms/);
});

test("pages use only tokens: no raw colours or arbitrary values (AC6)", () => {
  execFileSync("node", ["scripts/check-raw-values.mjs"]);
});
