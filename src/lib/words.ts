export type Word = {
  id: string;
  w: string;
  tr: string;
  d: string;
  src: string[];
  pos?: string; // söz türleri, ör. "n,v"
  lvl?: string; // CEFR seviyesi
  syn?: string[];
  ant?: string[];
  hom?: string[];
  pv?: string[];
  idiom?: string[];
  note?: string;
  ex?: string;
};

// src/data altındaki her JSON bir kelime listesidir (akademik.json, genel.json ...). Aynı kelime birleşir.
const lists = import.meta.glob<Word[]>("../data/*.json", { eager: true, import: "default" });
const map = new Map<string, Word>();
for (const list of Object.values(lists)) {
  for (const w of list) {
    const cur = map.get(w.id);
    if (!cur) { map.set(w.id, { ...w, src: [...w.src] }); continue; }
    for (const s of w.src) if (!cur.src.includes(s)) cur.src.push(s);
    if (!cur.tr && w.tr) cur.tr = w.tr;
    if (!cur.d && w.d) cur.d = w.d;
    if (!cur.pos && w.pos) cur.pos = w.pos;
    if (!cur.lvl && w.lvl) cur.lvl = w.lvl;
  }
}

export const WORDS: Word[] = [...map.values()].sort((a, b) => a.w.localeCompare(b.w));
export const BY_ID = map;

// Türkçe anlamı olmayan kelimeler karta girmez
export const STUDYABLE = WORDS.filter((w) => w.tr);