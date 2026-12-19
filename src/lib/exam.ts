import { SEVIYE } from "../data/exams/seviye.ts";
import { dayKey, EXAM_DAY, nextDayAt, shuffled } from "./daily.ts";
import { lessonFor, LESSONS } from "./lesson.ts";
import { review, type StoredCard } from "./srs.ts";

export type Question = {
  id: string;
  p: Part;
  t: string;      // konu
  text?: string;  // paragraf, cloze metni ya da diyalog
  q: string;
  a: string[];
  c?: number;     // verilirse seçenekler karıştırılmaz ve doğru cevap budur; yoksa a[0]
  why: string;
};

// YDS'deki sırayla bölümler ve soru sayıları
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
export const TESTS: Test[] = [{ id: "seviye", title: "Seviye testi", minutes: 180, qs: SEVIYE }];
export const testOf = (id: string) => TESTS.find((t) => t.id === id);
export const Q_BY_ID = new Map([...TESTS, ...LESSONS].flatMap((t) => t.qs).map((q) => [q.id, q]));

export const TARGET = 95;
export { EXAM_DAY };
export const daysLeft = (day = dayKey()) => Math.max(0, (Date.parse(EXAM_DAY) - Date.parse(day)) / 86400000);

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

// Gramerde yanlış, o sorunun değil konunun eksiğidir: defter aynı dersten, en uzun süredir görülmeyen soruyu sorar.
// Kelime, çeviri ve paragraf sorularının dersi yoktur; onlarda sorunun kendisi gelir.
const BY_TOPIC: Part[] = ["gramer", "cloze", "tamamlama", "yakin"];
export const lessonOfQ = (q: Question) => (BY_TOPIC.includes(q.p) ? lessonFor(q.t) : undefined);
export function askFor(e: ExamState, id: string): Question {
  const q = Q_BY_ID.get(id)!, l = lessonOfQ(q);
  if (!l) return q;
  const at = (x: Question) => e.seen?.[x.id] ?? 0;
  return [...l.extra, ...l.qs].filter((x) => x.id !== id).reduce((a, b) => (at(b) < at(a) ? b : a));
}

export const dueMisses = (e: ExamState, day = dayKey()) =>
  Object.keys(e.miss)
    .filter((id) => Q_BY_ID.has(id) && e.miss[id].due < nextDayAt(day))
    .sort((a, b) => e.miss[a].due - e.miss[b].due);
