import { PageHead } from "../components";
import { DECK_IDS, DECKS, DRILLS, drillsLeft, NEW_PER_DECK } from "../lib/drill";
import { Link } from "../lib/nav";
import { useAppState } from "../lib/store";

export default function Drills() {
  const s = useAppState();
  const total = drillsLeft(s.drill, DECK_IDS, s.day, s.seed).length;
  return (
    <>
      <PageHead jp="型" title="Kalıplar" sub={`Her desteden günde ${NEW_PER_DECK} yeni kalıp; yanlışların ertesi gün, bildiklerin unutmadan hemen önce geri gelir.`} />
      {total > 0
        ? <p className="exam-note"><Link className="btn" to="/drill/hepsi">Karışık çalış · {total} <span>→</span></Link></p>
        : <p className="exam-note">Bugünün kalıpları bitti.</p>}
      <div className="decks">
        {DECK_IDS.map((k) => {
          const all = DRILLS.filter((d) => d.deck === k);
          const seen = all.filter((d) => s.drill.cards[d.id]).length;
          const left = drillsLeft(s.drill, [k], s.day, s.seed).length;
          return (
            <section key={k} className="box deck">
              <h2>{DECKS[k][0]}</h2>
              <p className="muted">{DECKS[k][1]}</p>
              <div className="bar"><i style={{ width: `${(seen / all.length) * 100}%` }} /></div>
              <p className="label">{seen} / {all.length} görüldü</p>
              <div className="row">
                {left > 0 ? <Link className="btn" to={`/drill/${k}`}>Çalış · {left}</Link> : <span className="muted">Bugünlük bitti</span>}
                <Link className="btn ghost" to={`/drill/${k}/list`}>Liste</Link>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
