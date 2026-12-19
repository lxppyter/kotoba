import { useState } from "react";
import { PageHead } from "../components";
import { isRight, lessonOfQ, PARTS, score, TARGET, testOf, type Part } from "../lib/exam";
import { kanji } from "../lib/daily";
import { Link } from "../lib/nav";
import { useAppState } from "../lib/store";
import { fmtPoints } from "./Exam";
import { QuestionView } from "./ExamQuestion";

export default function ExamResult() {
  const { runs } = useAppState().exam;
  const run = runs[Number(new URLSearchParams(location.search).get("i") ?? runs.length - 1)];
  const [all, setAll] = useState(false);
  const test = run && testOf(run.test);
  if (!test) return (
    <div className="empty">
      <PageHead jp="試験" title="Sonuç yok" />
      <Link className="btn" to="/exam">Sınav ekranına dön <span>→</span></Link>
    </div>
  );

  const { qs, title } = test;
  const sc = score(qs, run.ans);
  const need = Math.ceil((TARGET * qs.length) / 100) - sc.right;
  const wrong = qs.filter((q) => !isRight(q, run.ans));
  // Konu -> [yanlış sayısı, çalışılacak sayfa]
  const count = new Map<string, [number, string?]>();
  for (const q of wrong) {
    const l = lessonOfQ(q), part = q.p === "kelime" ? "Kelime" : l?.id === q.p && PARTS[q.p][0];
    const t = part === q.t ? q.t : part ? `${part}: ${q.t.includes("→") ? q.t : q.t.toLocaleLowerCase("tr")}` : q.t;
    const to = l ? l.to : q.p === "kelime" && q.t !== "Phrasal verb" ? "/exam/kelime" : q.t === "Preposition" ? "/drill/preposition" : q.t === "Phrasal verb" ? "/drill/phrasal" : undefined;
    count.set(t, [(count.get(t)?.[0] ?? 0) + 1, to]);
  }
  const topics = [...count].sort((a, b) => b[1][0] - a[1][0]);

  return (
    <>
      <PageHead jp="結果" title={`${fmtPoints(sc.points)} puan`}
        sub={`${title} · ${sc.right} doğru, ${wrong.length} yanlış ya da boş. ${need > 0 ? `${kanji(TARGET)} için ${need} doğru daha.` : `${kanji(TARGET)} geride kaldı.`}`} />
      <section className="box exam-parts">
        {(Object.keys(PARTS) as Part[]).map((p) => {
          const r = score(qs.filter((q) => q.p === p), run.ans);
          return r.total > 0 && (
            <div key={p}>
              <Link to={`/exam/${p}`}>{PARTS[p][0]}</Link>
              <div className={`bar ${r.points < 50 ? "low" : r.points < 80 ? "mid" : ""}`}><i style={{ width: `${r.points}%` }} /></div>
              <b>{r.right} / {r.total}</b>
            </div>
          );
        })}
      </section>
      {topics.length > 0 && (
        <p className="exam-topics"><span className="label">Çalışılacak konular</span>{topics.map(([t, [n, to]]) =>
          to ? <Link key={t} className="topic" to={to}>{t} <b>{n}</b> →</Link> : <span key={t} className="topic">{t} <b>{n}</b></span>)}</p>
      )}
      {wrong.length > 0 && <p className="exam-note">Yanlış ve boş soruların deftere girdi. Yarından itibaren aynı konulardan yeni sorular gelecek; kelimede sorunun kendisi gelir.</p>}
      <div className="row exam-filter">
        <button className={all ? "btn ghost" : "btn"} onClick={() => setAll(false)}>Yanlışlar ({wrong.length})</button>
        <button className={all ? "btn" : "btn ghost"} onClick={() => setAll(true)}>Hepsi ({qs.length})</button>
      </div>
      {(all ? qs : wrong).map((q) => (
        <div key={q.id} className="box q-box">
          <span className="sticker">{qs.indexOf(q) + 1} · {PARTS[q.p][0]}</span>
          <QuestionView q={q} picked={run.ans[q.id]} show />
        </div>
      ))}
    </>
  );
}
