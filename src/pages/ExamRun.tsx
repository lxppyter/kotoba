import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageHead } from "../components";
import { endsAt, finish, PARTS, testOf } from "../lib/exam";
import { getState, setState, settleExam, useAppState } from "../lib/store";
import { keyToOption, QuestionView } from "./ExamQuestion";

const clock = (ms: number) => {
  const t = Math.max(0, Math.ceil(ms / 1000));
  return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map((n) => String(n).padStart(2, "0")).join(":");
};

export default function ExamRun() {
  const s = useAppState();
  const go = useNavigate();
  const run = s.exam.run;
  const qs = run ? testOf(run.test)!.qs : [];
  // Yarım kalan testte ilk boş sorudan devam edilir
  const [at, setAt] = useState(() => Math.max(0, qs.findIndex((q) => run!.ans[q.id] === undefined)));
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => { setNow(Date.now()); settleExam(); }, 1000);
    return () => clearInterval(t);
  }, [!run]);

  // Test elle ya da süre dolunca bitince sonuca geçilir
  const running = useRef(!!run);
  useEffect(() => {
    if (running.current && !run) go(`/exam/result/${getState().exam.runs.length - 1}`, { replace: true });
    running.current = !!run;
  }, [run, go]);

  const q = qs[at];
  const pick = useCallback((i: number) => {
    const st = getState();
    if (!q || !st.exam.run) return;
    setState({ ...st, exam: { ...st.exam, run: { ...st.exam.run, ans: { ...st.exam.run.ans, [q.id]: i } } } });
  }, [q]);
  const move = useCallback((d: number) => setAt((a) => Math.min(qs.length - 1, Math.max(0, a + d))), [qs.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!q || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
      else { const i = keyToOption(q, e.key); if (i !== undefined) pick(i); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [q, move, pick]);

  if (!run || !q) return (
    <div className="empty">
      <PageHead jp="試験" title="Test yok" sub="Başlamış bir testin bulunmuyor." />
      <Link className="btn" to="/exam">Sınav ekranına dön <span>→</span></Link>
    </div>
  );

  const answered = Object.keys(run.ans).length;
  const end = () => {
    const empty = qs.length - answered;
    if (!confirm(empty ? `${empty} soru boş. Yanlışın cezası yok, boş bırakma. Yine de bitirilsin mi?` : "Test bitirilsin mi?")) return;
    const st = getState();
    if (st.exam.run) setState({ ...st, exam: finish(st.exam) });
  };

  return (
    <div className="exam-run">
      <div className="progress label">
        <span>{answered} / {qs.length}</span>
        <div className="bar"><i style={{ width: `${(answered / qs.length) * 100}%` }} /></div>
        <span className="clock">{clock(endsAt(run) - now)}</span>
      </div>
      <div className="box q-box">
        <span className="sticker">{at + 1} · {PARTS[q.p][0]}</span>
        <QuestionView q={q} picked={run.ans[q.id]} onPick={pick} />
      </div>
      <div className="row q-nav">
        <button className="btn ghost" onClick={() => move(-1)} disabled={at === 0}>← Önceki</button>
        <button className="btn" onClick={() => move(1)} disabled={at === qs.length - 1}>Sonraki →</button>
        <button className="btn warn" onClick={end}>Testi bitir</button>
      </div>
      <div className="q-grid" aria-label="Sorular">
        {qs.map((x, i) => (
          <button key={x.id} className={`${run.ans[x.id] !== undefined ? "full" : ""}${i === at ? " now" : ""}`} aria-current={i === at} onClick={() => setAt(i)}>{i + 1}</button>
        ))}
      </div>
      <p className="keys">A–E ya da 1–5 işaretle · ← → gez</p>
    </div>
  );
}
