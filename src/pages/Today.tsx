import { Link } from "react-router-dom";
import { Extra, Speak, Tags } from "../components";
import { downloadBackup, needsBackup } from "../lib/backup";
import { DECK_IDS, drillsLeft } from "../lib/drill";
import { daysLeft, dueMisses } from "../lib/exam";
import { LESSONS } from "../lib/lesson";
import { nextDayAt, shuffled, wordOfDay } from "../lib/daily";
import { STATUS_TR, statusOf, streak, todayLeft, useAppState, type Status } from "../lib/store";
import { BY_ID, STUDYABLE, WORDS } from "../lib/words";

const ORDER: Status[] = ["known", "learning", "new"];
const WOD_ORDER = shuffled(STUDYABLE.map((w) => w.id), "wod");

export default function Today() {
  const s = useAppState();
  const left = todayLeft(s).length;
  const done = s.done.length;
  const due = dueMisses(s.exam, s.day).length;
  const drills = drillsLeft(s.drill, DECK_IDS, s.day, s.seed).length;
  const lesson = LESSONS.find((l) => !s.lessons[l.id]);
  // Sınav için sıradaki iş
  const [to, todo] = !s.exam.runs.length ? ["/exam", "Seviye testini çöz"]
    : due ? ["/exam/misses", `${due} yanlış bekliyor`]
    : drills ? ["/drill/hepsi", `${drills} kalıp bekliyor`] 
    : lesson ? [`/lesson/${lesson.id}`, `Sıradaki ders: ${lesson.title}`] : ["/exam", "Sınav ekranı"];
  const counts: Record<Status, number> = { known: 0, learning: 0, new: 0 };
  for (const w of WORDS) counts[statusOf(s, w.id)]++;
  const wod = BY_ID.get(wordOfDay(WOD_ORDER, s.day))!;
  const date = new Date(s.day).toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const at = new Date(nextDayAt(s.day)).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="home">
      <section className="home-main">
        <span className="sticker"><span className="jp">今日</span>{date}</span>
        <h1>{left ? <>{left} kelime<br />seni bekliyor</> : <>Bugünlük<br />bitti</>}</h1>
        <div className="home-cta">
          {left > 0 && <Link className="btn" to="/study">{done > 0 ? "Devam et" : "Öğrenmeye başla"} <span>→</span></Link>}
          <span className="muted">Yeni liste: {at}</span>
        </div>
        <div className="mini-stats">
          <div className="stat due"><span className="label">Kalan</span><b>{left}</b></div>
          <div className="stat"><span className="label">Biten</span><b>{done}</b></div>
          <div className="stat"><span className="label">Seri</span><b>{streak(s)}</b></div>
        </div>
        <Link className="exam-strip" to={to}>
          <b>YDS'ye {daysLeft(s.day)} gün</b>
          <span>{todo} →</span>
        </Link>
        {needsBackup(s) && (
          <p className="backup">
            {s.backupAt ? "Son yedeğin 7 günden eski." : "Henüz yedek almadın."} <button onClick={downloadBackup}>Yedeği indir</button>
          </p>
        )}
      </section>

      <section className="home-wod box">
        <span className="sticker alt"><span className="jp">今日の言葉</span>Günün kelimesi</span>
        <div className="w" lang="en">{wod.w}</div>
        <Tags w={wod}><Speak text={wod.w} /></Tags>
        <div className="tr">{wod.tr}</div>
        {wod.d && <div className="muted">{wod.d}</div>}
        <Extra w={wod} />
      </section>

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
