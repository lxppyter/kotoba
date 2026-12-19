// Kullanım: npm run import:genel
// Girdi: source/genel.txt, her satır "kelime|söz türleri|...". Yalnız ilk iki alan kullanılır.
// Çıktı: src/data/genel.json -> akademik listede olmayan kelimeler
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const academic = existsSync("src/data/akademik.json")
  ? new Set(JSON.parse(readFileSync("src/data/akademik.json", "utf8")).map((w) => w.id))
  : new Set();

// Yazılmış anlam ve seviyeler korunur
const OUT = "src/data/genel.json";
const old = new Map(existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")).map((w) => [w.id, w]) : []);

const out = [];
const seen = new Set();
for (const line of readFileSync("source/genel.txt", "utf8").split(/\r?\n/)) {
  const [w, pos] = line.split("|").map((s) => (s ?? "").trim());
  const id = w?.toLowerCase();
  if (!id || seen.has(id) || academic.has(id)) continue;
  seen.add(id);
  out.push({ tr: "", d: "", ...old.get(id), id, w, src: ["Genel"], pos });
}
writeFileSync(OUT, JSON.stringify(out));
console.log(`genel.json: ${out.length} kelime`);
