import { useSyncExternalStore } from "react";
import { dayKey, nextDayAt, prevDay, shuffled } from "./daily";
import { emptyDrill, type DrillState } from "./drill";
import { emptyExam, endsAt, finish, type ExamState } from "./exam";
import type { LessonState } from "./lesson";
import { review, type StoredCard } from "./srs";
import { STUDYABLE } from "./words";

export type Settings = { perDay: number; theme: "light" | "dark" };
export type AppState = {
  seed: string;                      // cihaza özel: herkesin kelime sırası farklı
  day: string;                       // ekrandaki listenin günü
  done: string[];                    // bugün cevaplanan kelimeler
  cards: Record<string, StoredCard>; // FSRS kartları; kartı olmayan kelime yenidir
  log: Record<string, number>;       // gün -> verilen cevap sayısı
  backupAt?: number;                 // son yedeğin zamanı
  exam: ExamState;                   // sınavlar ve yanlış defteri
  drill: DrillState;                 // bağlaç, zarf, preposition ve fiil kartları
  lessons: LessonState;              // bitirilen gramer dersleri
  settings: Settings;
};

const KEY = "kotoba.v3";
const OLD_KEY = "kotoba.v2";

export const defaults = (): AppState => ({
  seed: Math.random().toString(36).slice(2, 10),
  day: dayKey(), done: [], cards: {}, log: {}, exam: emptyExam(), drill: emptyDrill(), lessons: {},
  settings: { perDay: 20, theme: "light" },
});

type OldState = {
  cards: Record<string, StoredCard>;
  log?: Record<string, { reviews: number }>;
  settings?: { newPerDay?: number; theme?: Settings["theme"] };
  seed?: string;
};

function fromOld(o: OldState): AppState {
  const d = defaults();
  return {
    ...d,
    seed: o.seed || d.seed,
    cards: Object.fromEntries(Object.entries(o.cards).filter(([, c]) => c.reps > 0)),
    log: Object.fromEntries(Object.entries(o.log ?? {}).map(([k, v]) => [k, v.reviews])),
    settings: { perDay: o.settings?.newPerDay ?? d.settings.perDay, theme: o.settings?.theme ?? d.settings.theme },
  };
}

// Kayıtlı veriyi ya da yedek dosyasını okur; eski sürümlerin verisini de çevirir
export function parse(text: string | null): AppState | null {
  try {
    const s = JSON.parse(text || "null");
    if (!s) return null;
    if (s.cards && !s.done) return fromOld(s);
    const d = defaults();
    if (s.known) { // yalnızca biliyorum / bilmiyorum tutan ara sürüm
      const { known, start: _, ...rest } = s;
      const cards = Object.fromEntries(Object.entries(known).map(([id, k]) => [id, review(undefined, !!k)]));
      return { ...d, ...rest, cards, settings: { ...d.settings, ...s.settings } };
    }
    if (s.settings) return { ...d, ...s, settings: { ...d.settings, ...s.settings } };
  } catch { /* bozuk veri */ }
  return null;
}

// Gün değiştiyse yeni güne geçer
export const rolled = (s: AppState, today = dayKey()): AppState =>
  s.day === today ? s : { ...s, day: today, done: [] };

let state = rolled(parse(localStorage.getItem(KEY)) ?? parse(localStorage.getItem(OLD_KEY)) ?? defaults());
const subs = new Set<() => void>();

const save = () => {
  localStorage.setItem(KEY, JSON.stringify(state));
  document.documentElement.dataset.theme = state.settings.theme;
};
save(); // tohum ilk açılışta kalıcı olsun, liste yenilemede değişmesin

export function setState(next: AppState) {
  state = next;
  save();
  subs.forEach((f) => f());
}
export const getState = () => state;
export const useAppState = () =>
  useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state);

export function rollDay() {
  const next = rolled(state);
  if (next !== state) setState(next);
}

// Süresi dolan testi bitirir; bitirdiyse true döner
export function settleExam() {
  const { run } = state.exam;
  if (!run || Date.now() < endsAt(run)) return false;
  setState({ ...state, exam: finish(state.exam) });
  return true;
}

const IDS = STUDYABLE.map((w) => w.id);
const KNOWN_ID = new Set(IDS);
const YDS = new Set(STUDYABLE.filter((w) => w.src.includes("YDS")).map((w) => w.id));
export const ydsLeft = (s: AppState) => [...YDS].filter((id) => !s.cards[id]).length;
let cache = { key: "", order: [] as string[] };
// Yeni kelimelerin bugünkü karışık sırası: kişiye ve güne özel, YDS listesi önce
const orderOf = (s: AppState) => {
  const key = s.seed + s.day;
  if (cache.key !== key) {
    const all = shuffled(IDS, key);
    cache = { key, order: [...all.filter((id) => YDS.has(id)), ...all.filter((id) => !YDS.has(id))] };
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

let asked = false;
export function answer(id: string, card: StoredCard) {
  const s = state;
  setState({
    ...s,
    done: [...s.done, id],
    cards: { ...s.cards, [id]: card },
    log: { ...s.log, [s.day]: (s.log[s.day] ?? 0) + 1 },
  });
  // Tarayıcıdan yer açmak için bu veriyi silmemesini iste
  if (!asked) { asked = true; navigator.storage?.persist?.().catch(() => {}); }
}

export type Status = "known" | "learning" | "new";
export const STATUS_TR: Record<Status, string> = { known: "biliniyor", learning: "öğreniliyor", new: "yeni" };
// FSRS'e göre en az bir hafta akılda kalacak kelime biliniyor sayılır
export const statusOf = (s: AppState, id: string): Status =>
  !s.cards[id] ? "new" : s.cards[id].stability >= 7 ? "known" : "learning";

export function streak(s: AppState) {
  let n = 0, d = s.day;
  if (!s.log[d]) d = prevDay(d); // bugün henüz çalışılmadıysa seri dünden sayılır
  while (s.log[d]) { n++; d = prevDay(d); }
  return n;
}
