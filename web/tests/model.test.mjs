// Sample-data rules of the S0 pages (requirements r2 §1.1, §1.2, §3.1). Run with --experimental-strip-types.
import { test } from "node:test";
import assert from "node:assert/strict";
import { getToday, buildWorkout, kasseienOf, MIN_DURATION, weekLine, weekPct, WEEK, minutesLabel } from "../app/s0/model.ts";

test("60 min: hero is the key session Sweetspot 3×10, alternatives VO2max, Duur, Herstel on the same duration", () => {
  const t = getToday(60);
  assert.equal(t.recommended.name, "Sweetspot");
  assert.equal(t.recommended.detail, "3×10 min");
  assert.equal(t.recommended.key, true);
  assert.deepEqual(t.alternatives.map((a) => a.name), ["VO2max", "Duur", "Herstel"]);
  for (const w of [t.recommended, ...t.alternatives]) assert.equal(w.segments.reduce((s, g) => s + g.min, 0), 60);
});

test("30 min: every option is 30 min", () => {
  const t = getToday(30);
  for (const w of [t.recommended, ...t.alternatives]) assert.equal(w.minutes, 30);
});

test("20 min: the key session does not fit, the why says it moves to Thursday", () => {
  const t = getToday(20);
  assert.notEqual(t.recommended.category, "sweetspot");
  assert.match(t.why[0], /past niet in 20 min.*donderdag/);
});

test("a category below its minimum duration does not appear", () => {
  for (const m of [10, 15, 20, 25, 30, 35]) {
    const t = getToday(m);
    for (const w of [t.recommended, ...t.alternatives]) assert.ok(m >= MIN_DURATION[w.category], `${w.category} at ${m}`);
  }
  assert.deepEqual([getToday(10).recommended.category, ...getToday(10).alternatives.map((a) => a.category)], ["herstel"]);
});

test("kasseien = minutes/60 × IF² × 100", () => {
  assert.equal(kasseienOf([{ min: 60, pct: 100, kind: "blok" }]), 100);
  assert.equal(kasseienOf([{ min: 30, pct: 50, kind: "duur" }]), 13);
  assert.equal(buildWorkout("sweetspot", 60).kasseien, 55);
});

test("week line and percentage use the sample week (240 of 280–380)", () => {
  assert.equal(WEEK.done, 240);
  assert.equal(weekPct(56), 20);
  assert.equal(weekLine(55), "Hiermee haal je je weekdoel.");
  assert.equal(weekLine(10), "Daarna nog 30 kasseien tot je weekdoel.");
});

test("duration label reads in minutes up to 120, then hours", () => {
  assert.equal(minutesLabel(60), "60 min");
  assert.equal(minutesLabel(150), "2u30");
  assert.equal(minutesLabel(180), "3u");
});
