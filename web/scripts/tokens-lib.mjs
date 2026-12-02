// Reads the S0 token blocks from docs/design-system.md (the single source of tokens, ADR-008).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
export const DESIGN_SYSTEM = path.resolve(here, "../../docs/design-system.md");

const ROW = /^\|\s*`([a-z0-9.-]+)`\s*\|(.+)\|\s*$/;
const SHAPE_GROUPS = new Set(["radius", "rule", "line"]);

export function parseDirections(markdown = readFileSync(DESIGN_SYSTEM, "utf8")) {
  const start = markdown.indexOf("## Richtingen in S0");
  const end = markdown.indexOf("## Archief");
  if (start < 0 || end < 0) throw new Error("design-system.md: sections 'Richtingen in S0' / 'Archief' not found");
  const parts = markdown.slice(start, end).split(/^### Richting /m).slice(1);
  const directions = {};
  for (const part of parts) {
    const [key, name] = part.split("\n")[0].split(":").map((s) => s.trim());
    const d = { key, name, color: { light: {}, dark: {} }, compare: { light: {}, dark: {} }, font: {}, type: {}, shape: {}, motion: {} };
    for (const line of part.split("\n")) {
      const m = line.match(ROW);
      if (!m) continue;
      const [group, ...rest] = m[1].split(".");
      const token = rest.join(".");
      const cells = m[2].split("|").map((c) => c.trim());
      if (group === "color" || group === "compare") {
        d[group].light[token] = cells[0];
        d[group].dark[token] = cells[1];
      } else if (group === "font") {
        d.font[token] = { family: cells[0], license: cells[1] };
      } else if (group === "type") {
        d.type[token] = { px: parseFloat(cells[0]), lineHeight: cells[1], weight: cells[2], stretch: cells[3] };
      } else if (SHAPE_GROUPS.has(group)) {
        d.shape[`${group}-${token}`] = parseFloat(cells[0]);
      } else if (group === "motion") {
        d.motion[token] = { ms: parseFloat(cells[0]), easing: cells[1] };
      }
    }
    d.darkDefault = /donker is de standaard/i.test(part);
    directions[key] = d;
  }
  return directions;
}

// WCAG 2.1 relative luminance and contrast ratio.
function luminance(hex) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

// Text pairs the pages use: ≥ 4.5:1. [foreground, background, label]
export const PAIRS = [
  ["text", "bg", "tekst op achtergrond"],
  ["text", "surface", "tekst op kaart"],
  ["text-muted", "bg", "grijze tekst op achtergrond"],
  ["text-muted", "surface", "grijze tekst op kaart"],
  ["on-primary", "primary-fill", "tekst op primaire knop"],
  ["on-signature", "signature", "tekst op signatuur"],
  ["success", "bg", "op koers (tekst)"],
];
// Graphic shapes (WCAG 1.4.11): ≥ 3:1. Zones always also carry a text label and a height.
export const UI_PAIRS = [
  ["signature", "bg", "signatuur als vorm op achtergrond"],
  ["signature", "track", "gevuld deel op lege baan"],
  ["primary", "bg", "primaire knop (vlak of omtrek)"],
  ...["Z1 herstel", "Z2 duur", "Z3 tempo", "Z4 drempel", "Z5 VO2max", "Z6–7 anaeroob"].flatMap((label, i) => [
    [`z${i + 1}`, "surface", `${label} op kaart`],
    [`z${i + 1}`, "bg", `${label} op achtergrond`],
  ]),
];
// Pairs that may stay below 3:1 because they are pure decoration (documented, not tested).
export const DECORATION = [["line", "bg", "scheidingslijn / sliderbaan (de knop en het getal dragen de bediening)"], ["track", "bg", "lege baan (vorm wordt gedragen door de rand/het gevulde deel)"]];
