// Prints the contrast table per direction (light + dark) as Markdown.
import { parseDirections, contrast, PAIRS } from "./tokens-lib.mjs";

for (const d of Object.values(parseDirections())) {
  console.log(`\n**Contrast ${d.key.toUpperCase()} ${d.name}**\n\n| Paar | Light | Dark |\n|---|---|---|`);
  for (const [fg, bg, label] of PAIRS) {
    const cell = (mode) => {
      const r = contrast(d.color[mode][fg], d.color[mode][bg]);
      return `${r.toFixed(2)}:1 ${r >= 4.5 ? "✅" : "❌"}`;
    };
    console.log(`| ${label} | ${cell("light")} | ${cell("dark")} |`);
  }
}
