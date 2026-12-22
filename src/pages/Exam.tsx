import { Goal, PageHead } from "../components";
import { daysLeft, dueMisses, KONU_TESTS, PAST, score, testOf, TESTS, type Test } from "../lib/exam";
import { kanji } from "../lib/daily";
import { TYPES } from "../lib/lesson";
import { go, Link } from "../lib/nav";
import { setState, useAppState } from "../lib/store";
import { academicLeft } from "../lib/today";
import { LessonList } from "./LessonList";

const fmtDay = (t: number | string) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
export const fmtPoints = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export default function Exam() {
  const s = useAppState();
  const { run, runs, miss } = s.exam;
  const days = daysLeft(s.day);
  const due = dueMisses(s.exam, s.day).length;
  const left = academicLeft(s);
  const last = runs.findLast((r) => testOf(r.test));
  const lastScore = last && score(testOf(last.test)!.qs, last.ans);

  const start = (test: string) => {
    if (run && !confirm("Yarım kalan testin silinecek. Yeniden başlansın mı?")) return;
    setState({ ...s, exam: { ...s.exam, run: { test, start: Date.now(), ans: {} } } });
    go("/exam/run");
  };

  const best = (id: string) => Math.max(...runs.filter((r) => r.test === id).map((r) => score(testOf(id)!.qs, r.ans).points));
  const list = (tests: Test[]) => (
    <ul className="lessons past">
      {tests.map((t) => {
        const now = run?.test === t.id, top = best(t.id);
        return (
          <li key={t.id}>
            <button className="box" onClick={() => (now ? go("/exam/run") : confirm(`${t.title}: ${t.minutes} dakikalık süre başlasın mı?`) && start(t.id))}>
              <span>{t.title}</span><span className="muted">{t.qs.length} soru · {t.minutes} dk</span>
              <small className={now ? "now" : top >= 0 ? "done" : ""}>{now ? "devam et" : top >= 0 ? `${fmtPoints(top)} puan` : "başla →"}</small>
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <PageHead jp="試験" title="Sınav" sub={<Goal day={s.day} />} />
      <div className="stats exam-stats">
        <div className="stat"><span className="label">Yol</span><b className="jp">{kanji(days)}</b></div>
        <div className="stat"><span className="label">Son puan</span><b>{lastScore ? fmtPoints(lastScore.points) : "–"}</b></div>
        <Link className="stat" to="/exam/misses"><span className="label">Bugünkü yanlışlar</span><b>{due}</b></Link>
        <div className="stat"><span className="label">Yeni akademik kelime</span><b>{left}</b></div>
      </div>
      {days > 0 && left > 0 && (
        <p className="exam-note">
          Bütün akademik kelimeleri bitirmek için günde <b>{Math.ceil(left / days)} yeni kelime</b> yeter;
          günlük listende tekrarlarla birlikte {s.settings.perDay} kelime var. <Link to="/settings">Ayarla</Link>
        </p>
      )}

      {TESTS.filter((t) => !PAST.includes(t) && !KONU_TESTS.includes(t)).map((t) => (
        <section key={t.id} className="box exam-test">
          <div>
            <h2>{t.title}</h2>
            <p className="muted">{t.qs.length} soru · {t.minutes} dakika · yanlış doğruyu götürmez. Başlayınca süre durmaz, boş soru yanlış sayılır.</p>
          </div>
          <div className="row">
            {run?.test === t.id && <Link className="btn" to="/exam/run">Devam et <span>→</span></Link>}
            <button className={run?.test === t.id ? "btn ghost" : "btn"} onClick={() => start(t.id)}>
              {run?.test === t.id ? "Baştan başla" : "Teste başla"}
            </button>
          </div>
        </section>
      ))}

      {due > 0 && <p className="exam-note"><Link className="btn" to="/exam/misses">{due} yanlışını çöz <span>→</span></Link></p>}

      <section className="exam-types">
        <h2>Denemeler</h2>
        <p className="muted">{PAST.length} test, {PAST.reduce((n, t) => n + t.qs.length, 0).toLocaleString("tr-TR")} soru. Sınavdaki gibi süreli çöz.</p>
        {list(PAST)}
      </section>

      <section className="exam-types">
        <h2>Konu testleri</h2>
        <p className="muted">{KONU_TESTS.length} test, {KONU_TESTS.reduce((n, t) => n + t.qs.length, 0).toLocaleString("tr-TR")} soru. Her test tek bir konu ya da soru tipi; soru başına denemedeki kadar süre.</p>
        {list(KONU_TESTS)}
      </section>

      <section className="exam-types">
        <h2>Soru tipleri</h2>
        <p className="muted">Her tip başka bir düşünme biçimi ister. Önce yöntemi oku, sonra örneklerde dene.</p>
        <LessonList list={TYPES} />
      </section>

      {runs.length > 0 && (
        <section className="box exam-runs">
          <span className="label">Sonuçlar · defterde {Object.keys(miss).length} soru</span>
          <ul>
            {runs.map((r, i) => {
              const t = testOf(r.test);
              if (!t) return null;
              const sc = score(t.qs, r.ans);
              return (
                <li key={r.start}>
                  <Link to={`/exam/result?i=${i}`}><b>{fmtPoints(sc.points)}</b><span>{t.title}</span><span className="muted">{sc.right} / {sc.total} doğru</span><span className="muted">{fmtDay(r.at)}</span></Link>
                </li>
              );
            }).reverse()}
          </ul>
        </section>
      )}
    </>
  );
}
