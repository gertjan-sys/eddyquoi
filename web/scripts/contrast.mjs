// Prints the contrast table per direction (light + dark) as Markdown. `--write` puts the tables in docs/design-system.md.
import { readFileSync, writeFileSync } from "node:fs";
import { parseDirections, contrast, PAIRS, UI_PAIRS, DECORATION, DESIGN_SYSTEM } from "./tokens-lib.mjs";

const tables = {};
for (const d of Object.values(parseDirections())) {
  let t = `**Contrast ${d.name}** (WCAG AA: tekst ≥ 4,5:1, vormen ≥ 3:1)\n\n| Paar | Light | Dark |\n|---|---|---|\n`;
  const rows = [...PAIRS.map((p) => [...p, 4.5]), ...UI_PAIRS.map((p) => [p[0], p[1], `${p[2]} (vorm)`, 3]), ...DECORATION.map((p) => [p[0], p[1], p[2], 0])];
  for (const [fg, bg, label, min] of rows) {
    if (!d.color.light[fg]) continue;
    const cell = (mode) => {
      const r = contrast(d.color[mode][fg], d.color[mode][bg]);
      const mark = min === 0 ? "n.v.t." : r >= min ? "✅" : "❌";
      return `${r.toFixed(2).replace(".", ",")} ${mark}`;
    };
    t += `| ${label} (\`${fg}\` op \`${bg}\`) | ${cell("light")} | ${cell("dark")} |\n`;
  }
  tables[d.name] = t;
  console.log("\n" + t);
}
if (process.argv.includes("--write")) {
  let md = readFileSync(DESIGN_SYSTEM, "utf8");
  for (const [name, t] of Object.entries(tables)) {
    // Replace from the "**Contrast <name>**" line up to the next blank line after the table (or the next heading).
    const re = new RegExp(`\\*\\*Contrast ${name}\\*\\*[^\\n]*\\n(\\n\\|[^\\n]*\\n)*\\n?(\\|[^\\n]*\\n)*`);
    if (!re.test(md)) throw new Error(`no contrast block for ${name}`);
    md = md.replace(re, t + "\n");
  }
  writeFileSync(DESIGN_SYSTEM, md);
}
