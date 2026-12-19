import { useCallback, useEffect, useState } from "react";
import { PageHead } from "../components";
import { askFor, correctOf, dueMisses, lessonOfQ, PARTS, type Question } from "../lib/exam";
import { Link } from "../lib/nav";
import { dueText, review } from "../lib/srs";
import { getState, setState, useAppState } from "../lib/store";
import { keyToOption, QuestionView } from "./ExamQuestion";

export default function Misses() {
  const s = useAppState();
  const due = dueMisses(s.exam, s.day);
  // Cevaplanan soru açıklaması okunana kadar ekranda kalır
  const [done, setDone] = useState<{ id: string; q: Question; picked: number }>();
  const id = done?.id ?? due[0];
  // Gramerde aynı soru değil, aynı konudan başka bir soru
  const q = done?.q ?? (id ? askFor(s.exam, id) : undefined);
  const lesson = q && lessonOfQ(q);

  const pick = useCallback((i: number) => {
    if (!q || done) return;
    const st = getState();
    const card = review(st.exam.miss[id], i === correctOf(q));
    setState({ ...st, exam: { ...st.exam, miss: { ...st.exam.miss, [id]: card }, seen: { ...st.exam.seen, [q.id]: Date.now() } } });
    setDone({ id, q, picked: i });
  }, [id, q, done]);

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
      <PageHead jp="復習" title="Yanlış defteri" sub={total ? `Bugünlük bitti. Defterde ${total} yanlış var; kelime dışında aynı konudan yeni sorular gelecek.` : "Defter boş. Testte yanlış yaptığın ve boş bıraktığın sorular buraya gelir."} />
      <Link className="btn" to="/exam">Sınav ekranına dön <span>→</span></Link>
    </div>
  );

  return (
    <>
      <div className="progress label"><span>Yanlış defteri</span><div className="bar" /><span>{due.length} soru kaldı</span></div>
      <div className="box q-box">
        <span className="sticker">{lesson ? lesson.id === q.p ? `${PARTS[q.p][0]} · yeni soru` : `Aynı konudan yeni soru · ${lesson.title}` : PARTS[q.p][0]}</span>
        <QuestionView key={q.id} q={q} picked={done?.picked} onPick={pick} show={!!done} />
        {done && lesson && done.picked !== correctOf(q) && <p className="row"><Link className="btn ghost" to={lesson.to}>Dersi yeniden oku <span>→</span></Link></p>}
      </div>
      {done
        ? <button className="btn reveal" onClick={() => setDone(undefined)}>Sonraki <span>yeniden: {dueText(s.exam.miss[done.id].due)}</span></button>
        : <p className="keys">A–E ya da 1–5 cevapla</p>}
    </>
  );
}
