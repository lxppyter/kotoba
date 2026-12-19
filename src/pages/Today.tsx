import { Extra, Speak, Tags } from "../components";
import { downloadBackup, needsBackup } from "../lib/backup";
import { dayKey, nextDayAt, shuffled, wordOfDay } from "../lib/daily";
import { DECK_IDS, drillsLeft } from "../lib/drill";
import { daysLeft, dueMisses, EXAM_DAY, TARGET } from "../lib/exam";
import { LESSONS, TYPES, type Lesson } from "../lib/lesson";
import { Link } from "../lib/nav";
import { STATUS_TR, statusOf, streak, useAppState, type Status } from "../lib/store";
import { todayLeft } from "../lib/today";
import { BY_ID, STUDYABLE, WORDS } from "../lib/words";

const ORDER: Status[] = ["known", "learning", "new"];
const WOD_ORDER = shuffled(STUDYABLE.map((w) => w.id), "wod");
const fmt = (day: string, o: Intl.DateTimeFormatOptions) => new Date(day).toLocaleDateString("tr-TR", { ...o, timeZone: "UTC" });

type Job = [string, string, string, boolean];

export default function Today() {
  const s = useAppState();
  const words = todayLeft(s).length;
  const due = dueMisses(s.exam, s.day).length;
  const drills = drillsLeft(s.drill, DECK_IDS, s.day, s.seed).length;
  // Her gün bir gramer dersi ve bir soru tipi
  const lessonJob = (name: string, list: Lesson[], home: string): Job => {
    const next = list.find((l) => !s.lessons[l.id]);
    return next ? [name, next.title, next.to, list.some((l) => s.lessons[l.id] && dayKey(s.lessons[l.id].at) === s.day)] : [name, "hepsi bitti", home, true];
  };

  // Günün işleri, yapılacakları sırayla: [iş, ayrıntı, adres, bitti mi]
  const jobs: Job[] = [
    ...(s.exam.runs.length ? [] : [["Seviye testi", s.exam.run ? "yarım kaldı" : "80 soru", "/exam", false]] satisfies Job[]),
    ...(!Object.keys(s.exam.miss).length ? [] : [["Yanlış defteri", due ? `${due} soru` : "bugünlük yok", "/exam/misses", !due]] satisfies Job[]),
    lessonJob("Gramer dersi", LESSONS, "/lesson"),
    lessonJob("Soru tipi", TYPES, "/exam"),
    ["Kelimeler", words ? `${words} kelime` : `${s.done.length} kelime bitti`, "/study", !words],
    ["Kalıplar", drills ? `${drills} kalıp` : "bugünlük bitti", "/drill/hepsi", !drills],
  ];
  const now = jobs.findIndex((j) => !j[3]);

  const counts: Record<Status, number> = { known: 0, learning: 0, new: 0 };
  for (const w of WORDS) counts[statusOf(s, w.id)]++;
  const wod = BY_ID.get(wordOfDay(WOD_ORDER, s.day))!;
  const at = new Date(nextDayAt(s.day)).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="home">
      <section className="count-down">
        <p className="big">{daysLeft(s.day)}</p>
        <h1>gün kaldı</h1>
        <p className="muted">YDS/1 · {fmt(EXAM_DAY, { day: "numeric", month: "long", year: "numeric" })}<br />hedef {TARGET} puan</p>
      </section>

      <section className="jobs">
        <p className="kanji"><span className="jp">今日</span>{fmt(s.day, { weekday: "long", day: "numeric", month: "long" })}<span className="when">{now < 0 ? "Bugünün işleri bitti. " : ""}Liste {at}'da yenilenir.</span></p>
        <ol>
          {jobs.map(([job, info, to, done], i) => (
            <li key={job}>
              <Link to={to} className={i === now ? "now" : done ? "done" : ""}>
                <span className="no">{i + 1}</span><b>{job}</b><span>{info}</span><span aria-hidden>{done ? "✓" : "→"}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="wod">
        <p className="kanji"><span className="jp">単語</span>Günün kelimesi</p>
        <div>
          <p className="w" lang="en">{wod.w}</p>
          <Tags w={wod}><Speak text={wod.w} /></Tags>
        </div>
        <div>
          <p className="tr">{wod.tr}</p>
          {wod.d && <p className="muted">{wod.d}</p>}
          <Extra w={wod} />
        </div>
      </section>

      <section className="totals">
        <p className="kanji"><span className="jp">言葉</span>{WORDS.length.toLocaleString("tr-TR")} kelime</p>
        <div>
          <div className="seg">
            {ORDER.map((k) => counts[k] ? <i key={k} className={`k-${k}`} style={{ flexGrow: counts[k] }} /> : null)}
          </div>
          <div className="legend">
            {ORDER.map((k) => <span key={k}><i className={`k-${k}`} />{STATUS_TR[k]} <b>{counts[k].toLocaleString("tr-TR")}</b></span>)}
            <span>seri <b>{streak(s)} gün</b></span>
            {needsBackup(s) && (
              <span className="backup">
                {s.backupAt ? "Son yedeğin 7 günden eski." : "Henüz yedek almadın."} <button onClick={downloadBackup}>Yedeği indir</button>
              </span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
