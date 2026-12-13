import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Grade } from "ts-fsrs";
import { Extra, PageHead, Speak, Tags } from "../components";
import { speak } from "../lib/speak";
import { GRADES, preview, review, statusOf, STATUS_TR } from "../lib/srs";
import { dayKey, dueIds, getState, newLeft, nextNew, setState, todayLog } from "../lib/store";
import { BY_ID } from "../lib/words";

const LEARN_AHEAD = 20 * 60000; // sıra boşalınca 20 dk içinde vadesi gelen kartlar öne alınır
const LABELS = ["Tekrar", "Zor", "İyi", "Kolay"];

// Oturum başında sıra kurulur; Tekrar'a basılan kartlar vadesi gelince geri döner
function buildQueue() {
  const s = getState();
  return [...dueIds(s), ...nextNew(s, newLeft(s))];
}

export default function Study() {
  const [queue, setQueue] = useState<string[]>(buildQueue);
  const [cur, setCur] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);

  const pick = useCallback((q: string[]) => {
    const s = getState(), now = Date.now();
    let rest = q.filter((id) => !s.cards[id] || s.cards[id].due <= now);
    if (!rest.length) rest = dueIds(s, now + LEARN_AHEAD);
    setCur(rest[0] ?? null);
    setQueue(rest.slice(1));
    setShown(false);
  }, []);

  useEffect(() => { pick(queue); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const grade = useCallback((g: Grade) => {
    if (!cur) return;
    const s = getState();
    const isNew = !s.cards[cur];
    const tl = todayLog(s);
    setState({
      ...s,
      cards: { ...s.cards, [cur]: review(s.cards[cur], g) },
      log: { ...s.log, [dayKey()]: { reviews: tl.reviews + 1, new: tl.new + (isNew ? 1 : 0) } },
    });
    setDone((d) => d + 1);
    pick(queue);
  }, [cur, queue, pick]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!cur || (e.target as HTMLElement).matches?.("input,textarea")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!shown) setShown(true); else grade(GRADES[2]); }
      else if (shown && /^[1-4]$/.test(e.key)) grade(GRADES[+e.key - 1]);
      else if (e.key.toLowerCase() === "s") speak(BY_ID.get(cur)!.w);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [cur, shown, grade]);

  if (!cur) {
    return (
      <div className="empty">
        <PageHead jp="完了" title="Tamamlandı" sub={`Bu oturumda ${done} kart çalıştın.`} />
        <Link className="btn" to="/">Bugün ekranına dön <span>→</span></Link>
      </div>
    );
  }

  const w = BY_ID.get(cur)!;
  const c = getState().cards[cur];
  const pv = preview(c);
  const left = queue.length + 1;

  return (
    <>
      <div className="progress label">
        <span>{done} bitti</span>
        <div className="bar"><i style={{ width: `${(done / (done + left)) * 100}%` }} /></div>
        <span>{left} kart kaldı</span>
      </div>
      <div className="card box">
        <span className="sticker">{c ? STATUS_TR[statusOf(c)] : "yeni kelime"}</span>
        <span className="ghost-jp" aria-hidden>単語</span>
        <div className="w" lang="en">{w.w}</div>
        <Tags w={w}><Speak text={w.w} /></Tags>
        {shown && (
          <div className="ans">
            <div className="tr">{w.tr}</div>
            <div className="d">{w.d}</div>
            <Extra w={w} />
          </div>
        )}
      </div>
      {shown ? (
        <div className="grades">
          {GRADES.map((g, i) => (
            <button key={g} className={`g${i + 1}`} onClick={() => grade(g)}>
              <kbd>{i + 1}</kbd><b>{LABELS[i]}</b><small>{pv[i]}</small>
            </button>
          ))}
        </div>
      ) : (
        <button className="btn reveal" onClick={() => setShown(true)}>Anlamı göster <span>Boşluk</span></button>
      )}
      <p className="keys">Boşluk göster · 1–4 not ver · S dinle</p>
    </>
  );
}
