// Prints the contrast table per direction (light + dark) as Markdown.
import { parseDirections, contrast, PAIRS, UI_PAIRS, DECORATION } from "./tokens-lib.mjs";

for (const d of Object.values(parseDirections())) {
  console.log(`\n**Contrast ${d.name}** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)\n\n| Paar | Light | Dark |\n|---|---|---|`);
  const rows = [...PAIRS.map((p) => [...p, 4.5]), ...UI_PAIRS.map((p) => [p[0], p[1], `${p[2]} (vorm)`, 3]), ...DECORATION.map((p) => [p[0], p[1], p[2], 0])];
  for (const [fg, bg, label, min] of rows) {
    const cell = (mode) => {
      const r = contrast(d.color[mode][fg], d.color[mode][bg]);
      const mark = min === 0 ? "n.v.t." : r >= min ? "✅" : "❌";
      return `${r.toFixed(2).replace(".", ",")} ${mark}`;
    };
    console.log(`| ${label} (\`${fg}\` op \`${bg}\`) | ${cell("light")} | ${cell("dark")} |`);
  }
}
