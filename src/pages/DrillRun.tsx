import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { PageHead, Speak } from "../components";
import { answerDrill, DECK_IDS, DECKS, DRILL_BY_ID, drillsLeft, formOk, isRightDrill, options, plain, type Deck, type Drill } from "../lib/drill";
import { Link, PATH } from "../lib/nav";
import { dueText } from "../lib/srs";
import { getState, setState, useAppState } from "../lib/store";

// "[while]" vurgulanır, "----" bölünmeyen boşluk olur
export function Sentence({ s, fill }: { s: string; fill?: string }) {
  return <>{s.split(/(\[.+?\]|----)/).map((x, i) => i % 2 ? <mark key={i}>{x === "----" ? fill ?? x : x.slice(1, -1)}</mark> : x)}</>;
}
export const full = (d: Drill) => (d.s ?? "").replace("----", d.kind === "fill" ? d.ans[0] : "").replace(/[[\]]/g, "");

const ASK = { rel: "İşaretli bağlaç hangi ilişkiyi kurar?", mean: "İşaretli fiilin anlamı hangisi?", fill: "Boşluğa hangisi gelir?", syn: "Eş anlamlısı hangisi?", form: "V2 ve V3 hâlini yaz." };

function Forms({ d, given, onAnswer }: { d: Drill; given?: string[]; onAnswer: (g: string[]) => void }) {
  const [v, setV] = useState(["", ""]);
  const first = useRef<HTMLInputElement>(null), second = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus(); }, []);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (given) return;
    if (v[0] && !v[1] && document.activeElement === first.current) second.current?.focus();
    else onAnswer(v);
  };
  return (
    <form className="forms" onSubmit={submit}>
      {["V2", "V3"].map((l, i) => (
        <label key={l}><span className="label">{l}</span>
          <input ref={i ? second : first} value={v[i]} disabled={!!given} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} lang="en"
            className={given ? (formOk(d.ans[i], given[i]) ? "ok" : "bad") : ""}
            onChange={(e) => setV(v.map((x, n) => (n === i ? e.target.value : x)))} />
          {given && !formOk(d.ans[i], given[i]) && <b>{d.ans[i].replaceAll("/", " / ")}</b>}
        </label>
      ))}
      {!given && <button className="btn">Kontrol et</button>}
    </form>
  );
}

export default function DrillRun() {
  const deck = PATH[1];
  const s = useAppState();
  const decks = useMemo(() => (deck in DECKS ? [deck as Deck] : DECK_IDS), [deck]);
  const left = drillsLeft(s.drill, decks, s.day, s.seed);
  // Cevaplanan kart açıklaması okunana kadar ekranda kalır
  const [done, setDone] = useState<{ id: string; given: string[]; opts: string[] }>();
  const [tally, setTally] = useState({ ok: 0, n: 0 });
  const d = DRILL_BY_ID.get(done?.id ?? left[0]);
  const opts = useMemo(() => done?.opts ?? (d && d.kind !== "form" ? options(d, s.day, s.drill.cards[d.id]?.reps) : []), [d, done, s.day]);
  // Soru Türkçeden İngilizceye mi?
  const back = !!d && (d.kind === "rel" || d.kind === "mean") && opts.includes(plain(d.w));

  const answer = useCallback((given: string[]) => {
    if (!d || done) return;
    const right = isRightDrill(d, given), st = getState();
    setState({ ...st, drill: answerDrill(st.drill, d, right, st.day) });
    setTally((t) => ({ ok: t.ok + Number(right), n: t.n + 1 }));
    setDone({ id: d.id, given, opts });
  }, [d, done, opts]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (done) { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); setDone(undefined); } return; }
      const o = opts[+e.key - 1];
      if (o) answer([o]);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [done, opts, answer]);

  if (!d) return (
    <div className="empty">
      <PageHead jp="完了" title="Bitti" sub={tally.n ? `${tally.n} kalıbın ${tally.ok} tanesi doğru. Yanlışların yarın geri gelecek.` : "Bugünün kalıpları bitti."} />
      <Link className="btn" to="/drill">Destelere dön <span>→</span></Link>
    </div>
  );

  const right = done && isRightDrill(d, done.given);
  const big = d.kind === "syn" || d.kind === "form" || back;
  return (
    <>
      <div className="progress label">
        <span>{tally.ok} / {tally.n} doğru</span>
        <div className="bar"><i style={{ width: `${(tally.n / (tally.n + left.length || 1)) * 100}%` }} /></div>
        <span>{left.length} kaldı</span>
      </div>
      <div className="box q-box drill">
        <span className="sticker">{DECKS[d.deck][0]}</span>
        <div className="q">
          {back
            ? <p className="drill-w tr">{d.tr}{d.use && <small>{d.use}</small>}</p>
            : big
            ? <p className="drill-w" lang="en">{d.w}{d.kind === "form" && <small>{d.tr}</small>}</p>
            : <p className="drill-s" lang="en"><Sentence s={d.s!} /></p>}
          <p className="label">{back ? (d.kind === "rel" ? "Bu anlamı hangi bağlaç verir?" : "Bu anlama gelen fiil hangisi?") : ASK[d.kind]}</p>
          {d.kind === "form"
            ? <Forms key={d.id} d={d} given={done?.given} onAnswer={answer} />
            : (
              <div className={!back && (d.kind === "rel" || d.kind === "mean") ? "q-a" : "q-a short"}>
                {opts.map((o, n) => {
                  const cls = !done ? "" : d.ans.includes(o) ? "ok" : o === done.given[0] ? "bad" : "";
                  return <button key={o} className={cls} disabled={!!done} onClick={() => answer([o])}><kbd>{n + 1}</kbd><span>{o}</span></button>;
                })}
              </div>
            )}
          {done && (
            <div className="q-why">
              <span className="label">{right ? "doğru" : "yanlış"} · {d.g}</span>
              {d.kind !== "form" && <p><b lang="en">{d.w}</b>: {d.tr}</p>}
              {d.use && <p>Yapı: {d.use}</p>}
              {d.same && <p>Aynı grup: <span lang="en">{d.same.join(", ")}</span></p>}
              {d.s && big && <p lang="en"><Sentence s={d.s} /></p>}
              {d.kind === "fill" && <p lang="en"><Sentence s={d.s!} fill={d.ans[0]} /></p>}
              <p><Speak text={d.kind === "form" ? `${d.w}, ${d.ans.map((a) => a.split("/")[0]).join(", ")}` : full(d)} /></p>
            </div>
          )}
        </div>
      </div>
      {done
        ? <button className="btn reveal" onClick={() => setDone(undefined)}>Sonraki <span>yeniden: {dueText(s.drill.cards[d.id].due)}</span></button>
        : <p className="keys">{d.kind === "form" ? "Enter ile ilerle" : "1–5 cevapla · Enter sonraki"}</p>}
    </>
  );
}
