// Sample-data rules of the S0 pages (requirements r2 §1.1, §1.2, §3.1). Run with --experimental-strip-types.
import { test } from "node:test";
import assert from "node:assert/strict";
import { getToday, buildWorkout, kasseienOf, MIN_DURATION, weekLine, weekPct, WEEK, minutesLabel, DURATION_VALUES, stepDuration, snapDuration, blocksOf, zoneOf, swapAnswer, swapDays, WEEK_DAYS, PHASES, phaseAt, PR_MOMENTS, GOALS, LIBRARY, ABILITIES, FITNESS, rolling7 } from "../app/s0/model.ts";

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

test("why today has 2 lines (why today + what it does for the goal), a third one tap further (r4 §2.1, D1)", () => {
  const t = getToday(60);
  assert.equal(t.why[0], "Je bent uitgerust: vandaag kan er iets stevigs bij.");
  assert.match(t.why[1], /Kwaremont en de Paterberg/);
  assert.ok(t.why[2]);
  for (const w of t.why) assert.ok(!/klimblok staat nog open/.test(w ?? ""));
});

test("duration: 5 min steps to 120, then 15 min, up to 6 h (r4 §2.1)", () => {
  assert.equal(DURATION_VALUES[0], 10);
  assert.equal(DURATION_VALUES.at(-1), 360);
  assert.equal(stepDuration(115, 1), 120);
  assert.equal(stepDuration(120, 1), 135);
  assert.equal(stepDuration(135, -1), 120);
  assert.equal(stepDuration(360, 1), 360);
  assert.equal(stepDuration(10, -1), 10);
  assert.equal(snapDuration(128), 128 - 120 < 135 - 128 ? 120 : 135);
});

test("above 120 min only Duur and Lange rit", () => {
  for (const m of [135, 180, 360]) {
    const t = getToday(m);
    for (const w of [t.recommended, ...t.alternatives]) assert.ok(["duur", "lange-rit"].includes(w.category), `${w.category} at ${m}`);
  }
  assert.equal(getToday(120).recommended.category, "sweetspot");
});

test("blocks: 'Blok 2 van 7 · 10 min · 220–235 W · sweetspot', zones follow the convention", () => {
  const b = blocksOf(getToday(60).recommended);
  assert.equal(b.length, 7);
  assert.equal(b[1].text, "Blok 2 van 7 · 10 min · 220–235 W · sweetspot");
  assert.equal(b[1].zone, 4);
  assert.deepEqual([50, 60, 80, 100, 115, 130].map(zoneOf), [1, 2, 3, 4, 5, 6]);
});

test("swap answers come from the mock guardrail table: refused with one sentence, or swapped", () => {
  const no = swapAnswer("do", "wo");
  assert.equal(no.ok, false);
  assert.match(no.reason, /twee stevige dagen/);
  assert.equal(swapAnswer("ma", "di").ok, false);
  assert.equal(swapAnswer("do", "vr").ok, true);
  const d = swapDays(WEEK_DAYS, "do", "vr");
  assert.equal(d.find((x) => x.short === "vr").category, "vo2max");
  assert.equal(d.find((x) => x.short === "do").category, "rust");
  assert.equal(d.find((x) => x.short === "vr").num, 12);
});

test("plan, PR moments and goals share one time axis; today sits in Opbouw", () => {
  assert.equal(phaseAt(0).name, "Opbouw");
  assert.equal(PHASES.at(-1).name, "Doel");
  for (let i = 1; i < PHASES.length; i++) assert.equal(PHASES[i].from, PHASES[i - 1].to + 1, "phases are contiguous");
  assert.ok(!PR_MOMENTS.some((m) => phaseAt(m.day).key === "taper"), "no PR moment in the taper (r4 §4.2)");
  assert.deepEqual(GOALS.map((g) => g.prio), ["A", "B"]);
  assert.equal(FITNESS[0].day, -84);
  assert.equal(FITNESS.at(-1).day, 25);
  assert.ok(rolling7(0) > 0);
});

test("library has ± 40 trainings; abilities have a start, now and goal", () => {
  assert.equal(LIBRARY.length, 40);
  for (const a of ABILITIES) assert.ok(a.start < a.now && a.now < a.goal, a.key);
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
  assert.equal(buildWorkout("sweetspot", 60).kasseien, 56);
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
  assert.equal(minutesLabel(135), "2u15");
});

test("after an earlier swap, a refusal names the calendar day the training moves to", async () => {
  const { swapAnswer, swapDays, WEEK_DAYS } = await import("../app/s0/model.ts");
  const w = swapDays(WEEK_DAYS, "di", "do"); // sweetspot to do, VO2max to di
  const r = swapAnswer("do", "zo", w);
  assert.equal(r.ok, false);
  assert.match(r.reason, /donderdag/);
  assert.doesNotMatch(r.reason, /dinsdag/);
});

test("mock season: the planned weeks stay near the week goal band and the base goal equals the simulated peak", async () => {
  const { FITNESS, FITNESS_GOAL_DAY, FRESH_BAND, GOAL, rolling7, pathBand } = await import("../app/s0/model.ts");
  assert.equal(GOAL.ctlGoal, Math.round(Math.max(...FITNESS.map((p) => p.ctl))));
  assert.ok(FITNESS_GOAL_DAY.tsb >= FRESH_BAND.low && FITNESS_GOAL_DAY.tsb <= FRESH_BAND.high, "goal day in the fresh band");
  for (let d = 1; d <= 25; d++) {
    const b = pathBand(d);
    assert.ok(rolling7(d) <= b.hi * 1.1 && rolling7(d) >= b.lo * 0.8, `day ${d}: ${rolling7(d)} vs ${b.lo}-${b.hi}`);
  }
});

test("mock season: 'laatste 7 dagen' on the week goal matches the 7 days before today in the season data", async () => {
  const { WEEK, rolling7 } = await import("../app/s0/model.ts");
  assert.ok(Math.abs(rolling7(-1) - WEEK.done) <= 5, `${rolling7(-1)} vs ${WEEK.done}`);
});
