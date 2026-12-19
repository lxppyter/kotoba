// Kullanım: npm run import:akademik  (ya da node tools/import-xlsx.mjs <xlsx> <çıktı.json> <etiket>)
// Sütunlar: A sıra, B kelime, C Türkçe anlam, D alan
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { inflateRawSync } from "node:zlib";

const [src, out, tag = "Akademik"] = process.argv.slice(2);
const buf = readFileSync(src);

function unzip(buf) {
  const files = {};
  let eocd = buf.length - 22;
  while (buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  for (let i = 0; i < count; i++) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extra = buf.readUInt16LE(p + 30);
    const comment = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + size);
    files[name] = (method === 8 ? inflateRawSync(raw) : raw).toString("utf8");
    p += 46 + nameLen + extra + comment;
  }
  return files;
}

const dec = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

const f = unzip(buf);
const strings = [...f["xl/sharedStrings.xml"].matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
  dec([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(""))
);

const words = [];
for (const row of f["xl/worksheets/sheet1.xml"].matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
  const cells = {};
  for (const c of row[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
    const v = c[3] && c[3].match(/<v>([\s\S]*?)<\/v>/);
    if (!v) continue;
    cells[c[1]] = /t="s"/.test(c[2]) ? strings[+v[1]] : dec(v[1]);
  }
  const w = (cells.B || "").trim();
  if (!w) continue;
  words.push({ w, tr: (cells.C || "").trim(), d: (cells.D || "").trim(), src: [tag] });
}

// Aynı kelime iki kez geçerse anlamları birleştir
const map = new Map();
for (const x of words) {
  const k = x.w.toLowerCase();
  if (!map.has(k)) map.set(k, x);
  else if (!map.get(k).tr.includes(x.tr)) map.get(k).tr += "; " + x.tr;
}
// Yazılmış seviyeler korunur
const lvl = new Map(existsSync(out) ? JSON.parse(readFileSync(out, "utf8")).map((x) => [x.id, x.lvl]) : []);
const list = [...map.values()].map((x) => {
  const id = x.w.toLowerCase();
  return { id, ...x, ...(lvl.get(id) && { lvl: lvl.get(id) }) };
});

writeFileSync(out, JSON.stringify(list));
console.log(`${words.length} satır, ${list.length} tekil kelime -> ${out}`);
