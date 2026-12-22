import DATA from "../data/reading/okuma.json" with { type: "json" };
import { WHY } from "../data/reading/aciklama.ts";
import type { Question } from "./exam.ts";

export const LEVELS = { kolay: "Kolay", orta: "Orta", zor: "Zor" } as const;
export type Level = keyof typeof LEVELS;
export type Passage = {
  id: string; to: string; level: Level; title: string;
  text: string[];                       // paragraflar
  words: [string, string, string][];    // kelime, tür, anlam
  coll: [string, string][];             // kalıp, anlam
  qs: Question[];
};
// Bitirilen metinler: sorusu olmayan metinde right 0'dır
export type ReadingState = Record<string, { right: number; at: number }>;

type Raw = Omit<Passage, "to" | "qs" | "level"> & { level: string; qs: { t: string; q: string; a: string[]; c: number }[] };
export const PASSAGES: Passage[] = (DATA as Raw[]).map((p) => ({
  ...p, level: p.level as Level, to: `/reading/${p.id}`,
  qs: p.qs.map((q, i) => {
    const id = `${p.id}-${i + 1}`;
    return { id: `okuma-${id}`, p: "paragraf", t: q.t, text: p.text.join("\n\n"), q: q.q, a: q.a, c: q.c, why: WHY[id] ?? "" };
  }),
}));
export const isReading = (q: Question) => q.id.startsWith("okuma-");
