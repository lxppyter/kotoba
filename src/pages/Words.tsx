import { useDeferredValue, useMemo, useState } from "react";
import { PageHead, Speak } from "../components";
import { statusOf, STATUS_TR } from "../lib/srs";
import { useAppState } from "../lib/store";
import { WORDS } from "../lib/words";

const fold = (s: string) => s.toLocaleLowerCase("tr");
const LIMIT = 200;

export default function Words() {
  const s = useAppState();
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);

  const res = useMemo(() => {
    const fq = fold(dq.trim());
    if (!fq) return WORDS;
    const r = WORDS.filter((w) => fold(w.w).includes(fq) || fold(w.tr).includes(fq) || fold(w.d).includes(fq));
    // İngilizce kelimesi aramayla başlayanlar öne
    return r.sort((a, b) => Number(fold(b.w).startsWith(fq)) - Number(fold(a.w).startsWith(fq)));
  }, [dq]);

  return (
    <>
      <PageHead jp="単語" title="Kelimeler" sub="İngilizce kelime, Türkçe anlam ya da alan adıyla ara." />
      <input className="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="abate, azaltmak, hukuk…" autoFocus aria-label="Kelime ara" />
      <p className="count label">{res.length} sonuç{res.length > LIMIT ? ` · ilk ${LIMIT}` : ""}</p>
      <ul className="list box">
        {res.slice(0, LIMIT).map((w) => {
          const c = s.cards[w.id], st = statusOf(c);
          return (
            <li key={w.id}>
              <span className="w" lang="en">{w.w} <Speak text={w.w} label="▶" /></span>
              <span className="m">
                {w.lvl && <span className="lvl">{w.lvl} </span>}
                {w.tr || <span className="muted">Türkçe anlam henüz yok</span>}
                {w.d && <span className="muted"> · {w.d}</span>}
              </span>
              <span className={`st ${st}`}>{STATUS_TR[st]}{c ? " · " + new Date(c.due).toLocaleDateString("tr-TR") : ""}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
