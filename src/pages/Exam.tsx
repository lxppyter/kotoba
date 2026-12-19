import { PageHead } from "../components";
import { daysLeft, dueMisses, EXAM_DAY, PAST, score, TARGET, testOf, TESTS } from "../lib/exam";
import { TYPES } from "../lib/lesson";
import { go, Link } from "../lib/nav";
import { setState, useAppState } from "../lib/store";
import { ydsLeft } from "../lib/today";
import { LessonList } from "./LessonList";

const fmtDay = (t: number | string) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" });
export const fmtPoints = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export default function Exam() {
  const s = useAppState();
  const { run, runs, miss } = s.exam;
  const days = daysLeft(s.day);
  const due = dueMisses(s.exam, s.day).length;
  const left = ydsLeft(s);
  const last = runs.findLast((r) => testOf(r.test));
  const lastScore = last && score(testOf(last.test)!.qs, last.ans);

  const start = (test: string) => {
    if (run && !confirm("Yarım kalan testin silinecek. Yeniden başlansın mı?")) return;
    setState({ ...s, exam: { ...s.exam, run: { test, start: Date.now(), ans: {} } } });
    go("/exam/run");
  };

  const best = (id: string) => Math.max(...runs.filter((r) => r.test === id).map((r) => score(testOf(id)!.qs, r.ans).points));

  return (
    <>
      <PageHead jp="試験" title="Sınav" sub={`YDS/1 · ${fmtDay(EXAM_DAY)} · hedef ${TARGET} puan, yani 80 soruda ${(TARGET * 80) / 100} doğru`} />
      <div className="stats exam-stats">
        <div className="stat due"><span className="label">Kalan gün</span><b>{days}</b></div>
        <div className="stat"><span className="label">Son puan</span><b>{lastScore ? fmtPoints(lastScore.points) : "–"}</b></div>
        <Link className="stat" to="/exam/misses"><span className="label">Bugünkü yanlışlar</span><b>{due}</b></Link>
        <div className="stat"><span className="label">Yeni YDS kelimesi</span><b>{left}</b></div>
      </div>
      {days > 0 && left > 0 && (
        <p className="exam-note">
          Bütün YDS kelimelerini sınava yetiştirmek için günde <b>{Math.ceil(left / days)} yeni kelime</b> gerekiyor;
          günlük listende tekrarlarla birlikte {s.settings.perDay} kelime var. <Link to="/settings">Ayarla</Link>
        </p>
      )}

      {TESTS.filter((t) => !PAST.includes(t)).map((t) => (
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
        <h2>Çıkmış sınavlar</h2>
        <p className="muted">{PAST.length} test, {PAST.reduce((n, t) => n + t.qs.length, 0).toLocaleString("tr-TR")} soru. Gerçek sınavdaki gibi süreli çöz.</p>
        <ul className="lessons past">
          {PAST.map((t) => {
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
