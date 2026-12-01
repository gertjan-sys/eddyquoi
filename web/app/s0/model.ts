// Sample data and deterministic helpers for the S0 round-3 direction pages.
// Throwaway presentation code: the real rules live later in backend planner/adapt (eddy-training).
// Same data in all three directions (docs/design/S0-stijlrichtingen-ronde3.md).

export type Zone = 1 | 2 | 3;
export type Category = "herstel" | "duur" | "sweetspot" | "vo2max" | "drempel" | "lange-rit" | "rust";
export type Segment = { min: number; pct: number; kind: "opwarmen" | "blok" | "herstel" | "uitrijden" | "duur" };
export type Workout = {
  id: Category;
  category: Category;
  name: string; // "Sweetspot"
  detail: string; // "3×10 min"
  minutes: number;
  segments: Segment[];
  kasseien: number;
  key: boolean; // sleutelsessie ⭐
};

// --- Config (would be planner/config.yaml) ---------------------------------------------------------
export const DURATION = { min: 10, max: 120, step: 5, snaps: [30, 45, 60, 75, 90, 120], longerMax: 360 } as const;
// requirements r2 §1.2, [H]
export const MIN_DURATION: Record<Exclude<Category, "rust">, number> = {
  herstel: 10,
  duur: 20,
  "lange-rit": 90,
  sweetspot: 30,
  drempel: 35,
  vo2max: 20,
};
export const WEEK = { done: 240, goalLow: 280, goalHigh: 380 } as const;
export const TODAY = { weekday: "dinsdag", short: "di", date: "9 maart", planned: 60 } as const;
export const GOAL = {
  name: "Ronde van Vlaanderen-cyclo",
  km: 140,
  date: "za 3 april",
  daysLeft: 25,
  ctlNow: 45,
  ctlGoal: 60,
  expectedHours: "5u30",
} as const;
export const BLOCK = { name: "Opbouwblok", week: 2, of: 4, status: "op koers" } as const;

export const CATEGORY_LABEL: Record<Category, string> = {
  herstel: "Herstel",
  duur: "Duur",
  "lange-rit": "Lange rit",
  sweetspot: "Sweetspot",
  drempel: "Drempel",
  vo2max: "VO2max",
  rust: "Rust",
};

// Intensity scale, 3 steps (design-system.md "Gedeeld"): Z1 ≤ 55%, Z2 56–75%, Z3 > 75% of threshold.
export const zoneOf = (pct: number): Zone => (pct <= 55 ? 1 : pct <= 75 ? 2 : 3);
export const ZONE_LABEL: Record<Zone, string> = { 1: "rustig", 2: "duur", 3: "stevig" };

