import { BAGLAC, ESLESMELI } from "../data/drills/baglac.ts";
import { FIIL } from "../data/drills/fiil.ts";
import { PHRASAL } from "../data/drills/phrasal.ts";
import { PREPOSITION } from "../data/drills/preposition.ts";
import { ZARF } from "../data/drills/zarf.ts";
import { dayKey, nextDayAt, shuffled } from "./daily.ts";
import { review, type StoredCard } from "./srs.ts";

export const DECKS = {
  baglac: ["Bağlaçlar", "Cümlede hangi ilişkiyi kurduğunu, ardından ne geldiğini bil."],
  phrasal: ["Phrasal verbs", "En sık çıkandan başlar. Önce anlamını, sonra fiilin kendisini bul."],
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
  kind: "rel" | "mean" | "fill" | "syn" | "form";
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

// Seçenekte görünen yazı: "hardly when (hardly ... when)" -> "hardly ... when", "since (zaman)" -> "since"
export const plain = (w: string) => /\((.+ \.\.\. .+)\)/.exec(w)?.[1] ?? w.replace(/ \(.+\)$/, "");

const fill = (deck: Deck, g: string, [w, ans, tr, s, alt]: string[]): Drill =>
  ({ id: `${deck}:${w}`, deck, kind: "fill", g, w, tr, s, ans: [ans], alt: list(alt) });

export const DRILLS: Drill[] = [
  ...rows(BAGLAC).map(({ g, f: [w, use, tr, s, alt] }): Drill =>
    ({ id: `baglac:${w}`, deck: "baglac", kind: "rel", g, w, use, tr, s, ans: [REL[g], plain(w)], alt: list(alt).map((x) => REL[x]) })),
  ...rows(ESLESMELI).map(({ f }) => fill("baglac", "Eşleşmeli", f)),
  ...rows(PHRASAL).map(({ g, f: [w, tr, s] }): Drill => ({ id: `phrasal:${w}`, deck: "phrasal", kind: "mean", g, w, tr, s, ans: [tr, w], alt: [] })),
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

// Anlamca yakın fiiller birbirine yanlış seçenek olmaz. Her satır bir anlam ailesi.
const FAMILIES = [
  "başla koyul giriş atılmak", "azal düş kıs küçül tasarruf inmek", "kaç uzaklaş firar sıvış tüy ayrıl kop çekil", "açıkla anlat aktar ileri sür öne sür ortaya koy belirt önermek dikkat çek",
  "aramak", "iyileş atlat üstesinden başa çık başar sağ çık", "atmak kurtul yok etmek kaldır kökünü elden çıkar silip sil", "bitir son ver tamamla tüken bitmek tüket sonuçlan kapat", "devam sürdür ilerle",
  "yol aç neden sebep doğur kaynaklan", "bağlı uymak uyum uyuş", "destekle savun arkasında yanında", "güven bel bağla medet yardım iste başvur", "oluş", "katıl", "incele gözden göz at araştır ele al üzerinden geç taramak takip", "ertele gecik",
  "dikkat göz kulak gözü açık", "karşı diren savuştur püskürt boyun savaş saldır", "vazgeç bırak cay", "ayak uydur yetiş arayı", "düşün değerlendir tart hesaba", "ilgilen bakmak bakım icabına", "teslim devret dağıt gönder yolla ver iletmek",
  "büyü art yüksel birik yığıl", "götür çal alıp almak", "gelmek çıkagel görünmek ortaya çık rast karşılaş bul", "tak giy kaldır koy", "anla kavra çöz öğren hesapla keşfet", "gitmek yola hareket", "kur inşa", "böl parça dağıl sök", "ilgili ilişki", "dönüş geç dön",
  "kandır kan alay", "küçümse küçük hor kötüle azarla", "hatırla geçmiş", "engel kapa dışarıda dışında dışarı hariç", "telafi karşılığ", "ayır biriktir kenara", "toplamak topla düzenle temizle hallet", "yaymak yayıl sız", "gerek", "yerine",
].map((f) => f.split(" "));
const parts = (tr: string) => tr.toLocaleLowerCase("tr").replace(/ \(.+?\)/g, "").split(",").map((x) => x.trim());
const close = (a: string, b: string) => {
  const x = parts(a), y = parts(b);
  return x.some((p) => y.includes(p)) || FAMILIES.some((f) => f.some((k) => a.includes(k)) && f.some((k) => b.includes(k)));
};

// Kart her tekrarda yön değiştirir: İngilizceden anlama, sonra anlamdan İngilizceye. Böylece cümle ezberlenmez.
export const turned = (d: Drill, reps: number) => (d.kind === "rel" || d.kind === "mean") && reps % 2 === 1;

const mixed = (ds: Drill[], seed: string) => shuffled(ds.map((x) => x.id), seed).map((id) => DRILL_BY_ID.get(id)!);

// Beş seçenek; yerleri her gün değişir
export function options(d: Drill, day = dayKey(), reps = 0): string[] {
  if (d.kind === "mean") {
    const far = mixed(DRILLS.filter((x) => x.kind === "mean" && !close(x.tr, d.tr)), d.id + day);
    if (!turned(d, reps)) return shuffled([d.tr, ...far.slice(0, 4).map((x) => x.tr)], d.id + day);
    // Sınavdaki gibi: yanlışlar aynı fiili ya da aynı edatı taşır
    const ends = (w: string) => { const p = w.split(" "); return [p[0], p.at(-1)!]; };
    const [v, p] = ends(d.w), like = (x: Drill) => ends(x.w)[0] === v || ends(x.w)[1] === p;
    return shuffled([d.w, ...[...far.filter(like), ...far.filter((x) => !like(x))].slice(0, 4).map((x) => x.w)], d.id + day);
  }
  if (turned(d, reps)) {
    const far = mixed(DRILLS.filter((x) => x.kind === "rel" && x.g !== d.g && !d.alt.includes(REL[x.g]) && plain(x.w) !== plain(d.w) && !parts(x.tr).some((t) => parts(d.tr).includes(t))), d.id + day);
    return shuffled([plain(d.w), ...new Set(far.map((x) => plain(x.w)))].slice(0, 5), d.id + day);
  }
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
    const ids = DRILLS.filter((d) => d.deck === k).map((d) => d.id);
    // Phrasal verb listesi sıklık sırasındadır, karıştırılmaz
    return (k === "phrasal" ? ids : shuffled(ids, seed + k)).filter((id) => !s.cards[id]).slice(0, Math.max(0, room));
  });
  return [...due, ...shuffled(fresh, seed + day)];
}

export function answerDrill(s: DrillState, d: Drill, right: boolean, day: string, now = new Date()): DrillState {
  const fresh = s.day === day ? { ...s.fresh } : {};
  if (!s.cards[d.id]) fresh[d.deck] = (fresh[d.deck] ?? 0) + 1;
  return { day, fresh, cards: { ...s.cards, [d.id]: review(s.cards[d.id], right, now) } };
}
