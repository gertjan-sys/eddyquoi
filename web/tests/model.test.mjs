import { test } from "node:test";
import assert from "node:assert/strict";
import { bandStatus, weekFor, BUSY_FACTOR, BAND, SCORE } from "../app/s0/model.ts";

test("band is 80–120% of the week budget", () => {
  assert.deepEqual(BAND, { low: 0.8, high: 1.2 });
});

test("status words at, below and above the band edges", () => {
  assert.equal(bandStatus(239, 300).key, "room");
  assert.equal(bandStatus(240, 300).key, "inside");
  assert.equal(bandStatus(360, 300).key, "inside");
  assert.equal(bandStatus(361, 300).key, "above");
  assert.equal(bandStatus(240, 300).word, "binnen de band");
});

test("normal week: 210 of ~300, three options incl. rest", () => {
  const w = weekFor(false);
  assert.equal(w.budget, 300);
  assert.equal(w.done, 210);
  assert.deepEqual(w.options.map((o) => o.id), ["klimblok", "duurrit", "rust"]);
  assert.equal(bandStatus(w.done, w.budget).key, "room");
  assert.equal(bandStatus(w.done + w.options[0].points, w.budget).key, "inside");
});

test("busy week: budget drops 20% to ~240, two options, 210 is already inside the band", () => {
  const w = weekFor(true);
  assert.equal(BUSY_FACTOR, 0.8);
  assert.equal(w.budget, 240);
  assert.equal(w.options.length, 2);
  assert.equal(w.options.at(-1).id, "rust");
  assert.equal(bandStatus(w.done, w.budget).key, "inside");
});

test("score sample: 6 of 8 weeks inside the band, week 4 (busy) and week 8 (running) below", () => {
  const inside = SCORE.weeks.map((r) => r >= BAND.low && r <= BAND.high);
  assert.equal(inside.filter(Boolean).length, 6);
  assert.equal(inside[3], false);
  assert.equal(inside[7], false);
  assert.equal(SCORE.weeks[7], 210 / 300);
});

test("copy never uses guilt words", () => {
  const text = JSON.stringify([weekFor(false), weekFor(true)]).toLowerCase();
  for (const word of ["gemist", "je moet", "achterstand", "streak"]) assert.ok(!text.includes(word), word);
});
