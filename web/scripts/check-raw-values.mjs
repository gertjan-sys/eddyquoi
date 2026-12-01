// AC6: the S0 pages use only tokens. Fails on raw colours, Tailwind arbitrary values or raw sizes in class names.
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../app");
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = path.join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); });
walk(root);

const rules = [
  [/#[0-9a-fA-F]{3,8}\b/, "raw hex colour"],
  [/\brgba?\(|\bhsla?\(|\boklch\(/, "raw colour function"],
  [/className=[^>]*\b[a-z-]+-\[[^\]]+\]/, "Tailwind arbitrary value"],
  [/className=[^>]*\b\d+(px|rem)\b/, "raw size in class"],
  [/fontSize=["{]\d/, "raw font size in SVG (use the caption token)"],
];
const problems = [];
for (const f of files) {
  if (f.endsWith("tokens.generated.css") || !/\.(tsx?|css)$/.test(f)) continue;
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    if (line.trim().startsWith("//") || line.trim().startsWith("/*")) return;
    for (const [re, why] of rules) if (re.test(line)) problems.push(`${path.relative(root, f)}:${i + 1} ${why}: ${line.trim()}`);
  });
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`raw values: ${files.length} files clean`);
