// Kalıp destelerini denetler: npm run check
import { DECK_IDS, DRILLS, NEW_PER_DECK, answerDrill, drillsLeft, emptyDrill, isRightDrill, options } from "../src/lib/drill.ts";
import { EXAM_DAY } from "../src/lib/daily.ts";
import { beforeExam, review } from "../src/lib/srs.ts";

const errors = [];
const ok = (cond, msg) => cond || errors.push(msg);
const seen = new Set();
for (const d of DRILLS) {
  ok(!seen.has(d.id), `${d.id}: iki kez`);
  seen.add(d.id);
  ok(d.w && d.tr && d.g && d.ans.length && d.ans.every(Boolean), `${d.id}: eksik alan`);
  if (d.kind === "form") { ok(d.ans.length === 2 && isRightDrill(d, d.ans), `${d.id}: V2 / V3`); continue; }
  if (d.kind === "fill") {
    ok(d.s?.split("----").length === 2, `${d.id}: cümlede tek boşluk olmalı`);
    if (d.deck === "preposition") ok(` ${d.w.replace(/[^\w ]/g, " ")} `.includes(` ${d.ans[0]} `), `${d.id}: cevap kalıpta yok`);
    ok(!d.alt.includes(d.ans[0]), `${d.id}: cevap başka seçenek olarak da yazılmış`);
  } else ok(/\[.+?\]/.test(d.s ?? ""), `${d.id}: örnekte işaret yok`);
  if (d.kind === "mean") ok(!/[[\]]/.test(d.s.replace(/\[.+?\]/g, "")), `${d.id}: işaret`);
  if (d.kind === "rel") ok(d.use, `${d.id}: yapı eksik`);
  if (d.kind === "syn") ok(d.same.some((x) => d.s.toLowerCase().includes(`[${x}]`)), `${d.id}: örnekteki zarf grupta yok`);
  for (const [n, day] of ["2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"].entries()) {
    const o = options(d, day, n);
    ok(o.length === 5 && new Set(o).size === 5 && o.every(Boolean), `${d.id}: seçenekler ${o}`);
    ok(o.filter((x) => isRightDrill(d, [x])).length === 1, `${d.id}: tek doğru olmalı ${o}`);
  }
}

// Sınav tarihi: sınavdan sonraya düşen tekrar son üç haftaya çekilir, ötekilere dokunulmaz
const D = 86400000, exam = Date.parse(EXAM_DAY), t0 = exam - 60 * D;
for (let i = 0; i < 200; i++) { const x = beforeExam(exam + 100 * D, t0); ok(x >= exam - 21 * D && x < exam - D, "son bakış aralığı"); }
ok(beforeExam(t0 + 8 * D, t0) === t0 + 8 * D, "erken tekrar değişmemeli");
ok(beforeExam(exam + 9 * D, exam - 5 * D) === exam + 9 * D, "son haftalarda yeniden çekilmemeli");
let c; for (let i = 0, at = t0; i < 6 && at < exam; i++) { c = review(c, true, new Date(at)); ok(c.due > at, "tekrar ileride olmalı"); at = c.due; }

// Günlük hak ve tekrar
const day = "2027-01-05", now = new Date("2027-01-05T09:00:00Z");
let s = emptyDrill();
ok(drillsLeft(s, DECK_IDS, day, "x").length === NEW_PER_DECK * DECK_IDS.length, "ilk gün sayısı");
const [first] = drillsLeft(s, ["zarf"], day, "x");
s = answerDrill(s, DRILLS.find((d) => d.id === first), false, day, now);
ok(drillsLeft(s, ["zarf"], day, "x").length === NEW_PER_DECK - 1, "cevaplanan bugün bir daha gelmemeli");
ok(drillsLeft(s, ["zarf"], "2027-01-06", "x")[0] === first, "yanlış ertesi gün ilk gelmeli");
ok(drillsLeft(s, ["zarf"], "2027-01-06", "x").length === NEW_PER_DECK + 1, "ertesi gün yeni hak açılmalı");

console.log(DECK_IDS.map((k) => `${k} ${DRILLS.filter((d) => d.deck === k).length}`).join(", "));
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Sorun yok.");
