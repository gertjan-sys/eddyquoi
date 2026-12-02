// Sample data and deterministic helpers for the S0 round-4 concept pages.
// Throwaway presentation code: the real rules live later in backend planner/adapt (eddy-training).
// Same sample data in all four concepts (docs/design/r4-feedback-en-requirements.md, round 3 data).
// Everything marked MOCK is sample data for the screens, not a training rule (r4 brief, point 5).

export type Zone = 1 | 2 | 3 | 4 | 5 | 6;
export type Category = "herstel" | "duur" | "sweetspot" | "vo2max" | "drempel" | "lange-rit" | "rust";
export type Ridable = Exclude<Category, "rust">;
export type Segment = { min: number; pct: number; kind: "opwarmen" | "blok" | "herstel" | "uitrijden" | "duur" };
export type Workout = {
  id: Category;
  category: Category;
  name: string; // "Sweetspot"
  detail: string; // "3×10 min"
  minutes: number;
  segments: Segment[];
  kasseien: number;
  key: boolean; // sleutelsessie ★
};

// --- Config (would be planner/config.yaml) ---------------------------------------------------------
// r4 §2.1: one value from 10 min to 6 h; step 5 min up to 120, then 15 min. Long press repeats faster.
export const DURATION = { min: 10, max: 360, stepLow: 5, stepHigh: 15, highFrom: 120, repeatDelay: 380, repeatEvery: 90, repeatFast: 40 } as const;
/** Every value the duration can take, in order (10, 15, …, 120, 135, …, 360). */
export const DURATION_VALUES: number[] = (() => {
  const v: number[] = [];
  for (let m = DURATION.min; m <= DURATION.highFrom; m += DURATION.stepLow) v.push(m);
  for (let m = DURATION.highFrom + DURATION.stepHigh; m <= DURATION.max; m += DURATION.stepHigh) v.push(m);
  return v;
})();
/** Nearest allowed value. */
export const snapDuration = (m: number) => DURATION_VALUES.reduce((best, v) => (Math.abs(v - m) < Math.abs(best - m) ? v : best), DURATION_VALUES[0]);
/** One step up or down from an allowed value (5 min below 120, 15 min above). */
export const stepDuration = (m: number, dir: 1 | -1) => {
  const i = DURATION_VALUES.indexOf(snapDuration(m));
  return DURATION_VALUES[Math.min(DURATION_VALUES.length - 1, Math.max(0, i + dir))];
};

// MOCK [H] preview logic, the real values live in planner/config.yaml (requirements r2 §1.2)
export const MIN_DURATION: Record<Ridable, number> = {
  herstel: 10,
  duur: 20,
  "lange-rit": 90,
  sweetspot: 30,
  drempel: 35,
  vo2max: 20,
};
// MOCK [H] preview logic, the real rule lives in planner (kader §10): above 120 min only Duur and Lange rit.
export const LONG_ONLY = { above: 120, categories: ["lange-rit", "duur"] as Ridable[] } as const;

export const WEEK = { done: 240, goalLow: 280, goalHigh: 380 } as const;
export const TODAY = { weekday: "dinsdag", short: "di", date: "9 maart", planned: 60, start: "18:30" } as const;
export const GOAL = {
  name: "Ronde van Vlaanderen-cyclo",
  short: "Ronde-cyclo",
  km: 140,
  date: "za 3 april",
  daysLeft: 25,
  ctlNow: 45,
  ctlGoal: 48, // = the peak of the MOCK simulation below (unit test keeps them equal)
  expectedHours: "5u30",
  category: "Korte hellingen en klassiekers",
} as const;
export const B_GOAL = { name: "Clubklassieker", km: 110, date: "za 20 maart", day: 11 } as const; // MOCK
export const FTP = 248; // W, sample rider
export const BLOCK = { name: "Opbouw", week: 2, of: 2, status: "op koers" } as const;

export const CATEGORY_LABEL: Record<Category, string> = {
  herstel: "Herstel",
  duur: "Duur",
  "lange-rit": "Lange rit",
  sweetspot: "Sweetspot",
  drempel: "Drempel",
  vo2max: "VO2max",
  rust: "Rust",
};

