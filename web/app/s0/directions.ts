export const DIRECTIONS = {
  a: { key: "a", name: "Het pad", pitch: "Je week is een weg met bermen. Blijf je tussen de bermen, dan zit het goed." },
  b: { key: "b", name: "De bidon", pitch: "Je week is een bidon die zich vult. De streepjes tonen waar het goed zit." },
  c: { key: "c", name: "Het wegbord", pitch: "Je week is een wegbord met een meter, in de taal van de col-bordjes." },
} as const;

export type DirKey = keyof typeof DIRECTIONS;
export const DIR_KEYS = Object.keys(DIRECTIONS) as DirKey[];
export const isDirKey = (v: string): v is DirKey => v in DIRECTIONS;
