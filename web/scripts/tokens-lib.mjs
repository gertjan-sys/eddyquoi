// Reads the S0 token blocks from docs/design-system.md (the single source of tokens, ADR-008).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
export const DESIGN_SYSTEM = path.resolve(here, "../../docs/design-system.md");

const ROW = /^\|\s*`([a-z0-9.-]+)`\s*\|(.+)\|\s*$/;

export function parseDirections(markdown = readFileSync(DESIGN_SYSTEM, "utf8")) {
  const start = markdown.indexOf("## Richtingen in S0");
  const end = markdown.indexOf("## Archief");
  if (start < 0 || end < 0) throw new Error("design-system.md: sections 'Richtingen in S0' / 'Archief' not found");
  const section = markdown.slice(start, end);
  const parts = section.split(/^### Richting /m).slice(1);
  const directions = {};
  for (const part of parts) {
    const key = part.slice(0, 1).toLowerCase();
    const name = part.split("\n")[0].split(":")[1].trim();
    const d = { key, name, color: { light: {}, dark: {} }, font: {}, type: {}, radius: {}, shadow: { light: {}, dark: {} }, motion: {} };
    for (const line of part.split("\n")) {
      const m = line.match(ROW);
      if (!m) continue;
      const [group, ...rest] = m[1].split(".");
      const name2 = rest.join(".");
      const cells = m[2].split("|").map((c) => c.trim());
      if (group === "color") {
        d.color.light[name2] = cells[0];
        d.color.dark[name2] = cells[1];
      } else if (group === "font") {
        d.font[name2] = { family: cells[0], license: cells[1] };
      } else if (group === "type") {
        d.type[name2] = { px: parseFloat(cells[0]), lineHeight: cells[1], weight: cells[2] };
      } else if (group === "radius") {
        d.radius[name2] = parseFloat(cells[0]);
      } else if (group === "shadow") {
        d.shadow.light[name2] = cells[0];
        d.shadow.dark[name2] = cells[1];
      } else if (group === "motion") {
        d.motion[name2] = { ms: parseFloat(cells[0]), easing: cells[1] };
      }
    }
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

// Every text/background pair the pages use. [foreground, background, label]
export const PAIRS = [
  ["text", "bg", "tekst op achtergrond"],
  ["text", "surface", "tekst op kaart"],
  ["text-muted", "bg", "grijze tekst op achtergrond"],
  ["text-muted", "surface", "grijze tekst op kaart"],
  ["text", "signature-soft", "tekst op gekozen optie"],
  ["text-muted", "signature-soft", "grijze tekst op gekozen optie"],
  ["signature", "surface", "signatuur als tekst op kaart"],
  ["signature", "bg", "signatuur als tekst op achtergrond"],
  ["on-signature", "signature", "tekst op knop"],
  ["on-z1", "z1", "label op Z1"],
  ["on-z2", "z2", "label op Z2"],
  ["on-z3", "z3", "label op Z3"],
  ["success", "surface", "succes op kaart"],
  ["warning", "surface", "let op op kaart"],
  ["danger", "surface", "fout op kaart"],
];

// Graphic shapes (WCAG 1.4.11, ≥ 3:1): the band edge and the fill of the motif must stand out from the track.
export const UI_PAIRS = [
  ["text-muted", "track", "bandrand op lege baan"],
  ["text-muted", "signature-soft", "bandrand op bandvlak"],
  ["signature", "track", "gevuld deel op lege baan"],
];
