import { useState, type ReactNode } from "react";
import { daysLeft, EXAM_DAY, kanji, TARGET } from "./lib/daily";
import { speak } from "./lib/speak";
import type { Word } from "./lib/words";

// Sticker'da kanji ve okunuşu
const READ: Record<string, string> = { "今日": "kyō", "練習": "renshū", "単語": "tango", "設定": "settei", "完了": "kanryō", "試験": "shiken", "結果": "kekka", "復習": "fukushū", "型": "kata", "文法": "bunpō", "読解": "dokkai" };

export function PageHead({ jp, title, sub }: { jp: string; title: string; sub?: ReactNode }) {
  return (
    <header className="ph">
      <p className="kanji"><span className="jp">{jp}</span>{READ[jp] ?? ""}</p>
      <div>
        <h1>{title}</h1>
        {sub && <p className="sub">{sub}</p>}
      </div>
    </header>
  );
}

// Kalan gün ve hedef kanjiyle durur; dokununca açık yazılır
export function Goal({ day }: { day: string }) {
  const [open, setOpen] = useState(false);
  const days = daysLeft(day);
  const date = EXAM_DAY.slice(8) + EXAM_DAY.slice(5, 7); // 28 Mart -> 2803
  return (
    <button className="goal" aria-expanded={open} aria-label={open ? undefined : "Kalan günü ve hedefi göster"} onClick={() => setOpen(!open)}>
      {open ? `${days} · ${date} · ${TARGET}` : <span className="jp">{kanji(days)} → {kanji(TARGET)}</span>}
    </button>
  );
}

export function Speak({ text, label = "Dinle" }: { text: string; label?: string }) {
  return (
    <button className="speak" onClick={(e) => { e.stopPropagation(); speak(text); }} aria-label={`${text} dinle`}>
      {label}
    </button>
  );
}

export function Tags({ w, children }: { w: Word; children?: ReactNode }) {
  return (
    <div className="tags">
      {w.lvl && <span className="lvl">{w.lvl}</span>}
      {w.pos && <span>{w.pos}</span>}
      {w.src.map((s) => <span key={s}>{s}</span>)}
      {children}
    </div>
  );
}

// Zenginleştirme alanları (eş anlamlı, idiom ...) doluysa gösterilir
export function Extra({ w }: { w: Word }) {
  const rows: [string, string[] | undefined][] = [
    ["Eş anlamlılar", w.syn], ["Zıt anlamlılar", w.ant], ["Eş sesliler", w.hom],
    ["Phrasal verb'ler", w.pv], ["Idiomlar", w.idiom],
  ];
  const has = rows.some(([, v]) => v?.length) || w.note || w.ex;
  if (!has) return null;
  return (
    <div className="extra">
      {rows.map(([l, v]) => v?.length ? <p key={l}><span className="label">{l}</span> {v.join(", ")}</p> : null)}
      {w.note && <p><span className="label">Kullanım farkı</span> {w.note}</p>}
      {w.ex && <p className="muted">“{w.ex}”</p>}
    </div>
  );
}
