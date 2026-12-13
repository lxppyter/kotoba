import { createEmptyCard, fsrs, generatorParameters, Rating, State, type Card, type Grade } from "ts-fsrs";

// localStorage'da tarihler sayı (ms) olarak tutulur
export type StoredCard = Omit<Card, "due" | "last_review"> & { due: number; last_review?: number };

const scheduler = fsrs(generatorParameters({ enable_fuzz: true, request_retention: 0.9 }));
export const GRADES: Grade[] = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy];

const toInput = (c: StoredCard | undefined, now: Date) =>
  c ? { ...c, last_review: c.last_review ?? null } : createEmptyCard(now);

const store = (c: Card): StoredCard => ({ ...c, due: +c.due, last_review: c.last_review ? +c.last_review : undefined });

export function review(c: StoredCard | undefined, g: Grade, now = new Date()): StoredCard {
  return store(scheduler.next(toInput(c, now), now, g).card);
}

function fmt(ms: number) {
  const MIN = 60000, DAY = 86400000;
  if (ms < 3600000) return Math.max(1, Math.round(ms / MIN)) + " dk";
  if (ms < DAY) return Math.round(ms / 3600000) + " sa";
  const d = Math.round(ms / DAY);
  if (d < 31) return d + " g";
  if (d < 365) return +(d / 30).toFixed(1) + " ay";
  return +(d / 365).toFixed(1) + " yıl";
}

// Düğmelerde gösterilecek tahmini aralıklar
export function preview(c: StoredCard | undefined, now = new Date()): string[] {
  const p = scheduler.repeat(toInput(c, now), now);
  return GRADES.map((g) => fmt(+p[g].card.due - +now));
}

export type Status = "new" | "learning" | "young" | "mature";
export function statusOf(c?: StoredCard): Status {
  if (!c || c.state === State.New) return "new";
  if (c.state === State.Learning || c.state === State.Relearning) return "learning";
  return c.stability >= 21 ? "mature" : "young";
}
export const STATUS_TR: Record<Status, string> = { new: "yeni", learning: "öğreniliyor", young: "genç", mature: "oturmuş" };
