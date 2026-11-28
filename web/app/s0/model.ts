// Sample data and the band rule for the S0 direction pages. Same data for every direction (spec S0-merk).
// The real budget engine lives in backend planner later; this is presentation sample data only.

export const BAND = { low: 0.8, high: 1.2 } as const;
export const BUSY_FACTOR = 0.8;
const NORMAL_BUDGET = 300;
const DONE = 210;

export type Zone = 1 | 2 | 3;
export type Option = {
  id: string;
  emoji: string;
  kind: string;
  zone: Zone;
  zoneLabel: string;
  title: string;
  short: string;
  minutes: number;
  points: number;
  effect: string;
  note?: string;
};

export type Week = { busy: boolean; budget: number; done: number; options: Option[]; defaultId: string };

export function bandStatus(points: number, budget: number) {
  const ratio = points / budget;
  if (ratio < BAND.low) return { key: "room", word: "nog ruimte", ratio } as const;
  if (ratio <= BAND.high) return { key: "inside", word: "binnen de band", ratio } as const;
  return { key: "above", word: "boven de band", ratio } as const;
}

const REST: Option = {
  id: "rust",
  emoji: "😴",
  kind: "Rust",
  zone: 1,
  zoneLabel: "Z1 rust",
  title: "Rustdag",
  short: "rustdag",
  minutes: 0,
  points: 0,
  effect: "Rust telt mee. Je klimblok schuift naar morgen en je bent frisser.",
};

export function weekFor(busy: boolean): Week {
  if (busy) {
    return {
      busy,
      budget: Math.round(NORMAL_BUDGET * BUSY_FACTOR),
      done: DONE,
      defaultId: "kort",
      options: [
        {
          id: "kort",
          emoji: "⏱",
          kind: "Kort en pittig",
          zone: 3,
          zoneLabel: "Z3 pittig",
          title: "3×5 min tempo",
          short: "kort en pittig",
          minutes: 45,
          points: 40,
          effect: "Houdt je klimvorm warm. Je blijft binnen de band.",
          note: "Kan op de hometrainer",
        },
        { ...REST, effect: "Ook goed. Zondag rij je je lange rit fris." },
      ],
    };
  }
  return {
    busy,
    budget: NORMAL_BUDGET,
    done: DONE,
    defaultId: "klimblok",
    options: [
      {
        id: "klimblok",
        emoji: "⭐",
        kind: "Sleutelsessie",
        zone: 3,
        zoneLabel: "Z3 pittig",
        title: "Klimblok 4×6 min",
        short: "klimblok",
        minutes: 60,
        points: 60,
        effect: "Kies je dit, dan zit je binnen de band. Er staat nog 1 duurrit open.",
        note: "Kan op de hometrainer",
      },
      {
        id: "duurrit",
        emoji: "🚴",
        kind: "Duur",
        zone: 2,
        zoneLabel: "Z2 duur",
        title: "Rustige duurrit",
        short: "duurrit",
        minutes: 75,
        points: 55,
        effect: "Kies je dit, dan staat er deze week nog 1 klimblok open.",
      },
      REST,
    ],
  };
}

export const SCORE = {
  performance: { value: 72, change: "+6% in 8 weken", label: "Prestatie" },
  base: { value: 58, change: "+4 in 8 weken", label: "Trainingsbasis" },
  // Share of the week budget per week, last 8 weeks (week 4 was a busy week; week 8 is still running).
  weeks: [0.86, 0.95, 1.04, 0.74, 0.92, 1.0, 1.08, 0.7],
  insights: [
    { title: "Klimmen gaat beter", body: "+6% in 8 weken op 20 minuten. Je klimblokken werken.", why: "Je beste 20 minuten ging van 231 naar 245 watt. 5 van je 6 klimblokken reed je volledig." },
    { title: "Woon-werk telt mee", body: "38% van je trainingspunten kwam van je ritten naar het werk.", why: "Je reed deze maand 9 keer naar het werk, samen 456 van je ~1200 trainingspunten." },
    { title: "Fris voor zondag", body: "Je frisheid is goed. De laatste 2 klimmen kan je op tempo rijden.", why: "Na 2 rustigere dagen ben je frisser dan je weekgemiddelde. Zondag is je lange rit." },
  ],
} as const;
