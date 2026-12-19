import { useCallback, useEffect, useMemo, useState } from "react";
import { Extra, PageHead, Speak, Tags } from "../components";
import { nextDayAt } from "../lib/daily";
import { Link } from "../lib/nav";
import { speak } from "../lib/speak";
import { dueText, review } from "../lib/srs";
import { answer, useAppState } from "../lib/store";
import { todayLeft } from "../lib/today";
import { BY_ID } from "../lib/words";

export default function Study() {
  const s = useAppState();
  const left = useMemo(() => todayLeft(s), [s]);
  const [shown, setShown] = useState(false);
  const cur = left[0];
  const card = s.cards[cur];
  // Düğmede yazan gün ile kaydedilen gün aynı olsun diye iki sonuç baştan hesaplanır
  const next = useMemo(() => ({ no: review(card, false), yes: review(card, true) }), [cur, card, shown]);

  const grade = useCallback((knows: boolean) => {
    if (!cur) return;
    answer(cur, knows ? next.yes : next.no);
    setShown(false);
  }, [cur, next]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!cur || (e.target as HTMLElement).matches?.("input,textarea")) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!shown) setShown(true); else grade(true); }
      else if (shown && e.key === "1") grade(false);
      else if (shown && e.key === "2") grade(true);
      else if (e.key.toLowerCase() === "s") speak(BY_ID.get(cur)!.w);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [cur, shown, grade]);

  const done = s.done.length;
  const total = done + left.length;

  if (!cur) {
    const at = new Date(nextDayAt(s.day)).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
    return (
      <div className="empty">
        <PageHead jp="完了" title="Tamamlandı" sub={`Bugünün ${total} kelimesi bitti. Yeni liste: ${at}`} />
        <Link className="btn" to="/">Bugün ekranına dön <span>→</span></Link>
      </div>
    );
  }

  const w = BY_ID.get(cur)!;

  return (
    <>
      <div className="progress label">
        <span>{done} bitti</span>
        <div className="bar"><i style={{ width: `${(done / total) * 100}%` }} /></div>
        <span>{left.length} kelime kaldı</span>
      </div>
      <div className="card box">
        <span className="sticker">{card ? "tekrar" : "yeni"}</span>
        <span className="ghost-jp jp" aria-hidden>単語</span>
        <div className="w" lang="en">{w.w}</div>
        <Tags w={w}><Speak text={w.w} /></Tags>
        {shown && (
          <div className="ans">
            <div className="tr">{w.tr}</div>
            {w.d && <div className="d">{w.d}</div>}
            <Extra w={w} />
          </div>
        )}
      </div>
      {shown ? (
        <div className="grades">
          <button className="no" onClick={() => grade(false)}><kbd>1</kbd><b>Bilmiyorum</b><small>{dueText(next.no.due)}</small></button>
          <button className="yes" onClick={() => grade(true)}><kbd>2</kbd><b>Biliyorum</b><small>{dueText(next.yes.due)}</small></button>
        </div>
      ) : (
        <button className="btn reveal" onClick={() => setShown(true)}>Anlamı göster <span>Boşluk</span></button>
      )}
      <p className="keys">Boşluk göster · 1 bilmiyorum · 2 biliyorum · S dinle</p>
    </>
  );
}
