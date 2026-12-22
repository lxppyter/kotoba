// Soru bankasını denetler: npm run check
import { WHY } from "../src/data/exams/aciklama.ts";
import { KONU_TESTS, PARTS, PAST, TESTS, correctOf, optionOrder, score, finish, dueMisses, emptyExam } from "../src/lib/exam.ts";

const errors = [];
const ok = (cond, msg) => cond || errors.push(msg);
const seen = new Set();
const spots = [0, 0, 0, 0, 0];

for (const t of TESTS) {
  const past = PAST.includes(t);
  for (const q of t.qs) {
    ok(!seen.has(q.id), `${q.id}: aynı kimlik iki kez`);
    seen.add(q.id);
    ok(q.a.length === 5 && new Set(q.a).size === 5, `${q.id}: beş farklı seçenek yok`);
    ok((past || q.why.length > 20) && q.t && q.p in PARTS && correctOf(q) >= 0 && correctOf(q) < 5, `${q.id}: açıklama ya da konu eksik`);
    ok(optionOrder(q).slice().sort().join() === "0,1,2,3,4", `${q.id}: seçenek sırası bozuk`);
    if (q.p === "paragraf") ok(q.text?.length > 400, `${q.id}: paragraf yok`);
    if (q.p === "butunluk") ok(["(I)", "(II)", "(III)", "(IV)", "(V)"].every((n) => q.q.split(n).length === 2), `${q.id}: cümle numaraları`);
    if (/kelime|gramer|tamamlama/.test(q.p)) ok(q.q.includes("----"), `${q.id}: boşluk yok`);
    if (/diyalog|partamam/.test(q.p)) ok(q.text?.split("----").length === 2, `${q.id}: metinde tek boşluk olmalı`);
    if (q.p === "cloze") ok(q.text?.includes(`${q.q} ----`), `${q.id}: boşluk metinde yok`);
    spots[optionOrder(q).indexOf(correctOf(q))]++;
  }
  for (const [p, [name, n]] of Object.entries(PARTS))
    ok(t.id === "d1" || t.id === "d22" || KONU_TESTS.includes(t) || t.qs.filter((q) => q.p === p).length === (t.id === "d18" && p === "gramer" ? n - 1 : n), // d18: 8. sorunun cevabı anahtarda yok; d22: eski sınav düzeni (soru bulma ve durum soruları var); konu testleri tek bölüm
      `${t.id}: ${name} ${n} soru olmalı`);

  // Puan ve yanlış defteri
  const right = Object.fromEntries(t.qs.map((q) => [q.id, correctOf(q)]));
  const { [t.qs[0].id]: _, ...oneBlank } = right;
  ok(score(t.qs, right).points === 100 && score(t.qs, {}).points === 0, `${t.id}: puan hesabı`);
  const start = Date.parse("2027-01-05T09:00:00Z");
  const e = finish({ ...emptyExam(), run: { test: t.id, start, ans: oneBlank } }, start + 60000);
  ok(e.runs.length === 1 && !e.run && Object.keys(e.miss).join() === t.qs[0].id, `${t.id}: defter yalnızca boş soruyu almalı`);
  ok(dueMisses(e, "2027-01-05").length === 0 && dueMisses(e, "2027-01-06").length === 1, `${t.id}: yanlış ertesi gün gelmeli`);
}

for (const [id, why] of WHY) ok(seen.has(id) && why.length > 60, `${id}: açıklamanın sorusu yok ya da çok kısa`);

console.log(`${WHY.size} test sorusunun açıklaması var.`);
console.log(`${seen.size} soru. Doğru cevabın A-E dağılımı: ${spots.join(" / ")}`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Sorun yok.");
