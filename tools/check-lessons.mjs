// Dersleri denetler: npm run check
import { optionOrder, correctOf, Q_BY_ID, TESTS } from "../src/lib/exam.ts";
import { LESSONS, lessonFor } from "../src/lib/lesson.ts";

const errors = [];
const ok = (cond, msg) => cond || errors.push(msg);
const spots = [0, 0, 0, 0, 0];
for (const l of LESSONS) {
  ok(l.core.length > 80, `${l.id}: öz eksik`);
  ok(l.blocks.some((b) => b.k === "h" && b.text.startsWith("Sınavda nasıl")), `${l.id}: sınav bölümü yok`);
  ok(l.blocks.some((b) => b.k === "ol") && l.blocks.some((b) => b.k === "trap"), `${l.id}: adım ya da tuzak yok`);
  ok(l.qs.length === 5, `${l.id}: ${l.qs.length} soru`);
  for (const b of l.blocks) {
    if (b.k === "table") ok(new Set(b.rows.map((r) => r.length)).size === 1, `${l.id}: tablo sütunları eşit değil: ${b.rows.map((r) => r.length)} ${b.rows[0]}`);
    for (const t of b.k === "table" ? b.rows.flat() : "items" in b ? b.items : [b.text])
      ok((t.match(/\*/g) ?? []).length % 2 === 0, `${l.id}: yıldız kapanmamış: ${t}`);
  }
  for (const q of l.qs) {
    ok(q.a.length === 5 && new Set(q.a).size === 5 && q.why, `${q.id}: seçenek ya da açıklama`);
    ok(q.q.split("----").length === 2, `${q.id}: tek boşluk olmalı`);
    ok(Q_BY_ID.get(q.id) === q, `${q.id}: yanlış defteri bulamıyor`);
    spots[optionOrder(q).indexOf(correctOf(q))]++;
  }
}
ok(new Set(LESSONS.map((l) => l.id)).size === LESSONS.length, "aynı ders kimliği");
const topics = [...new Set(TESTS[0].qs.filter((q) => /gramer|cloze|tamamlama|yakin/.test(q.p)).map((q) => q.t))];
console.log(`${LESSONS.length} ders, ${spots.reduce((a, b) => a + b)} soru (${spots.join(" / ")}). Dersi olmayan konular: ${topics.filter((t) => !lessonFor(t)).join(", ") || "yok"}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Sorun yok.");
