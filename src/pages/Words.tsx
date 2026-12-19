import { useDeferredValue, useMemo, useState } from "react";
import { PageHead, Speak } from "../components";
import { Link } from "../lib/nav";
import { statusOf, STATUS_TR, useAppState } from "../lib/store";
import { todayLeft } from "../lib/today";
import { WORDS } from "../lib/words";

const fold = (s: string) => s.toLocaleLowerCase("tr");
const LIMIT = 200;

export default function Words() {
  const s = useAppState();
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const left = useMemo(() => todayLeft(s).length, [s]);

  const res = useMemo(() => {
    const fq = fold(dq.trim());
    if (!fq) return WORDS;
    const r = WORDS.filter((w) => fold(w.w).includes(fq) || fold(w.tr).includes(fq) || fold(w.d).includes(fq));
    // İngilizce kelimesi aramayla başlayanlar öne
    return r.sort((a, b) => Number(fold(b.w).startsWith(fq)) - Number(fold(a.w).startsWith(fq)));
  }, [dq]);

  return (
    <>
      <PageHead jp="単語" title="Kelimeler" sub={left ? `Bugün ${left} kelime seni bekliyor.` : "Bugünün kelimeleri bitti."} />
      {left > 0 && <p className="exam-note"><Link className="btn" to="/study">Çalış · {left} <span>→</span></Link></p>}
      <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="abate, azaltmak, hukuk…" aria-label="Kelime ara" />
      <p className="count label">{res.length} sonuç{res.length > LIMIT ? ` · ilk ${LIMIT}` : ""}</p>
      <ul className="list box">
        {res.slice(0, LIMIT).map((w) => {
          const st = statusOf(s, w.id);
          return (
            <li key={w.id}>
              <span className="w" lang="en">{w.w} <Speak text={w.w} label="▶" /></span>
              <span className="m">
                {w.lvl && <span className="lvl">{w.lvl} </span>}
                {w.tr || <span className="muted">Türkçe anlam henüz yok</span>}
                {w.d && <span className="muted"> · {w.d}</span>}
              </span>
              <span className={`st ${st}`}>{STATUS_TR[st]}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
