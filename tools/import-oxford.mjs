// Kullanım: npm run import:oxford
// Girdi satırı: kelime|söz türleri (virgüllü)|CEFR seviyesi|3 ya da 5 (Oxford 3000 / 5000)
import { readFileSync, writeFileSync } from "node:fs";

const [src = "source/oxford.txt", out = "src/data/oxford.json"] = process.argv.slice(2);
const list = [];
const seen = new Set();
for (const line of readFileSync(src, "utf8").split(/\r?\n/)) {
  const [w, pos, lvl, t] = line.split("|").map((s) => (s ?? "").trim());
  if (!w || seen.has(w.toLowerCase())) continue;
  seen.add(w.toLowerCase());
  list.push({ id: w.toLowerCase(), w, tr: "", d: "", src: [t === "3" ? "Oxford 3000" : "Oxford 5000"], pos, lvl });
}
writeFileSync(out, JSON.stringify(list));
console.log(`${list.length} kelime -> ${out}`);
