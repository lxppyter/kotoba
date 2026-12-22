// Okuma metinlerini denetler: npm run check
import { WHY } from "../src/data/reading/aciklama.ts";
import { askFor, emptyExam, Q_BY_ID } from "../src/lib/exam.ts";
import { LEVELS, PASSAGES } from "../src/lib/reading.ts";

const errors = [];
const ok = (cond, msg) => cond || errors.push(msg);
const TAGS = ["Doğru / yanlış", "Ana fikir", "Ayrıntı", "Çıkarım", "Kelime anlamı", "Zamir gönderimi", "Yazarın görüşü", "Sebep"];
for (const p of PASSAGES) {
  ok(p.level in LEVELS, `${p.id}: seviye ${p.level}`);
  ok(p.text.length && p.text.every((x) => x.length > 40), `${p.id}: metin`);
  ok(p.words.length > 5 && p.words.every((w) => w.length === 3 && w.every(Boolean)), `${p.id}: kelimeler`);
  ok(p.coll.every((c) => c.length === 2 && c.every(Boolean) && !c[1].includes(" : ")), `${p.id}: kalıplar`);
  for (const q of p.qs) {
    const tf = q.t === "Doğru / yanlış";
    ok(tf ? q.a.join() === "True,False" : q.a.length === 5 && new Set(q.a).size === 5, `${q.id}: seçenekler`);
    ok(q.c >= 0 && q.c < q.a.length, `${q.id}: cevap`);
    ok(TAGS.includes(q.t), `${q.id}: etiket ${q.t}`);
    ok(q.why.length > 60, `${q.id}: açıklama yok`);
    // Yanlış defteri okuma sorusunu metniyle birlikte aynen sorar
    ok(Q_BY_ID.get(q.id) === q && askFor(emptyExam(), q.id) === q, `${q.id}: yanlış defteri`);
  }
}
ok(new Set(PASSAGES.map((p) => p.id)).size === PASSAGES.length, "aynı metin kimliği");
const ids = new Set(PASSAGES.flatMap((p) => p.qs.map((q) => q.id.slice(6))));
for (const k of Object.keys(WHY)) ok(ids.has(k), `${k}: sorusu olmayan açıklama`);
const sum = (f) => PASSAGES.reduce((n, p) => n + f(p), 0);
console.log(`${PASSAGES.length} metin, ${sum((p) => p.qs.length)} soru, ${sum((p) => p.words.length)} kelime, ${sum((p) => p.coll.length)} kalıp.`);
if (errors.length) { console.error(errors.slice(0, 15).join("\n") + (errors.length > 15 ? `\n... ${errors.length} hata` : "")); process.exit(1); }
console.log("Sorun yok.");