// Zones: the common cycling convention (r4 §2.1) [P]. Z6 also covers Z7.
export const zoneOf = (pct: number): Zone => (pct <= 55 ? 1 : pct <= 75 ? 2 : pct <= 90 ? 3 : pct <= 105 ? 4 : pct <= 120 ? 5 : 6);
export const ZONE_LABEL: Record<Zone, string> = { 1: "herstel", 2: "duur", 3: "tempo", 4: "drempel", 5: "VO2max", 6: "anaeroob" };
/** The zone that colours a category glyph (its hardest part). */
export const CATEGORY_ZONE: Record<Category, Zone> = { rust: 1, herstel: 1, duur: 2, "lange-rit": 2, sweetspot: 4, drempel: 4, vo2max: 5 };

// --- Workout builder ---------------------------------------------------------------------------------
type IntervalSpec = { pct: number; restPct: number; lengths: number[]; rest: (len: number) => number; maxReps: number };
const INTERVALS: Partial<Record<Category, IntervalSpec>> = {
  sweetspot: { pct: 91, restPct: 55, lengths: [8, 10, 12, 15, 20], rest: (l) => (l < 10 ? 4 : 5), maxReps: 4 },
  drempel: { pct: 100, restPct: 55, lengths: [8, 10, 12, 15], rest: () => 5, maxReps: 4 },
  vo2max: { pct: 115, restPct: 50, lengths: [3, 4], rest: (l) => l, maxReps: 6 },
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** 1 kassei = 1 trainingspunt (TSS): minutes/60 × IF² × 100. [C] formula. */
export function kasseienOf(segments: Segment[]) {
  return Math.round(segments.reduce((s, g) => s + (g.min / 60) * (g.pct / 100) ** 2 * 100, 0));
}

export const minutesLabel = (m: number) => (m <= 120 ? `${m} min` : `${Math.floor(m / 60)}u${m % 60 ? String(m % 60).padStart(2, "0") : ""}`);

export function buildWorkout(category: Ridable, minutes: number): Workout {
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
    detail = `${minutesLabel(minutes)} rustig tempo`;
  } else {
    segments = [{ min: minutes, pct: 48, kind: "duur" }];
    detail = minutes <= 15 ? `${minutes} min losdraaien` : `${minutesLabel(minutes)} heel rustig`;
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

// --- Blocks: tap a block in the profile (r4 §2.1 "Stappen") ------------------------------------------
export type BlockInfo = { index: number; of: number; min: number; watts: string; zone: Zone; label: string; text: string };
const wattRange = (pct: number) => {
  const lo = Math.round((FTP * (pct - 3)) / 100 / 5) * 5;
  const hi = Math.round((FTP * (pct + 3)) / 100 / 5) * 5;
  return `${lo}–${hi} W`;
};
export function blocksOf(w: Workout): BlockInfo[] {
  const n = w.segments.length;
  return w.segments.map((s, i) => {
    const label =
      s.kind === "opwarmen" ? "opwarmen" : s.kind === "uitrijden" ? "uitrijden" : s.kind === "herstel" ? "rustig tussendoor" : s.kind === "blok" ? (w.category === "lange-rit" ? "klimblok op tempo" : w.name.toLowerCase()) : w.category === "herstel" ? "heel rustig" : "duur";
    const watts = wattRange(s.pct);
    const zone = zoneOf(s.pct);
    return { index: i + 1, of: n, min: s.min, watts, zone, label, text: `Blok ${i + 1} van ${n} · ${s.min} min · ${watts} · ${label}` };
  });
}

// --- Today: recommendation + alternatives for one duration (requirements r2 §3.1, r4 §2.1) ---------
const HERO_ORDER: Ridable[] = ["sweetspot", "vo2max", "duur", "herstel"];
const ALTERNATIVES: Ridable[] = ["vo2max", "duur", "herstel"];

export type Today = {
  minutes: number;
  recommended: Workout;
  alternatives: Workout[];
  /** [why today, what it does for your goal, one more reason one tap further] (r4 §2.1, D1). MOCK text. */
  why: [string, string, string?];
  keyFits: boolean;
};

const fits = (c: Ridable, minutes: number) => minutes >= MIN_DURATION[c] && (minutes <= LONG_ONLY.above || LONG_ONLY.categories.includes(c));

// MOCK: "waarom vandaag" per category for the sample rider (goal category: korte hellingen en klassiekers).
export const WHY: Record<Ridable, [string, string, string?]> = {
  sweetspot: [
    "Je bent uitgerust: vandaag kan er iets stevigs bij.",
    "Deze sessie traint herhaald hard rijden net onder je drempel. Daarmee kom je frisser over de Kwaremont en de Paterberg.",
    "Zondag rij je je lange rit, dus vandaag mag het stevig.",
  ],
  vo2max: [
    "Je bent uitgerust: korte, harde blokken passen vandaag.",
    "Dit traint je explosiviteit: de steile stroken van de Paterberg kosten je minder.",
  ],
  duur: [
    "Rustig rijden telt mee voor je weekdoel en kost je zondag niets.",
    "Dit traint je duurvermogen: na 100 km heb je nog meer over voor de laatste hellingen.",
  ],
  herstel: ["Kort en rustig houdt je benen los voor je lange rit.", "Herstel is ook training: zo haal je meer uit je volgende sleutelsessie."],
  "lange-rit": [
    "Je hebt vandaag lang de tijd: dit is je kans op een lange rit.",
    "Dit traint je duurvermogen: de Ronde-cyclo duurt ± 5u30, en de hellingen komen pas na 100 km.",
  ],
  drempel: ["Je bent uitgerust: vandaag kan er iets stevigs bij.", "Dit traint hoe hard je lang kan rijden, de basis voor elke helling."],
};

export function getToday(minutes: number): Today {
  const order: Ridable[] = minutes > LONG_ONLY.above ? LONG_ONLY.categories : HERO_ORDER;
  const heroCat = order.find((c) => fits(c, minutes)) ?? "herstel";
  const recommended = buildWorkout(heroCat, minutes);
  const altList: Ridable[] = minutes > LONG_ONLY.above ? LONG_ONLY.categories : ALTERNATIVES;
  const alternatives = altList.filter((c) => c !== heroCat && fits(c, minutes)).map((c) => buildWorkout(c, minutes));
  const keyFits = heroCat === "sweetspot";
  const base = WHY[heroCat];
  // One long block instead of repeats (e.g. Sweetspot 1×20 at 30 min): line 2 says so.
  const goalLine = recommended.detail.startsWith("1×") ? base[1].replace("herhaald hard rijden", "één lang blok") : base[1];
  const why: Today["why"] =
    keyFits || minutes > LONG_ONLY.above
      ? [base[0], goalLine, base[2]]
      : [`Je sleutelsessie past niet in ${minutes} min. Ze schuift door naar donderdag.`, WHY[heroCat][1], WHY[heroCat][0]];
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

export const KASSEI_INFO = "1 kassei = 1 trainingspunt. Een uur voluit op je drempel is 100 kasseien; een rustig uur ongeveer 45.";

/** "18:30–19:30" for a start time and a duration (Kalender). */
export function timeRange(start: string, minutes: number) {
  const [h, m] = start.split(":").map(Number);
  const end = h * 60 + m + minutes;
  const f = (t: number) => `${Math.floor(t / 60) % 24}:${String(t % 60).padStart(2, "0")}`;
  return `${start}–${f(end)}`;
}

// --- Week (screen 18) ------------------------------------------------------------------------------
export type Day = {
  short: string;
  num: number;
  category: Category;
  name: string;
  minutes: number;
  key?: boolean;
  status: "gereden" | "vandaag" | "gepland";
  /** Where this training was planned originally (the mock swap table is keyed on the planned week). */
  from?: string;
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

// MOCK: the swap answers the engine (adapt.guardrails) would give for this sample week. Not a rule in code:
// a lookup table of outcomes, so the screens can show both an allowed and a refused swap (r4 §2.2).
const SWAP_REFUSED: Record<string, string> = {
  "di-wo": "Dan rij je woensdag en donderdag twee stevige dagen na elkaar.",
  "wo-do": "Dan rij je dinsdag en woensdag twee stevige dagen na elkaar.",
  "di-vr": "Dan rij je donderdag en vrijdag twee stevige dagen na elkaar.",
  "di-za": "Dan rij je zaterdag en zondag twee zware dagen na elkaar.",
  "do-za": "Dan rij je zaterdag en zondag twee zware dagen na elkaar.",
  "di-zo": "Je lange rit past niet in je dinsdag.",
  "wo-zo": "Je lange rit past niet in je woensdag.",
  "do-zo": "Je lange rit past niet in je donderdag.",
  "vr-zo": "Je lange rit past niet in je vrijdag.",
};
export function swapAnswer(a: string, b: string, days: Day[] = WEEK_DAYS): { ok: true } | { ok: false; reason: string } {
  const order = WEEK_DAYS.map((d) => d.short);
  // Look up the trainings that sit on these days now, by the day they were planned on.
  const orig = (s: string) => days.find((d) => d.short === s)?.from ?? s;
  if (WEEK_DAYS.find((d) => d.short === a)?.status === "gereden" || WEEK_DAYS.find((d) => d.short === b)?.status === "gereden") return { ok: false, reason: "Maandag is al gereden." };
  const [x, y] = [orig(a), orig(b)].sort((p, q) => order.indexOf(p) - order.indexOf(q));
  const reason = SWAP_REFUSED[`${x}-${y}`];
  if (!reason) return { ok: true };
  // The table's sentences describe the week as planned. Once trainings moved, name the calendar days instead.
  if (!days.some((d) => d.from && d.from !== d.short)) return { ok: false, reason };
  const longOn = days.find((d) => d.category === "lange-rit")?.short;
  if (longOn === a || longOn === b) return { ok: false, reason: `Je lange rit past niet in je ${DAY_NAME[longOn === a ? b : a]}.` };
  return { ok: false, reason: "Dan rij je twee stevige dagen na elkaar." };
}
export const DAY_NAME: Record<string, string> = { ma: "maandag", di: "dinsdag", wo: "woensdag", do: "donderdag", vr: "vrijdag", za: "zaterdag", zo: "zondag" };
export function swapDays(days: Day[], a: string, b: string): Day[] {
  const ia = days.findIndex((d) => d.short === a);
  const ib = days.findIndex((d) => d.short === b);
  const next = days.map((d) => ({ ...d }));
  const keep = (d: Day) => ({ short: d.short, num: d.num, status: d.status });
  next[ia] = { ...days[ib], from: days[ib].from ?? days[ib].short, ...keep(days[ia]) };
  next[ib] = { ...days[ia], from: days[ia].from ?? days[ia].short, ...keep(days[ib]) };
  return next;
}

// --- Plan: blocks to the goal (r4 §2.2), days relative to today (0 = di 9 maart) ---------------------
export type Phase = { key: string; name: string; short: string; from: number; to: number; what: string };
// MOCK plan of 16 weeks (Gertjans example names). Monday 8 March = day −1.
export const PHASES: Phase[] = [
  { key: "basis", name: "Basis", short: "Basis", from: -85, to: -44, what: "Veel rustige kilometers en wat tempo: de fundering voor alles wat volgt." },
  { key: "herstel-1", name: "Herstelweek", short: "H", from: -43, to: -37, what: "Minder volume, zodat je lichaam de vorige weken kan verwerken." },
  { key: "opbouw-1", name: "Opbouw", short: "Opbouw", from: -36, to: -16, what: "Meer werk rond je drempel, elke week een stap zwaarder." },
  { key: "herstel-2", name: "Herstelweek", short: "H", from: -15, to: -9, what: "Minder volume, zodat je lichaam de vorige weken kan verwerken." },
  { key: "opbouw-2", name: "Opbouw", short: "Opbouw", from: -8, to: 5, what: "Meer werk rond je drempel, elke week een stap zwaarder." },
  { key: "specifiek", name: "Specifiek", short: "Specifiek", from: 6, to: 18, what: "Trainingen die op je doel lijken: herhaald hard bergop, met herstel ertussen." },
  { key: "taper", name: "Taper", short: "T", from: 19, to: 24, what: "Minder volume met korte prikkels, zodat je fris aan de start staat." },
  { key: "doel", name: "Doel", short: "Doel", from: 25, to: 25, what: `${GOAL.name}, ${GOAL.km} km.` },
];
export const phaseAt = (day: number) => PHASES.find((p) => day >= p.from && day <= p.to) ?? PHASES[0];

// MOCK PR moments ("PR time", r4 §4.2): records past, one planned.
export type PrMoment = { day: number; date: string; what: string; result: string; status: "record" | "poging" | "gepland" };
export const PR_MOMENTS: PrMoment[] = [
  { day: -38, date: "30 jan", what: "20 min", result: "nieuw drempelvermogen: 241 W", status: "record" },
  { day: -34, date: "3 feb", what: "korte PR's", result: "15 s: 840 W, nieuw record", status: "record" },
  { day: -10, date: "27 feb", what: "20 min", result: "262 W, nieuw drempelvermogen: 248 W", status: "record" },
  { day: -3, date: "6 maart", what: "korte PR's", result: "2 min: 392 W, nieuw record", status: "record" },
  { day: 16, date: "do 25 maart", what: "15 min", result: "gepland, overslaan kan altijd", status: "gepland" },
];
export const GOALS = [
  { prio: "A" as const, day: GOAL.daysLeft, name: GOAL.name, short: GOAL.short, date: GOAL.date },
  { prio: "B" as const, day: B_GOAL.day, name: B_GOAL.name, short: B_GOAL.name, date: B_GOAL.date },
];

/** "di 9 maart" for a day offset (0 = dinsdag 9 maart). */
const DOW = ["ma", "di", "wo", "do", "vr", "za", "zo"];
const MONTHS = ["jan", "feb", "maart", "april", "mei", "juni", "juli", "aug", "sep", "okt", "nov", "dec"];
export function dayLabel(day: number) {
  const d = new Date(Date.UTC(2027, 2, 9 + day));
  return `${DOW[(d.getUTCDay() + 6) % 7]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}
export const dayOfMonth = (day: number) => new Date(Date.UTC(2027, 2, 9 + day)).getUTCDate();
export const monthOf = (day: number) => new Date(Date.UTC(2027, 2, 9 + day)).getUTCMonth();
export const MONTH_SHORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

// --- Library (r4 §4.1), MOCK: ± 40 names, distribution from the brief --------------------------------
export type LibraryItem = { name: string; category: Ridable | "pr"; group: string; min: number };
const lib = (group: string, category: LibraryItem["category"], min: number, names: string[]) => names.map((name) => ({ name, category, group, min }));
export const LIBRARY: LibraryItem[] = [
  ...lib("Herstel", "herstel", 10, ["Losdraaien", "Herstel met cadans", "Heel rustig"]),
  ...lib("Duur", "duur", 20, ["Duur", "Duur met cadansblokken", "Duur met 3 tempoblokken", "Duur met sprintjes", "Duur, negatieve split"]),
  ...lib("Lange rit", "lange-rit", 90, ["Lange rit", "Lange rit met 2 klimblokken", "Lange rit met tempo-einde", "Lange rit, voeding oefenen"]),
  ...lib("Tempo en sweetspot", "sweetspot", 30, ["Sweetspot 3×10 min", "Sweetspot 2×15 min", "Sweetspot 4×8 min", "Tempo 2×20 min", "Sweetspot over-unders", "Sweetspot piramide", "Tempo met cadans"]),
  ...lib("Drempel", "drempel", 35, ["Drempel 3×8 min", "Drempel 2×12 min", "Drempel 4×6 min", "Over-unders 3×9 min", "Drempel 2×15 min", "Drempel met aanzetten"]),
  ...lib("VO2max", "vo2max", 20, ["VO2max 5×4 min", "VO2max 6×3 min", "VO2max 30/30", "VO2max 40/20", "VO2max 4×5 min", "VO2max piramide"]),
  ...lib("Kort en explosief", "vo2max", 20, ["Sprints 8×10 s", "Aanzetten bergop", "Korte hellingen 10×1 min", "Kasseistroken 6×2 min", "Sprint na tempo"]),
  ...lib("PR-moment", "pr", 25, ["PR 20 min", "PR 10 min", "PR's 15 s, 30 s, 2 min, 5 min", "PR 15 min"]),
];

// --- Plan aanpassen (r4 §2.2), MOCK -----------------------------------------------------------------
export const PLAN_SETTINGS = [
  { key: "doelen", label: "Doelen", value: `A: ${GOAL.short}, 3 april · B: ${B_GOAL.name}, 20 maart` },
  { key: "uren", label: "Uren per week", value: "6 tot 8 uur" },
  { key: "ambitie", label: "Ambitie", value: "Gedreven" },
  { key: "programma", label: "Start en lengte", value: "Gestart op 14 december, 16 weken" },
] as const;

// --- Progress (screen 24, r4 §2.3) -----------------------------------------------------------------
// MOCK: the 3 abilities, now and goal (goal derived from the goal category in the real app, §4.4).
export type Ability = { key: string; name: string; plain: string; start: number; now: number; goal: number; unit: string; nowText: string; goalText: string; detail: string };
export const ABILITIES: Ability[] = [
  { key: "drempel", name: "Drempelvermogen", plain: "Hoe hard je lang kan rijden", start: 236, now: 248, goal: 262, unit: "W", nowText: "248 W", goalText: "262 W", detail: "3,4 W/kg, doel 3,6 W/kg" },
  { key: "duur", name: "Duurvermogen", plain: "Hoe sterk je blijft na uren rijden", start: 86, now: 91, goal: 95, unit: "%", nowText: "91%", goalText: "95%", detail: "Na 2.000 kJ hou je 91% van je frisse 20 min vast · langste rit 3u10" },
  { key: "explosief", name: "Explosiviteit", plain: "Hoe hard je kan aanzetten", start: 580, now: 625, goal: 660, unit: "W", nowText: "625 W", goalText: "660 W", detail: "Beste 30 s van de laatste 90 dagen · 15 s 840 W · 2 min 392 W" },
];
export const ABILITY_INFO = [
  "Drempelvermogen schatten we uit je beste inspanningen van 5 tot 60 minuten.",
  "Duurvermogen vergelijkt je beste 20 minuten na 2.000 kJ met je frisse 20 minuten. Dat meten is nog een hypothese.",
  "Explosiviteit is je beste 15 s, 30 s en 2 min.",
  "Je doelwaarden komen uit je doelcategorie: korte hellingen en klassiekers.",
  "De balk loopt van je begin van het seizoen tot je doel.",
];
// MOCK power profile (r4 §2.3.3): axes, now (90 days), season best, what the goal asks, PR dates.
export const POWER_PROFILE = {
  axes: ["15 s", "30 s", "2 min", "5 min", "10 min", "20 min"],
  // "Nu" = best of the last 90 days (since 9 dec); the season runs from 1 October. Two records are older than 90 days.
  now: [840, 625, 392, 304, 276, 262],
  season: [840, 640, 392, 304, 285, 262],
  goal: [860, 660, 410, 315, 290, 270],
  prDate: ["3 feb", "12 okt", "6 maart", "6 maart", "2 nov", "27 feb"],
};
export const GOAL_FACTS = [
  "Langste rit 3u10 van de ± 5u30 die je doel vraagt.",
  "Je beste 5 minuten: 304 W. De Oude Kwaremont duurt bij jou ± 4 minuten.",
  "Je frisheid op 3 april komt in de goede zone.",
];

// Fitness / fatigue / freshness (CTL 42 d, ATL 7 d). 84 days back + 25 days planned to the goal day. Deterministic.
export type FitnessPoint = { day: number; ctl: number; atl: number; tsb: number; load: number; planned: boolean };
const WEEK_PATTERN = [0.9, 1.3, 0, 1.1, 0, 0.6, 2.4]; // ma..zo relative load
const isRecoveryWeek = (d: number) => phaseAt(d).name === "Herstelweek";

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
    if (isRecoveryWeek(d)) load *= 0.55;
    if (d >= -8 && d <= -1) load *= 0.56; // MOCK: first week after the recovery week, kept light ("je bent uitgerust")
    if (d >= B_GOAL.day - 4 && d < B_GOAL.day) load *= 0.25; // MOCK mini-taper before the B-goal (r4 §4.3)
    if (d === B_GOAL.day) load = 110;
    if (d > B_GOAL.day && d <= B_GOAL.day + 2) load *= 0.5;
    if (taper) load *= d === GOAL.daysLeft ? 0 : 0.25;
    // Freshness of a day = yesterday's base − yesterday's fatigue (how you start the day), as in the PMC convention.
    const tsb = ctl - atl;
    ctl += (load - ctl) * kC;
    atl += (load - atl) * kA;
    pts.push({ day: d, ctl, atl, tsb, load, planned });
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
// The planned weeks sit near the top of the week goal band (≈ 400 kasseien), not wherever a forced CTL target would push them.
const sFwd = 400 / (WEEK_PATTERN.reduce((a, b) => a + b, 0) * 50);
export const FITNESS: FitnessPoint[] = simulate(sBack, sFwd);
export const FITNESS_GOAL_DAY = FITNESS[FITNESS.length - 1];
export const FRESH_BAND = { low: 5, high: 20 } as const; // [P]
export const fitnessAt = (day: number) => FITNESS.find((p) => p.day === day) ?? FITNESS[0];

// MOCK season calendar (Kalender grid, Zacht path): one training per day from the week pattern and the phase.
export type SeasonDay = { day: number; category: Category | "pr" | "doel"; status: "gereden" | "vandaag" | "gepland"; load: number };
const PATTERN: Category[] = ["duur", "sweetspot", "rust", "vo2max", "rust", "herstel", "lange-rit"];
const RECOVERY: Category[] = ["rust", "duur", "rust", "duur", "rust", "herstel", "duur"];
const TAPER: Category[] = ["rust", "sweetspot", "rust", "vo2max", "rust", "herstel", "duur"];
export const SEASON: SeasonDay[] = FITNESS.map((p) => {
  const dow = (((p.day + 1) % 7) + 7) % 7;
  const ph = phaseAt(p.day);
  let category: SeasonDay["category"] = (ph.name === "Herstelweek" ? RECOVERY : ph.key === "taper" ? TAPER : PATTERN)[dow];
  if (PR_MOMENTS.some((m) => m.day === p.day)) category = "pr";
  if (p.day === GOAL.daysLeft || p.day === B_GOAL.day) category = "doel";
  const status = p.day < 0 ? "gereden" : p.day === 0 ? "vandaag" : "gepland";
  return { day: p.day, category, status, load: Math.round(p.load) };
});
/** Rolling 7-day load (kasseien), for the Zacht path. */
export const rolling7 = (day: number) => SEASON.filter((s) => s.day > day - 7 && s.day <= day).reduce((a, s) => a + s.load, 0);

/** MOCK: the week goal band (kasseien per 7 days) the plan sets in each block. In the app this comes from the budget engine. */
export function weekGoalBand(day: number) {
  const ph = phaseAt(day);
  if (ph.name === "Herstelweek") return { lo: 200, hi: 290 };
  if (ph.key === "taper" || ph.key === "doel") return { lo: 80, hi: 220 };
  if (day >= B_GOAL.day - 4 && day <= B_GOAL.day + 2) return { lo: 200, hi: 340 }; // light days around the B-goal
  if (ph.key === "specifiek") return { lo: 300, hi: 420 };
  if (ph.key === "opbouw-1") return { lo: 300, hi: 410 };
  if (day >= -8 && day <= -2) return { lo: 220, hi: 330 }; // first week after the recovery week starts light
  return { lo: WEEK.goalLow, hi: WEEK.goalHigh };
}
/** The band for a rolling 7-day window ending on `day`: the mean of the week goal bands of those 7 days (MOCK). */
export function pathBand(day: number) {
  let lo = 0;
  let hi = 0;
  for (let d = day - 6; d <= day; d++) {
    const b = weekGoalBand(d);
    lo += b.lo / 7;
    hi += b.hi / 7;
  }
  return { lo, hi };
}
