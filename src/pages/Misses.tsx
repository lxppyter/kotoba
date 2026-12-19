import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PageHead } from "../components";
import { correctOf, dueMisses, PARTS, Q_BY_ID } from "../lib/exam";
import { dueText, review } from "../lib/srs";
import { getState, setState, useAppState } from "../lib/store";
import { keyToOption, QuestionView } from "./ExamQuestion";

export default function Misses() {
  const s = useAppState();
  const due = dueMisses(s.exam, s.day);
  // Cevaplanan soru açıklaması okunana kadar ekranda kalır
  const [done, setDone] = useState<{ id: string; picked: number }>();
  const id = done?.id ?? due[0];
  const q = id ? Q_BY_ID.get(id) : undefined;

  const pick = useCallback((i: number) => {
    if (!q || done) return;
    const st = getState();
    const card = review(st.exam.miss[q.id], i === correctOf(q));
    setState({ ...st, exam: { ...st.exam, miss: { ...st.exam.miss, [q.id]: card } } });
    setDone({ id: q.id, picked: i });
  }, [q, done]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!q || e.ctrlKey || e.metaKey || e.altKey) return;
      if (done) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setDone(undefined); } return; }
      const i = keyToOption(q, e.key);
      if (i !== undefined) pick(i);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [q, done, pick]);

  const total = Object.keys(s.exam.miss).length;
  if (!q) return (
    <div className="empty">
      <PageHead jp="復習" title="Yanlış defteri" sub={total ? `Bugünlük bitti. Defterde ${total} soru var, zamanı gelince yeniden sorulacak.` : "Defter boş. Testte yanlış yaptığın ve boş bıraktığın sorular buraya gelir."} />
      <Link className="btn" to="/exam">Sınav ekranına dön <span>→</span></Link>
    </div>
  );

  return (
    <>
      <div className="progress label"><span>Yanlış defteri</span><div className="bar" /><span>{due.length} soru kaldı</span></div>
      <div className="box q-box">
        <span className="sticker">{PARTS[q.p][0]}</span>
        <QuestionView key={q.id} q={q} picked={done?.picked} onPick={pick} show={!!done} />
      </div>
      {done
        ? <button className="btn reveal" onClick={() => setDone(undefined)}>Sonraki <span>yeniden: {dueText(s.exam.miss[q.id].due)}</span></button>
        : <p className="keys">A–E ya da 1–5 cevapla</p>}
    </>
  );
}
