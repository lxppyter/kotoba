import { Link } from "react-router-dom";
import { Extra, Speak, Tags } from "../components";
import { statusOf, STATUS_TR, type Status } from "../lib/srs";
import { dayKey, dueIds, newLeft, nextNew, streak, todayLog, useAppState } from "../lib/store";
import { hash, WORDS } from "../lib/words";

const ORDER: Status[] = ["mature", "young", "learning", "new"];

export default function Today() {
  const s = useAppState();
  const due = dueIds(s).length;
  const nl = nextNew(s, newLeft(s)).length;
  const total = due + nl;
  const counts: Record<Status, number> = { new: 0, learning: 0, young: 0, mature: 0 };
  for (const w of WORDS) counts[statusOf(s.cards[w.id])]++;
  const seen = WORDS.filter((w) => s.cards[w.id]);
  const pool = seen.length ? seen : WORDS.filter((w) => w.tr);
  const wod = pool.length ? pool[hash(dayKey()) % pool.length] : null;
  const date = new Date().toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="home">
      <section className="home-main">
        <span className="sticker"><span className="jp">今日</span>{date}</span>
        <h1>{total ? <>{total} kart<br />seni bekliyor</> : <>Bugünlük<br />bitti</>}</h1>
        <div className="home-cta">
          {total
            ? <Link className="btn" to="/study">Çalışmaya başla <span>→</span></Link>
            : <span className="muted">Yarın yeni kartlarla görüşürüz.</span>}
        </div>
        <div className="mini-stats">
          <div className="stat due"><span className="label">Tekrar</span><b>{due}</b></div>
          <div className="stat"><span className="label">Yeni</span><b>{nl}</b></div>
          <div className="stat"><span className="label">Bugün</span><b>{todayLog(s).reviews}</b></div>
          <div className="stat"><span className="label">Seri</span><b>{streak(s)}</b></div>
        </div>
      </section>

      {wod && (
        <section className="home-wod box">
          <span className="sticker alt"><span className="jp">今日の言葉</span>Günün kelimesi</span>
          <div className="w" lang="en">{wod.w}</div>
          <Tags w={wod}><Speak text={wod.w} /></Tags>
          <div className="tr">{wod.tr}</div>
          <div className="muted">{wod.d}</div>
          <Extra w={wod} />
        </section>
      )}

      <section className="home-progress box">
        <span className="label">İlerleme · {WORDS.length} kelime</span>
        <div className="seg">
          {ORDER.map((k) => counts[k] ? <i key={k} className={`k-${k}`} style={{ flexGrow: counts[k] }} title={`${STATUS_TR[k]}: ${counts[k]}`} /> : null)}
        </div>
        <div className="legend">
          {ORDER.map((k) => <span key={k}><i className={`k-${k}`} />{STATUS_TR[k]} <b>{counts[k]}</b></span>)}
        </div>
      </section>
    </div>
  );
}
