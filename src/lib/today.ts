import { nextDayAt, shuffled } from "./daily";
import type { AppState } from "./store";
import { STUDYABLE } from "./words";

const IDS = STUDYABLE.map((w) => w.id);
const KNOWN_ID = new Set(IDS);
const ACADEMIC = new Set(STUDYABLE.filter((w) => w.src.includes("Akademik")).map((w) => w.id));
export const academicLeft = (s: AppState) => [...ACADEMIC].filter((id) => !s.cards[id]).length;
let cache = { key: "", order: [] as string[] };
// Yeni kelimelerin bugünkü karışık sırası: kişiye ve güne özel, akademik kelimeler önce
const orderOf = (s: AppState) => {
  const key = s.seed + s.day;
  if (cache.key !== key) {
    const all = shuffled(IDS, key);
    cache = { key, order: [...all.filter((id) => ACADEMIC.has(id)), ...all.filter((id) => !ACADEMIC.has(id))] };
  }
  return cache.order;
};

// Bugün kalanlar: önce tekrar zamanı gelenler, kalan yere yeni kelimeler
export function todayLeft(s: AppState): string[] {
  const room = Math.max(0, s.settings.perDay - s.done.length);
  const done = new Set(s.done);
  const end = nextDayAt(s.day);
  const due = Object.keys(s.cards)
    .filter((id) => s.cards[id].due < end && !done.has(id) && KNOWN_ID.has(id))
    .sort((a, b) => s.cards[a].due - s.cards[b].due)
    .slice(0, room);
  const fresh: string[] = [];
  for (const id of orderOf(s)) {
    if (due.length + fresh.length >= room) break;
    if (!s.cards[id]) fresh.push(id);
  }
  return [...due, ...fresh];
}
