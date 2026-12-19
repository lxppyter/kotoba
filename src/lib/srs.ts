import { createEmptyCard, fsrs, generatorParameters, Rating, type Card } from "ts-fsrs";
import { EXAM_DAY } from "./daily.ts";

// localStorage'da tarihler sayı (ms) olarak tutulur
export type StoredCard = Omit<Card, "due" | "last_review"> & { due: number; last_review?: number };

// Dakikalık adımlar kapalı: her kelime günde en çok bir kez sorulur, sonrası gün olarak planlanır
const scheduler = fsrs(generatorParameters({ enable_fuzz: true, enable_short_term: false, request_retention: 0.9 }));

const DAY = 86400000;
const EXAM = Date.parse(EXAM_DAY);

// Sıradaki tekrar sınavdan sonraya düşüyorsa sınavdan önceki son üç haftaya dağıtılır: her kart sınava taze girer
export function beforeExam(due: number, now: number) {
  const from = EXAM - 21 * DAY;
  if (due < EXAM - DAY || now >= from) return due;
  return Math.max(now + DAY, from + Math.random() * 19 * DAY);
}

// İlk görüşte bilinen kelime zaten biliniyordur (Easy); sonraki doğru cevaplar Good sayılır
export function review(c: StoredCard | undefined, knows: boolean, now = new Date()): StoredCard {
  const grade = !knows ? Rating.Again : c ? Rating.Good : Rating.Easy;
  const card = c ? { ...c, last_review: c.last_review ?? null } : createEmptyCard(now);
  const next = scheduler.next(card, now, grade).card;
  return { ...next, due: beforeExam(+next.due, +now), last_review: next.last_review ? +next.last_review : undefined };
}

// Kelimenin ne zaman geri geleceği
export function dueText(due: number, now = Date.now()) {
  const d = Math.round((due - now) / DAY);
  if (d <= 1) return "yarın";
  if (d < 31) return `${d} gün sonra`;
  if (d < 365) return `${Math.round(d / 30)} ay sonra`;
  return `${Math.round(d / 365)} yıl sonra`;
}
