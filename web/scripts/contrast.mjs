// Prints the contrast table per direction (light + dark) as Markdown.
import { parseDirections, contrast, PAIRS, UI_PAIRS } from "./tokens-lib.mjs";

for (const d of Object.values(parseDirections())) {
  console.log(`\n**Contrast ${d.key.toUpperCase()} ${d.name}**\n\n| Paar | Light | Dark |\n|---|---|---|`);
  for (const [fg, bg, label, min] of [...PAIRS.map((p) => [...p, 4.5]), ...UI_PAIRS.map((p) => [p[0], p[1], `${p[2]} (vorm, ≥ 3:1)`, 3])]) {
    const cell = (mode) => {
      const r = contrast(d.color[mode][fg], d.color[mode][bg]);
      return `${r.toFixed(2)}:1 ${r >= min ? "✅" : "❌"}`;
    };
    console.log(`| ${label} | ${cell("light")} | ${cell("dark")} |`);
  }
}
