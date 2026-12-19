// Dersleri denetler: npm run check
import { askFor, emptyExam, optionOrder, correctOf, PARTS, Q_BY_ID, TESTS } from "../src/lib/exam.ts";
import { LESSONS, lessonFor, TYPES } from "../src/lib/lesson.ts";

const errors = [];
const ok = (cond, msg) => cond || errors.push(msg);
const spots = [0, 0, 0, 0, 0];
const ALL = [...LESSONS, ...TYPES];
for (const l of ALL) {
  ok(l.core.length > 80, `${l.id}: öz eksik`);
  ok(l.blocks.some((b) => b.k === "h" && b.text.startsWith("Sınavda nasıl")), `${l.id}: sınav bölümü yok`);
  ok(l.blocks.some((b) => b.k === "ol") && l.blocks.some((b) => b.k === "trap"), `${l.id}: adım ya da tuzak yok`);
  const type = TYPES.includes(l);
  ok(type ? l.qs.length >= 5 : l.qs.length === 5, `${l.id}: ${l.qs.length} soru`);
  for (const b of l.blocks) {
    if (b.k === "table") ok(new Set(b.rows.map((r) => r.length)).size === 1, `${l.id}: tablo sütunları eşit değil: ${b.rows.map((r) => r.length)} ${b.rows[0]}`);
    for (const t of b.k === "table" ? b.rows.flat() : "items" in b ? b.items : [b.text])
      ok((t.match(/\*/g) ?? []).length % 2 === 0, `${l.id}: yıldız kapanmamış: ${t}`);
  }
  if (!type) ok(l.extra.length === 5, `${l.id}: ${l.extra.length} yedek soru`);
  // Defter aynı soruyu sormaz, yedekler bitmeden tekrar etmez
  for (const q0 of l.qs) {
    const e = { ...emptyExam(), seen: {} }, asked = new Set(), n = type ? 3 : 9;
    for (let i = 1; i <= n; i++) { const q = askFor(e, q0.id); asked.add(q.id); e.seen[q.id] = i; }
    const own = asked.has(q0.id);
    ok(own ? ["kelime", "gramer", "cloze"].includes(q0.p) && asked.size === 1 : asked.size === n, `${q0.id}: defter sırası ${[...asked]}`);
  }
  for (const q of [...l.qs, ...l.extra]) {
    ok(q.a.length === 5 && new Set(q.a).size === 5 && q.why, `${q.id}: seçenek ya da açıklama`);
    if (/kelime|gramer|tamamlama/.test(q.p)) ok(q.q.split("----").length === 2, `${q.id}: tek boşluk olmalı`);
    if (/diyalog|partamam/.test(q.p)) ok(q.text?.split("----").length === 2, `${q.id}: metinde tek boşluk olmalı`);
    if (q.p === "cloze") ok(q.text?.includes(`${q.q} ----`), `${q.id}: boşluk metinde yok`);
    if (q.p === "paragraf") ok(q.text?.length > 400, `${q.id}: paragraf yok`);
    if (q.p === "butunluk") ok(q.c >= 0 && ["(I)", "(II)", "(III)", "(IV)", "(V)"].every((n) => q.q.split(n).length === 2), `${q.id}: cümle numaraları`);
    if (type) ok(q.p === l.id && q.t !== l.title, `${q.id}: bölüm ya da konu`);
    if (l.qs.includes(q)) ok(Q_BY_ID.get(q.id) === q, `${q.id}: yanlış defteri bulamıyor`);
    spots[optionOrder(q).indexOf(correctOf(q))]++;
  }
}
ok(new Set(ALL.map((l) => l.id)).size === ALL.length, "aynı ders kimliği");
ok(TYPES.map((l) => l.id).join() === Object.keys(PARTS).join(), "her sınav bölümünün bir dersi olmalı");
const topics = [...new Set(TESTS[0].qs.filter((q) => /gramer|cloze|tamamlama|yakin/.test(q.p)).map((q) => q.t))];
console.log(`${LESSONS.length} ders, ${TYPES.length} soru tipi, ${spots.reduce((a, b) => a + b)} soru (${spots.join(" / ")}). Dersi olmayan konular: ${topics.filter((t) => !lessonFor(t)).join(", ") || "yok"}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Sorun yok.");
