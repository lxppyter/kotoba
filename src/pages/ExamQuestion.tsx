import { correctOf, optionOrder, type Question } from "../lib/exam";

const ABC = "ABCDE";

// Boşluklar satır sonunda bölünmez; cloze metninde üzerinde çalışılan boşluk işaretlenir
function Blanks({ text, now }: { text: string; now?: string }) {
  return text.split(/((?:\(\d+\) )?----)/).map((x, i) =>
    i % 2 === 0 ? x : !now || x.startsWith(now) ? <mark key={i}>{x}</mark> : <span key={i} className="blank">{x}</span>);
}

export function QuestionView({ q, picked, onPick, show }: {
  q: Question; picked?: number; onPick?: (i: number) => void; show?: boolean;
}) {
  const right = correctOf(q);
  return (
    <div className={q.text ? "q has-text" : "q"}>
      {q.text && <div className="q-text" lang="en"><Blanks text={q.text} now={q.p === "cloze" ? q.q : undefined} /></div>}
      <div>
        <p className="q-q" lang={/^[(A-Z-]/.test(q.q) ? "en" : "tr"}>{q.p === "cloze" ? `${q.q} numaralı boşluğa hangisi gelmeli?` : <Blanks text={q.q} />}</p>
        <div className="q-a">
          {optionOrder(q).map((i, n) => {
            const cls = show ? (i === right ? "ok" : i === picked ? "bad" : "") : i === picked ? "on" : "";
            return (
              <button key={i} className={cls} disabled={!onPick || show} aria-pressed={i === picked} onClick={() => onPick?.(i)}>
                <kbd>{ABC[n]}</kbd><span>{q.p === "butunluk" ? `${q.a[i]}. cümle` : q.a[i]}</span>
              </button>
            );
          })}
        </div>
        {show && (
          <div className="q-why">
            <span className="label">{q.t}{picked === undefined ? " · boş" : picked === right ? " · doğru" : " · yanlış"}</span>
            <p>{q.why}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// 1-5 ya da A-E tuşuna karşılık gelen seçenek
export function keyToOption(q: Question, key: string) {
  const n = key >= "1" && key <= "5" ? +key - 1 : key.length === 1 ? ABC.indexOf(key.toUpperCase()) : -1;
  return n < 0 ? undefined : optionOrder(q)[n];
}
