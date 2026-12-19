import { Fragment, useState } from "react";
import { PageHead } from "../components";
import { correctOf, isRight, type Answers, type Question } from "../lib/exam";
import { LESSONS, TYPES, type Block } from "../lib/lesson";
import { Link, PATH } from "../lib/nav";
import { review } from "../lib/srs";
import { getState, setState } from "../lib/store";
import { Blanks, QuestionView } from "./ExamQuestion";

// *İngilizce* ve **vurgu**
const Rich = ({ t }: { t: string }) => t.split(/(\*\*.+?\*\*|\*.+?\*)/).map((x, i) =>
  i % 2 === 0 ? x : x.startsWith("**") ? <strong key={i}>{x.slice(2, -2)}</strong> : <em key={i} lang="en">{x.slice(1, -1)}</em>);

function BlockView({ b }: { b: Block }) {
  if ("text" in b) return b.k === "h" ? <h2>{b.text}</h2> : b.k === "p" ? <p><Rich t={b.text} /></p>
    : <p className="trap"><span className="label">Tuzak</span><Rich t={b.text} /></p>;
  if ("rows" in b) {
    // İlk satırda İngilizce örnek yoksa başlık satırıdır
    const [head, ...body] = b.rows[0].some((c) => c.includes("*")) ? [null, ...b.rows] : b.rows;
    return (
      <div className="table"><table>
        {head && <thead><tr>{head.map((c, i) => <th key={i}><Rich t={c} /></th>)}</tr></thead>}
        <tbody>{body.map((r, i) => <tr key={i}>{r!.map((c, n) => <td key={n}><Rich t={c} /></td>)}</tr>)}</tbody>
      </table></div>
    );
  }
  const List = b.k;
  return <List>{b.items.map((x) => <li key={x}><Rich t={x} /></li>)}</List>;
}

// Gramer dersleri ile soru tipi dersleri aynı sayfayı kullanır
const TYPE = PATH[0] === "exam";
const LIST = TYPE ? TYPES : LESSONS, HOME = TYPE ? "/exam" : "/lesson", JP = TYPE ? "試験" : "文法";

export default function LessonPage() {
  const l = LIST.find((x) => x.id === PATH[1]);
  const [ans, setAns] = useState<Answers>({});
  if (!l) return <div className="empty"><PageHead jp={JP} title="Ders yok" /><Link className="btn" to={HOME}>Derslere dön</Link></div>;

  const at = LIST.indexOf(l), next = LIST[at + 1];
  const answered = l.qs.filter((q) => ans[q.id] !== undefined).length;
  const right = l.qs.filter((q) => isRight(q, ans)).length;

  const pick = (q: Question, i: number) => {
    const now = { ...ans, [q.id]: i }, s = getState();
    setAns(now);
    // Yanlış deftere girer; soruların hepsi cevaplanınca ders bitmiş sayılır
    const miss = i === correctOf(q) ? s.exam.miss : { ...s.exam.miss, [q.id]: review(s.exam.miss[q.id], false) };
    const lessons = Object.keys(now).length < l.qs.length ? s.lessons
      : { ...s.lessons, [l.id]: { right: l.qs.filter((x) => isRight(x, now)).length, at: Date.now() } };
    setState({ ...s, exam: { ...s.exam, miss, seen: { ...s.exam.seen, [q.id]: Date.now() } }, lessons });
  };

  return (
    <article className="lesson">
      <PageHead jp={JP} title={l.title} sub={<Link to={HOME}>← {TYPE ? "Soru tipi" : "Ders"} {at + 1} / {LIST.length}</Link>} />
      <section className="box core"><span className="sticker">Konunun özü</span><p>{l.core}</p></section>
      {l.blocks.map((b, i) => <BlockView key={i} b={b} />)}
      <h2>Şimdi sen dene</h2>
      {l.qs.map((q, i) => (
        <Fragment key={q.id}>
          {q.text && q.text !== l.qs[i - 1]?.text && <div className="q-text" lang="en"><Blanks text={q.text} /></div>}
          <div className="box q-box">
            <span className="sticker">{i + 1} / {l.qs.length}</span>
            <QuestionView q={q} picked={ans[q.id]} onPick={(n) => pick(q, n)} show={ans[q.id] !== undefined} bare />
          </div>
        </Fragment>
      ))}
      {answered === l.qs.length && (
        <div className="lesson-end">
          <p><b>{right} / {l.qs.length} doğru.</b> {right === l.qs.length ? `${TYPE ? "Yöntem" : "Konu"} oturmuş.` : right >= l.qs.length * 0.8 ? "İyi. Yanlışların yarın deftere gelecek." : "Dersi bir daha oku, sonra testi yeniden çöz. Yanlışların yarın deftere gelecek."}</p>
          <div className="row">
            <button className="btn ghost" onClick={() => setAns({})}>Testi yeniden çöz</button>
            {next ? <Link className="btn" to={next.to}>{next.title} <span>→</span></Link> : <Link className="btn" to="/exam">Sınav ekranı <span>→</span></Link>}
          </div>
        </div>
      )}
    </article>
  );
}
