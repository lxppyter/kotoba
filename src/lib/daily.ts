const HOUR = 3600000;
const DAY = 24 * HOUR;
const OFFSET = 3 * HOUR; // Türkiye saati (UTC+3)

// Gün herkes için aynı anda, Türkiye saatiyle 00:00'da döner
export const dayKey = (t = Date.now()) => new Date(t + OFFSET).toISOString().slice(0, 10);
export const nextDayAt = (day: string) => Date.parse(day) + DAY - OFFSET;
export const prevDay = (day: string) => new Date(Date.parse(day) - DAY).toISOString().slice(0, 10);
const dayNumber = (day: string) => Date.parse(day) / DAY;

const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  return (h ^ (h >>> 13)) >>> 0;
};

// Tohuma bağlı sabit karışık sıra: aynı tohum hep aynı sırayı verir
export function shuffled(ids: string[], seed: string) {
  return ids.map((id) => [hash(seed + id), id] as const)
    .sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1))
    .map(([, id]) => id);
}

// Yalnızca tarihe bağlı: herkeste aynı kelime, liste bitene kadar tekrar etmez
export const wordOfDay = (order: string[], day: string) => order[dayNumber(day) % order.length];

export const EXAM_DAY = "2027-03-28"; // 2027-YDS/1
