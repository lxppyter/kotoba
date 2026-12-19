import { useState } from "react";
import { PageHead } from "../components";
import { isRight, PARTS, score, TARGET, testOf, type Part } from "../lib/exam";
import { lessonFor } from "../lib/lesson";
import { Link } from "../lib/nav";
import { useAppState } from "../lib/store";
import { fmtPoints } from "./Exam";
import { QuestionView } from "./ExamQuestion";

export default function ExamResult() {
  const { runs } = useAppState().exam;
  const run = runs[Number(new URLSearchParams(location.search).get("i") ?? runs.length - 1)];
  const [all, setAll] = useState(false);
  if (!run) return (
    <div className="empty">
      <PageHead jp="試験" title="Sonuç yok" />
      <Link className="btn" to="/exam">Sınav ekranına dön <span>→</span></Link>
    </div>
  );

  const { qs, title } = testOf(run.test)!;
  const sc = score(qs, run.ans);
  const need = Math.ceil((TARGET * qs.length) / 100) - sc.right;
  const wrong = qs.filter((q) => !isRight(q, run.ans));
  const count = new Map<string, number>();
  for (const q of wrong) count.set(q.t, (count.get(q.t) ?? 0) + 1);
  const topics = [...count].sort((a, b) => b[1] - a[1]);

  return (
    <>
      <PageHead jp="結果" title={`${fmtPoints(sc.points)} puan`}
        sub={`${title} · ${sc.right} doğru, ${wrong.length} yanlış ya da boş. ${need > 0 ? `${TARGET} için ${need} doğru daha.` : `${TARGET} hedefini geçtin.`}`} />
      <section className="box exam-parts">
        {(Object.keys(PARTS) as Part[]).map((p) => {
          const r = score(qs.filter((q) => q.p === p), run.ans);
          return (
            <div key={p}>
              <span>{PARTS[p][0]}</span>
              <div className="bar"><i style={{ width: `${r.points}%` }} /></div>
              <b>{r.right} / {r.total}</b>
            </div>
          );
        })}
      </section>
      {topics.length > 0 && (
        <p className="exam-topics"><span className="label">Çalışılacak konular</span>{topics.map(([t, n]) => {
          const l = lessonFor(t);
          return l ? <Link key={t} className="topic" to={`/lesson/${l.id}`}>{t} <b>{n}</b> →</Link> : <span key={t} className="topic">{t} <b>{n}</b></span>;
        })}</p>
      )}
      {wrong.length > 0 && <p className="exam-note">Yanlış ve boş soruların deftere girdi; yarından itibaren yeniden sorulacak.</p>}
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
