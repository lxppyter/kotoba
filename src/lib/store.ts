import { useSyncExternalStore } from "react";
import type { StoredCard } from "./srs";
import { BY_ID, hash, STUDYABLE } from "./words";

export type Settings = { newPerDay: number; theme: "light" | "dark" };
export type AppState = {
  cards: Record<string, StoredCard>;
  log: Record<string, { reviews: number; new: number }>;
  settings: Settings;
  seed: string; // cihaza özel; yeni kelime sırasını karıştırır
};

const KEY = "kotoba.v2";
const DAY = 86400000;
const newSeed = () => Math.random().toString(36).slice(2, 10);
export const defaults = (): AppState => ({ cards: {}, log: {}, settings: { newPerDay: 20, theme: "light" }, seed: newSeed() });

function load(): AppState {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && s.cards) return { ...defaults(), ...s, settings: { ...defaults().settings, ...s.settings }, seed: s.seed || newSeed() };
  } catch { /* bozuk veri: sıfırdan başla */ }
  return defaults();
}

let state = load();
const subs = new Set<() => void>();

export function setState(next: AppState) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  document.documentElement.dataset.theme = state.settings.theme;
  subs.forEach((f) => f());
}
export const getState = () => state;
export const useAppState = () =>
  useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state);

// Gün 04:00'te döner
export const dayKey = (t = Date.now()) => new Date(t - 4 * 3600000).toISOString().slice(0, 10);
export const todayLog = (s: AppState) => s.log[dayKey()] ?? { reviews: 0, new: 0 };

export const dueIds = (s: AppState, until = Date.now()) =>
  Object.entries(s.cards)
    .filter(([id, c]) => BY_ID.has(id) && c.due <= until)
    .sort((a, b) => a[1].due - b[1].due)
    .map(([id]) => id);

export const newLeft = (s: AppState) => Math.max(0, s.settings.newPerDay - todayLog(s).new);

// Yeni kelimeler cihaz tohumu + gün ile karışır: gün içinde sabit, her gün ve her cihazda farklı
export function nextNew(s: AppState, n: number) {
  const key = s.seed + dayKey();
  const order = STUDYABLE.map((w) => w.id).sort((a, b) => hash(key + a) - hash(key + b));
  const out: string[] = [];
  for (const id of order) {
    if (out.length >= n) break;
    if (!s.cards[id]) out.push(id);
  }
  return out;
}

export function streak(s: AppState) {
  let n = 0, t = Date.now();
  if (!s.log[dayKey(t)]?.reviews) t -= DAY; // bugün henüz çalışılmadıysa seri dünden sayılır
  while (s.log[dayKey(t)]?.reviews) { n++; t -= DAY; }
  return n;
}
