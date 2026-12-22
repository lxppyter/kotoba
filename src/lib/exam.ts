import { WHY } from "../data/exams/aciklama.ts";
import DENEMELER from "../data/exams/denemeler.json" with { type: "json" };
import KONU from "../data/exams/konu.json" with { type: "json" };
import { SEVIYE } from "../data/exams/seviye.ts";
import { dayKey, nextDayAt, shuffled } from "./daily.ts";
import { lessonFor, LESSONS, TYPES } from "./lesson.ts";
import { isReading, PASSAGES } from "./reading.ts";
import { review, type StoredCard } from "./srs.ts";

export type Question = {
  id: string;
  p: Part;
  t: string;      // konu
  text?: string;  // paragraf, cloze metni ya da diyalog
  q: string;
  a: string[];
  c?: number;     // verilirse seçenekler karıştırılmaz ve doğru cevap budur; yoksa a[0]
  why: string;    // açıklaması henüz yazılmamış denemelerde boştur
};

// Sınavdaki sırayla bölümler ve soru sayıları
export const PARTS = {
  kelime: ["Kelime bilgisi", 6],
  gramer: ["Dil bilgisi", 10],
  cloze: ["Cloze test", 10],
  tamamlama: ["Cümle tamamlama", 10],
  ceviri: ["Çeviri", 6],
  paragraf: ["Paragraf", 20],
  diyalog: ["Diyalog tamamlama", 5],
  yakin: ["Anlamca en yakın cümle", 4],
  partamam: ["Paragraf tamamlama", 4],
  butunluk: ["Anlatım bütünlüğü", 5],
} as const satisfies Record<string, readonly [string, number]>;
export type Part = keyof typeof PARTS;

export type Test = { id: string; title: string; minutes: number; qs: Question[] };
// Denemeler ve konu testleri; ortak metinler bir kez yazılır, x metnin yeridir
type Packed = { id: string; title: string; minutes: number; texts: string[]; qs: { n: number | string; p: string; t: string; q: string; a: string[]; c: number; x?: number }[] };
const unpack = (t: Packed): Test => ({
  id: t.id, title: t.title, minutes: t.minutes,
  qs: t.qs.map((q) => ({ id: `${t.id}-${q.n}`, p: q.p as Part, t: q.t, q: q.q, a: q.a, c: q.c, why: WHY.get(`${t.id}-${q.n}`) ?? "", ...(q.x !== undefined && { text: t.texts[q.x] }) })),
});
export const PAST: Test[] = (DENEMELER as Packed[]).map(unpack).reverse();
// Konu testleri: her biri tek bir konuyu ya da soru tipini süreli çalıştırır
export const KONU_TESTS: Test[] = (KONU as Packed[]).map(unpack);
export const TESTS: Test[] = [{ id: "seviye", title: "Seviye testi", minutes: 180, qs: SEVIYE }, ...PAST, ...KONU_TESTS];
export const testOf = (id: string) => TESTS.find((t) => t.id === id);
export const Q_BY_ID = new Map([...TESTS, ...LESSONS, ...TYPES, ...PASSAGES].flatMap((t) => t.qs).map((q) => [q.id, q]));

export { daysLeft, TARGET } from "./daily.ts";

export type Answers = Record<string, number>; // soru -> seçilen şıkkın a[] içindeki yeri
export type Run = { test: string; start: number; at: number; ans: Answers };
export type ExamState = {
  run?: { test: string; start: number; ans: Answers }; // süren test
  runs: Run[];                                          // biten testler
  miss: Record<string, StoredCard>;                     // yanlış defteri
  seen?: Record<string, number>;                        // ders sorusu -> son cevaplandığı zaman
};
export const emptyExam = (): ExamState => ({ runs: [], miss: {} });

export const correctOf = (q: Question) => q.c ?? 0;
export const isRight = (q: Question, ans: Answers) => ans[q.id] === correctOf(q);

// Ekrandaki seçenek sırası: soruya bağlı, her açılışta aynı
export const optionOrder = (q: Question) =>
  q.c !== undefined ? q.a.map((_, i) => i) : shuffled(q.a.map((_, i) => String(i)), q.id).map(Number);

export function score(qs: Question[], ans: Answers) {
  const right = qs.filter((q) => isRight(q, ans)).length;
  return { right, total: qs.length, points: (right / qs.length) * 100 };
}

export const endsAt = (run: { test: string; start: number }) => run.start + testOf(run.test)!.minutes * 60000;

// Testi bitirir; yanlış ve boş sorular deftere girer, ertesi gün yeniden sorulur
export function finish(e: ExamState, now = Date.now()): ExamState {
  if (!e.run) return e;
  const { test, start, ans } = e.run;
  const miss = { ...e.miss };
  for (const q of testOf(test)!.qs) if (!isRight(q, ans)) miss[q.id] = review(miss[q.id], false, new Date(now));
  return { runs: [...e.runs, { test, start, at: Math.min(now, endsAt(e.run)), ans }], miss };
}

// Yanlış, o sorunun değil konunun ya da soru tipinin eksiğidir: defter aynı dersten, en uzun süredir görülmeyen soruyu sorar.
// Kelimede eksik olan kelimenin kendisidir; orada aynı soru gelir. Okuma sorusu da metniyle birlikte aynen gelir.
const BY_TOPIC: Part[] = ["gramer", "cloze", "tamamlama", "yakin"];
export const lessonOfQ = (q: Question) => isReading(q) ? undefined : (BY_TOPIC.includes(q.p) ? lessonFor(q.t) : undefined)
  ?? (["kelime", "gramer", "cloze"].includes(q.p) ? undefined : TYPES.find((l) => l.id === q.p));
export function askFor(e: ExamState, id: string): Question {
  const q = Q_BY_ID.get(id)!, l = lessonOfQ(q);
  if (!l) return q;
  const at = (x: Question) => e.seen?.[x.id] ?? 0;
  const pool = [...l.extra, ...l.qs].filter((x) => x.id !== id), same = pool.filter((x) => x.t === q.t);
  return (same.length >= 3 ? same : pool).reduce((a, b) => (at(b) < at(a) ? b : a));
}

export const dueMisses = (e: ExamState, day = dayKey()) =>
  Object.keys(e.miss)
    .filter((id) => Q_BY_ID.has(id) && e.miss[id].due < nextDayAt(day))
    .sort((a, b) => e.miss[a].due - e.miss[b].due);
