import { EK } from "../data/lessons/ek.ts";
import { ILERI } from "../data/lessons/ileri.ts";
import { TEMEL } from "../data/lessons/temel.ts";
import { TIP, TIP_EK } from "../data/lessons/tip.ts";
import type { Part, Question } from "./exam.ts";

export type Block =
  | { k: "h" | "p" | "trap"; text: string }
  | { k: "ul" | "ol"; items: string[] }
  | { k: "table"; rows: string[][] };
export type Lesson = { id: string; to: string; title: string; topics: string[]; core: string; blocks: Block[]; qs: Question[]; extra: Question[] };

// Yazım biçimi data/lessons/temel.ts'nin başında anlatılır
function parse(src: string, key: string, section = "lesson"): Lesson[] {
  const out: Lesson[] = [];
  let l: Lesson, q: Question, text = "", asked = false; // text: sonraki soruların ortak metni
  const push = (k: "ul" | "ol", item: string) => {
    const last = l.blocks.at(-1);
    if (last?.k === k) last.items.push(item);
    else l.blocks.push({ k, items: [item] });
  };
  for (const line of src.split("\n").map((x) => x.trim()).filter(Boolean)) {
    const rest = line.slice(2).trim();
    if (line.startsWith("## ")) l!.blocks.push({ k: "h", text: line.slice(3) });
    else if (line.startsWith("# ")) {
      const [id, title, topics] = rest.split("|").map((x) => x.trim());
      text = "";
      out.push(l = { id, to: `/${section}/${id}`, title, topics: (topics ?? "").split(",").map((x) => x.trim()).filter(Boolean), core: "", blocks: [], qs: [], extra: [] });
    }
    else if (line.startsWith("> ")) l!.core = rest;
    else if (line.startsWith("• ")) push("ul", rest);
    else if (/^\d\. /.test(line)) push("ol", line.slice(3));
    else if (line.startsWith("! ")) l!.blocks.push({ k: "trap", text: rest });
    else if (line.startsWith("|")) {
      const row = line.replace(/^\||\|$/g, "").split("|").map((x) => x.trim()), last = l!.blocks.at(-1);
      if (last?.k === "table") last.rows.push(row);
      else l!.blocks.push({ k: "table", rows: [row] });
    }
    else if (line.startsWith("~ ")) { text = asked || !text ? rest : `${text}\n${rest}`; asked = false; }
    else if (line.startsWith("? ")) {
      const [body, topic] = rest.split(" @ ");
      asked = true;
      l!.qs.push(q = { id: `${key}-${l!.id}-${l!.qs.length + 1}`, p: section === "exam" ? l!.id as Part : "gramer", t: topic ?? l!.title, ...(text && { text }), q: body, a: [], why: "" });
    }
    else if (/^\+ \d$/.test(line)) { q!.c = +rest - 1; q!.a = ["I", "II", "III", "IV", "V"]; }
    else if (line.startsWith("+ ")) q!.a.unshift(rest);
    else if (line.startsWith("- ")) q!.a.push(rest);
    else if (line.startsWith("= ")) q!.why = rest;
    else l!.blocks.push({ k: "p", text: line });
  }
  return out;
}

export const LESSONS = parse(TEMEL + ILERI, "g");
// Soru tipi dersleri; kimlikleri sınav bölümlerinin adıdır
export const TYPES = parse(TIP, "t", "exam");
// Yedek sorular derste görünmez, yanlış defteri kullanır
for (const e of parse(EK, "e")) {
  const l = LESSONS.find((x) => x.id === e.id)!;
  l.extra = e.qs.map((q) => ({ ...q, t: l.title }));
}
for (const e of parse(TIP_EK, "te", "exam")) TYPES.find((x) => x.id === e.id)!.extra = e.qs;
// Seviye testindeki konunun dersi
export const lessonFor = (topic: string) => LESSONS.find((l) => l.title === topic || l.topics.includes(topic));

export type LessonState = Record<string, { right: number; at: number }>; // bitirilen dersler