// --- Workout builder ---------------------------------------------------------------------------------
type IntervalSpec = { pct: number; restPct: number; lengths: number[]; rest: (len: number) => number; maxReps: number };
const INTERVALS: Partial<Record<Category, IntervalSpec>> = {
  sweetspot: { pct: 90, restPct: 55, lengths: [8, 10, 12, 15, 20], rest: (l) => (l < 10 ? 4 : 5), maxReps: 4 },
  drempel: { pct: 100, restPct: 55, lengths: [8, 10, 12, 15], rest: () => 5, maxReps: 4 },
  vo2max: { pct: 115, restPct: 50, lengths: [3, 4], rest: (l) => l, maxReps: 6 },
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** 1 kassei = 1 trainingspunt (TSS): minutes/60 × IF² × 100. [C] formula. */
export function kasseienOf(segments: Segment[]) {
  return Math.round(segments.reduce((s, g) => s + (g.min / 60) * (g.pct / 100) ** 2 * 100, 0));
}

export function buildWorkout(category: Exclude<Category, "rust">, minutes: number): Workout {
  const spec = INTERVALS[category];
  let segments: Segment[];
  let detail: string;
  if (spec) {
    const warm = clamp(Math.round(minutes * 0.18), 4, 15);
    const cool = clamp(Math.round(minutes * 0.1), 3, 10);
    const avail = minutes - warm - cool;
    let best = { reps: 1, len: spec.lengths[0], work: 0 };
    for (const len of spec.lengths) {
      const rest = spec.rest(len);
      const reps = clamp(Math.floor((avail + rest) / (len + rest)), 0, spec.maxReps);
      if (reps >= 1 && reps * len > best.work) best = { reps, len, work: reps * len };
    }
    const rest = spec.rest(best.len);
    const used = best.reps * best.len + (best.reps - 1) * rest;
    segments = [{ min: warm + (avail - used), pct: 55, kind: "opwarmen" }];
    for (let i = 0; i < best.reps; i++) {
      segments.push({ min: best.len, pct: spec.pct, kind: "blok" });
      if (i < best.reps - 1) segments.push({ min: rest, pct: spec.restPct, kind: "herstel" });
    }
    segments.push({ min: cool, pct: 50, kind: "uitrijden" });
    detail = `${best.reps}×${best.len} min`;
  } else if (category === "lange-rit") {
    // Z2 with the goal block at the end: 2 climbs on tempo (requirements r2 §1.2).
    const warm = 10;
    const cool = 8;
    const climbs = 2 * 8 + 6;
    segments = [
      { min: warm, pct: 55, kind: "opwarmen" },
      { min: minutes - warm - cool - climbs, pct: 66, kind: "duur" },
      { min: 8, pct: 88, kind: "blok" },
      { min: 6, pct: 60, kind: "herstel" },
      { min: 8, pct: 88, kind: "blok" },
      { min: cool, pct: 50, kind: "uitrijden" },
    ];
    detail = `${minutesLabel(minutes)} met 2 klimblokken`;
  } else if (category === "duur") {
    const warm = clamp(Math.round(minutes * 0.12), 3, 10);
    const cool = clamp(Math.round(minutes * 0.08), 2, 8);
    segments = [
      { min: warm, pct: 55, kind: "opwarmen" },
      { min: minutes - warm - cool, pct: 68, kind: "duur" },
      { min: cool, pct: 50, kind: "uitrijden" },
    ];
    detail = `${minutes} min rustig tempo`;
  } else {
    segments = [{ min: minutes, pct: 48, kind: "duur" }];
    detail = minutes <= 15 ? `${minutes} min losdraaien` : `${minutes} min heel rustig`;
  }
  return {
    id: category,
    category,
    name: CATEGORY_LABEL[category],
    detail,
    minutes,
    segments,
    kasseien: kasseienOf(segments),
    key: category === "sweetspot",
  };
}

// --- Today: recommendation + alternatives for one duration (requirements r2 §3.1) -------------------
const HERO_ORDER: Exclude<Category, "rust">[] = ["sweetspot", "vo2max", "duur", "herstel"];
const ALTERNATIVES: Exclude<Category, "rust">[] = ["vo2max", "duur", "herstel"];

export type Today = {
  minutes: number;
  recommended: Workout;
  alternatives: Workout[];
  why: string[];
  keyFits: boolean;
};

const fits = (c: Exclude<Category, "rust">, minutes: number) => minutes >= MIN_DURATION[c];

export function getToday(minutes: number): Today {
  const heroCat = HERO_ORDER.find((c) => fits(c, minutes)) ?? "herstel";
  const recommended = buildWorkout(heroCat, minutes);
  const alternatives = ALTERNATIVES.filter((c) => c !== heroCat && fits(c, minutes)).map((c) => buildWorkout(c, minutes));
  const keyFits = heroCat === "sweetspot";
  const why = keyFits
    ? [
        "Je klimblok staat nog open deze week.",
        "Sweetspot bouwt je drempelvermogen op, en dat vraagt de Ronde-cyclo op de hellingen.",
        "Zondag rij je je lange rit, dus vandaag mag het stevig.",
      ]
    : [
        `Je klimblok past niet in ${minutes} min. Het schuift door naar donderdag.`,
        heroCat === "herstel" ? "Kort en rustig houdt je benen los voor je lange rit." : "Zo telt deze korte rit toch mee voor je weekdoel.",
      ];
  return { minutes, recommended, alternatives, why, keyFits };
}

// Effect on the week. Percent is relative to the lower edge of the week goal (where "weekdoel gehaald" starts). [H]
export const weekPct = (kasseien: number) => Math.round((kasseien / WEEK.goalLow) * 100);

export function weekLine(kasseien: number) {
  const after = WEEK.done + kasseien;
  if (kasseien === 0) return `Nog ${WEEK.goalLow - WEEK.done} kasseien tot je weekdoel.`;
  if (after >= WEEK.goalLow && after <= WEEK.goalHigh) return "Hiermee haal je je weekdoel.";
  if (after > WEEK.goalHigh) return "Hiermee ga je boven je weekdoel. Rust telt ook.";
  return `Daarna nog ${WEEK.goalLow - after} kasseien tot je weekdoel.`;
}

export const minutesLabel = (m: number) => (m <= 120 ? `${m} min` : `${Math.floor(m / 60)}u${m % 60 ? String(m % 60).padStart(2, "0") : ""}`);

export function stepsOf(w: Workout) {
  const rows: { label: string; min: number; pct: number }[] = [];
  let blok = 0;
  for (const s of w.segments) {
    if (s.kind === "blok") blok++;
    const label =
      s.kind === "opwarmen" ? "Opwarmen" : s.kind === "uitrijden" ? "Uitrijden" : s.kind === "herstel" ? "Rustig tussendoor" : s.kind === "blok" ? `Blok ${blok}` : "Rijden";
    rows.push({ label, min: s.min, pct: s.pct });
  }
  return rows;
}

export const KASSEI_INFO = "1 kassei = 1 trainingspunt. Een uur voluit op je drempel is 100 kasseien; een rustig uur ongeveer 45.";

// --- Week (screen 18) ------------------------------------------------------------------------------
export type Day = {
  short: string;
  num: number;
  category: Category;
  name: string;
  minutes: number;
  key?: boolean;
  status: "gereden" | "vandaag" | "gepland";
  note?: string;
};
export const WEEK_DAYS: Day[] = [
  { short: "ma", num: 8, category: "duur", name: "Duur", minutes: 75, status: "gereden" },
  { short: "di", num: 9, category: "sweetspot", name: "Sweetspot 3×10 min", minutes: 60, key: true, status: "vandaag" },
  { short: "wo", num: 10, category: "rust", name: "Rust", minutes: 0, status: "gepland" },
  { short: "do", num: 11, category: "vo2max", name: "VO2max 5×4 min", minutes: 45, status: "gepland" },
  { short: "vr", num: 12, category: "rust", name: "Rust", minutes: 0, status: "gepland" },
  { short: "za", num: 13, category: "herstel", name: "Herstel", minutes: 30, status: "gepland" },
  { short: "zo", num: 14, category: "lange-rit", name: "Lange rit met 2 klimblokken", minutes: 150, key: true, status: "gepland" },
];
export const dayLoad = (d: Day) => (d.category === "rust" ? 0 : buildWorkout(d.category, d.minutes).kasseien);

// --- Progress (screen 24) --------------------------------------------------------------------------
export const SCORE = {
  // Conditiescore components on the rider's own 12-month scale (kader §12). Base: 12-month low 25, top 62. [H]
  performance: 72,
  base: 54, // 100 × (45 − 25) / (62 − 25)
  goalScore: 95, // 100 × (60 − 25) / (62 − 25)
};
export const EFTP = { watts: 248, wkg: "3,4", trend: [236, 237, 239, 238, 241, 242, 241, 244, 245, 246, 247, 248], change: "+12 W in 12 weken" };
export const POWER_CURVE = {
  labels: ["5 s", "1 min", "5 min", "20 min", "60 min"],
  now: [810, 405, 292, 256, 232],
  d90: [790, 398, 284, 249, 226],
  season: [860, 430, 300, 262, 238],
};
export const GOAL_FACTS = [
  "Langste rit 3u10 van de ± 5u30 die je doel vraagt.",
  "Je beste 5 minuten: 292 W. De Oude Kwaremont duurt bij jou ± 4 minuten.",
  "Je frisheid op 3 april komt in de goede zone.",
];
export const EVAL_LINES = [
  "Je score heeft 2 delen: prestatie en trainingsbasis.",
  "Prestatie komt uit je beste inspanningen van de laatste 6 weken (5 tot 60 minuten).",
  "Trainingsbasis vergelijkt je met je eigen laagste en hoogste punt van de laatste 12 maanden.",
  "Zijn je beste inspanningen ouder dan 6 weken, dan is de prestatie onzeker en stellen we een poging voor.",
];

// Fitness / fatigue / freshness (CTL 42 d, ATL 7 d). 84 days back + 25 days planned to the goal day. Deterministic.
export type FitnessPoint = { day: number; ctl: number; atl: number; tsb: number; planned: boolean };
const WEEK_PATTERN = [0.9, 1.3, 0, 1.1, 0, 0.6, 2.4]; // ma..zo relative load

function simulate(scaleBack: number, scaleFwd: number) {
  let ctl = 34;
  let atl = 34;
  const pts: FitnessPoint[] = [];
  const kC = 1 - Math.exp(-1 / 42);
  const kA = 1 - Math.exp(-1 / 7);
  for (let d = -84; d <= GOAL.daysLeft; d++) {
    const dow = (((d + 1) % 7) + 7) % 7; // day 0 = dinsdag
    const planned = d > 0;
    const taper = d > GOAL.daysLeft - 7;
    const ramp = planned ? 1 : 0.75 + (0.25 * (d + 84)) / 84;
    let load = WEEK_PATTERN[dow] * 50 * ramp * (planned ? scaleFwd : scaleBack);
    if (taper) load *= d === GOAL.daysLeft ? 0 : 0.45;
    ctl += (load - ctl) * kC;
    atl += (load - atl) * kA;
    pts.push({ day: d, ctl, atl, tsb: ctl - atl, planned });
  }
  return pts;
}
function solve(f: (x: number) => number, target: number) {
  let lo = 0.2;
  let hi = 3;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
const sBack = solve((s) => simulate(s, 1).find((p) => p.day === 0)!.ctl, GOAL.ctlNow);
const sFwd = solve((s) => Math.max(...simulate(sBack, s).map((p) => p.ctl)), GOAL.ctlGoal);
export const FITNESS: FitnessPoint[] = simulate(sBack, sFwd);
export const FITNESS_GOAL_DAY = FITNESS[FITNESS.length - 1];
export const FRESH_BAND = { low: 5, high: 20 } as const; // [P]
