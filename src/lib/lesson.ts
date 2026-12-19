import { EK } from "../data/lessons/ek.ts";
import { ILERI } from "../data/lessons/ileri.ts";
import { TEMEL } from "../data/lessons/temel.ts";
import type { Question } from "./exam.ts";

export type Block =
  | { k: "h" | "p" | "trap"; text: string }
  | { k: "ul" | "ol"; items: string[] }
  | { k: "table"; rows: string[][] };
export type Lesson = { id: string; title: string; topics: string[]; core: string; blocks: Block[]; qs: Question[]; extra: Question[] };

// Yazım biçimi data/lessons/temel.ts'nin başında anlatılır
function parse(src: string, key = "g"): Lesson[] {
  const out: Lesson[] = [];
  let l: Lesson, q: Question;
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
      out.push(l = { id, title, topics: (topics ?? "").split(",").map((x) => x.trim()).filter(Boolean), core: "", blocks: [], qs: [], extra: [] });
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
    else if (line.startsWith("? ")) l!.qs.push(q = { id: `${key}-${l!.id}-${l!.qs.length + 1}`, p: "gramer", t: l!.title, q: rest, a: [], why: "" });
    else if (line.startsWith("+ ")) q!.a.unshift(rest);
    else if (line.startsWith("- ")) q!.a.push(rest);
    else if (line.startsWith("= ")) q!.why = rest;
    else l!.blocks.push({ k: "p", text: line });
  }
  return out;
}

export const LESSONS = parse(TEMEL + ILERI);
// Yedek sorular derste görünmez, yanlış defteri kullanır
for (const e of parse(EK, "e")) {
  const l = LESSONS.find((x) => x.id === e.id)!;
  l.extra = e.qs.map((q) => ({ ...q, t: l.title }));
}
export const lessonOf = (id?: string) => LESSONS.find((l) => l.id === id);
// Seviye testindeki konunun dersi
export const lessonFor = (topic: string) => LESSONS.find((l) => l.title === topic || l.topics.includes(topic));

export type LessonState = Record<string, { right: number; at: number }>; // bitirilen dersler
