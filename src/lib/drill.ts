import { BAGLAC, ESLESMELI } from "../data/drills/baglac.ts";
import { FIIL } from "../data/drills/fiil.ts";
import { PREPOSITION } from "../data/drills/preposition.ts";
import { ZARF } from "../data/drills/zarf.ts";
import { dayKey, nextDayAt, shuffled } from "./daily.ts";
import { review, type StoredCard } from "./srs.ts";

export const DECKS = {
  baglac: ["Bağlaçlar", "Cümlede hangi ilişkiyi kurduğunu, ardından ne geldiğini bil."],
  zarf: ["Zarflar", "Aynı anlama gelen zarfları birlikte öğren."],
  preposition: ["Preposition kalıpları", "Fiil, sıfat ve isimlerin yanına gelen preposition'lar."],
  fiil: ["Irregular verbs", "V2 ve V3 hâlini yazarak çalış."],
} as const;
export type Deck = keyof typeof DECKS;
export const DECK_IDS = Object.keys(DECKS) as Deck[];
export const NEW_PER_DECK = 10; // her desteden günde en çok bu kadar yeni kalıp

export type Drill = {
  id: string;
  deck: Deck;
  kind: "rel" | "fill" | "syn" | "form";
  g: string;       // grup başlığı
  w: string;       // kalıbın kendisi
  tr: string;
  s?: string;      // örnek cümle: [ ] vurgulu yer, ---- boşluk
  use?: string;    // ardından ne gelir
  ans: string[];   // doğru cevap; form kartında V2 ve V3
  alt: string[];   // yanlış seçenek yapılmayacaklar
  same?: string[]; // aynı anlamdaki zarflar
  near?: string;   // zarf başlığının yakınlık harfi
};

const REL: Record<string, string> = {
  "Zıtlık": "Zıtlık: beklenenin tersi", "Ekleme": "Ekleme: yeni bir bilgi", "Sebep": "Sebep: nedenini söyler",
  "Sonuç": "Sonuç: ne olduğunu söyler", "Zaman": "Zaman: ne zaman olduğunu söyler", "Koşul": "Koşul: neye bağlı olduğunu söyler",
  "Amaç": "Amaç: ne için yapıldığını söyler", "Benzerlik ve örnek": "Benzerlik ya da örnek",
};

// "## Başlık" satırları grup, öteki satırlar "|" ile ayrılmış alanlardır
function rows(text: string) {
  let g = "";
  const out: { g: string; f: string[] }[] = [];
  for (const line of text.split("\n").map((l) => l.trim()).filter(Boolean)) {
    if (line.startsWith("## ")) g = line.slice(3);
    else out.push({ g, f: line.split("|").map((x) => x.trim()) });
  }
  return out;
}
const list = (s = "") => s.split(",").map((x) => x.trim()).filter(Boolean);

const fill = (deck: Deck, g: string, [w, ans, tr, s, alt]: string[]): Drill =>
  ({ id: `${deck}:${w}`, deck, kind: "fill", g, w, tr, s, ans: [ans], alt: list(alt) });

export const DRILLS: Drill[] = [
  ...rows(BAGLAC).map(({ g, f: [w, use, tr, s, alt] }): Drill =>
    ({ id: `baglac:${w}`, deck: "baglac", kind: "rel", g, w, use, tr, s, ans: [REL[g]], alt: list(alt).map((x) => REL[x]) })),
  ...rows(ESLESMELI).map(({ f }) => fill("baglac", "Eşleşmeli", f)),
  ...rows(ZARF).flatMap(({ g, f: [tr, words, s] }) => {
    const [head, near] = g.split(" @"), same = list(words);
    return same.map((w): Drill => ({ id: `zarf:${w}`, deck: "zarf", kind: "syn", g: head, near, w, tr, s, same, ans: same.filter((x) => x !== w), alt: [] }));
  }),
  ...rows(PREPOSITION).map(({ g, f }) => fill("preposition", g, f)),
  ...rows(FIIL).map(({ g, f: [w, v2, v3, tr] }): Drill =>
    ({ id: `fiil:${w}`, deck: "fiil", kind: "form", g, w, tr, ans: [v2, v3], alt: [] })),
];
export const DRILL_BY_ID = new Map(DRILLS.map((d) => [d.id, d]));

const PREPS = ["in", "on", "for", "of", "to", "with", "from", "about", "at", "by", "against", "into", "without"];
const PAIRS = ["nor", "and", "or", "but also", "than", "that", "so", "as", "when", "to"];

// Beş seçenek; yerleri her gün değişir
export function options(d: Drill, day = dayKey()): string[] {
  const pick = (pool: string[], right: string) =>
    shuffled([right, ...shuffled(pool.filter((x) => !d.ans.includes(x) && !d.alt.includes(x)), d.id).slice(0, 4)], d.id + day);
  if (d.kind === "rel") return pick(Object.values(REL), d.ans[0]);
  if (d.kind === "fill") return pick(d.deck === "baglac" ? PAIRS : d.g === "Preposition + noun" ? [...PREPS, "under", "over"] : PREPS, d.ans[0]);
  // Zarf: yanlışların her biri anlamca uzak, ayrı bir gruptan
  const groups = new Map(DRILLS.filter((x) => x.kind === "syn" && x.near !== d.near).map((x) => [x.tr, x.same!]));
  const wrong = shuffled([...groups.keys()], d.id + day).slice(0, 4).map((g) => shuffled(groups.get(g)!, d.id + day)[0]);
  return shuffled([shuffled(d.ans, d.id + day)[0], ...wrong], d.id + day);
}

const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
export const formOk = (right: string, typed: string) => right.split("/").includes(clean(typed)) || clean(typed) === right;
export const isRightDrill = (d: Drill, given: string[]) =>
  d.kind === "form" ? d.ans.every((a, i) => formOk(a, given[i] ?? "")) : d.ans.includes(given[0]);

export type DrillState = { cards: Record<string, StoredCard>; day: string; fresh: Partial<Record<Deck, number>> };
export const emptyDrill = (): DrillState => ({ cards: {}, day: "", fresh: {} });

// Bugün kalanlar: zamanı gelen tekrarlar, sonra destenin kalan yeni hakkı
export function drillsLeft(s: DrillState, decks: readonly Deck[], day: string, seed: string): string[] {
  const end = nextDayAt(day);
  const due = DRILLS.filter((d) => decks.includes(d.deck) && s.cards[d.id]?.due < end)
    .sort((a, b) => s.cards[a.id].due - s.cards[b.id].due).map((d) => d.id);
  const fresh = decks.flatMap((k) => {
    const room = NEW_PER_DECK - (s.day === day ? s.fresh[k] ?? 0 : 0);
    return shuffled(DRILLS.filter((d) => d.deck === k).map((d) => d.id), seed + k).filter((id) => !s.cards[id]).slice(0, Math.max(0, room));
  });
  return [...due, ...shuffled(fresh, seed + day)];
}

export function answerDrill(s: DrillState, d: Drill, right: boolean, day: string, now = new Date()): DrillState {
  const fresh = s.day === day ? { ...s.fresh } : {};
  if (!s.cards[d.id]) fresh[d.deck] = (fresh[d.deck] ?? 0) + 1;
  return { day, fresh, cards: { ...s.cards, [d.id]: review(s.cards[d.id], right, now) } };
}
