// Kullanım: npm run import:genel
// Girdi: source/genel.txt, her satır "kelime|söz türleri|...". Yalnız ilk iki alan kullanılır.
// Çıktı: src/data/genel.json -> YDS listesinde olmayan kelimeler
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const yds = existsSync("src/data/yds.json")
  ? new Set(JSON.parse(readFileSync("src/data/yds.json", "utf8")).map((w) => w.id))
  : new Set();

const out = [];
const seen = new Set();
for (const line of readFileSync("source/genel.txt", "utf8").split(/\r?\n/)) {
  const [w, pos] = line.split("|").map((s) => (s ?? "").trim());
  const id = w?.toLowerCase();
  if (!id || seen.has(id) || yds.has(id)) continue;
  seen.add(id);
  out.push({ id, w, tr: "", d: "", src: ["Genel"], pos });
}
writeFileSync("src/data/genel.json", JSON.stringify(out));
console.log(`genel.json: ${out.length} kelime`);
