import { useState } from "react";
import { PageHead } from "../components";
import { correctOf, isRight, type Answers, type Question } from "../lib/exam";
import { go, Link, PATH } from "../lib/nav";
import { LEVELS, PASSAGES } from "../lib/reading";
import { review } from "../lib/srs";
import { getState, setState } from "../lib/store";
import { QuestionView } from "./ExamQuestion";

export default function ReadingPage() {
  const p = PASSAGES.find((x) => x.id === PATH[1]);
  const [ans, setAns] = useState<Answers>({});
  if (!p) return <div className="empty"><PageHead jp="読解" title="Metin yok" /><Link className="btn" to="/reading">Metinlere dön</Link></div>;

  const at = PASSAGES.indexOf(p), next = PASSAGES[at + 1];
  const answered = p.qs.filter((q) => ans[q.id] !== undefined).length;
  const right = p.qs.filter((q) => isRight(q, ans)).length;
  const save = (r: number) => { const s = getState(); return { ...s, reading: { ...s.reading, [p.id]: { right: r, at: Date.now() } } }; };

  const pick = (q: Question, i: number) => {
    const now = { ...ans, [q.id]: i };
    setAns(now);
    // Yanlış deftere girer; soruların hepsi cevaplanınca metin bitmiş sayılır
    const s = Object.keys(now).length < p.qs.length ? getState() : save(p.qs.filter((x) => isRight(x, now)).length);
    const miss = i === correctOf(q) ? s.exam.miss : { ...s.exam.miss, [q.id]: review(s.exam.miss[q.id], false) };
    setState({ ...s, exam: { ...s.exam, miss, seen: { ...s.exam.seen, [q.id]: Date.now() } } });
  };
  const nextLink = next ? <Link className="btn" to={next.to}>{next.title} <span>→</span></Link> : <Link className="btn" to="/reading">Metinler <span>→</span></Link>;

  return (
    <article className="lesson reading">
      <PageHead jp="読解" title={p.title} sub={<Link to="/reading">← {LEVELS[p.level]} · metin {at + 1} / {PASSAGES.length}</Link>} />
      <div className="reading-text" lang="en">{p.text.map((x, i) => <p key={i}>{x}</p>)}</div>
      <details className="box vocab">
        <summary>Kelimeler <small>{p.words.length}</small></summary>
        <div className="table"><table><tbody>
          {p.words.map(([w, pos, tr]) => <tr key={w + pos}><td lang="en"><b>{w}</b> <small>{pos}</small></td><td>{tr}</td></tr>)}
        </tbody></table></div>
      </details>
      <details className="box vocab">
        <summary>Kalıplar <small>{p.coll.length}</small></summary>
        <div className="table"><table><tbody>
          {p.coll.map(([en, tr]) => <tr key={en}><td lang="en"><b>{en}</b></td><td>{tr}</td></tr>)}
        </tbody></table></div>
      </details>
      {p.qs.length > 0 && <h2>Sorular</h2>}
      {p.qs.map((q, i) => (
        <div key={q.id} className="box q-box">
          <span className="sticker">{i + 1} / {p.qs.length}</span>
          <QuestionView q={q} picked={ans[q.id]} onPick={(n) => pick(q, n)} show={ans[q.id] !== undefined} bare />
        </div>
      ))}
      {p.qs.length === 0
        ? <div className="lesson-end"><div className="row">
            <button className="btn" onClick={() => { setState(save(0)); go(next?.to ?? "/reading"); }}>Okudum, {next ? "sonraki metin" : "metinlere dön"} <span>→</span></button>
          </div></div>
        : answered === p.qs.length && (
          <div className="lesson-end">
            <p><b>{right} / {p.qs.length} doğru.</b> {right === p.qs.length ? "Metni iyi anlamışsın." : right >= p.qs.length * 0.8 ? "İyi. Yanlışların yarın deftere gelecek." : "Metni bir daha oku, kelimelere bak, sonra soruları yeniden çöz. Yanlışların yarın deftere gelecek."}</p>
            <div className="row">
              <button className="btn ghost" onClick={() => setAns({})}>Soruları yeniden çöz</button>
              {nextLink}
            </div>
          </div>
        )}
    </article>
  );
}
