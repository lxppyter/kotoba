import { PageHead } from "../components";
import { Link } from "../lib/nav";
import { LEVELS, PASSAGES, type Level } from "../lib/reading";
import { useAppState } from "../lib/store";

const ABOUT: Record<Level, string> = {
  kolay: "Kısa metinler, soru yok. Önce kelimelere bak, sonra metni oku.",
  orta: "Her metnin sonunda doğru / yanlış soruları var.",
  zor: "Sınav uzunluğunda metinler: doğru / yanlış ve çoktan seçmeli sorular.",
};

export default function Readings() {
  const { reading } = useAppState();
  const done = PASSAGES.filter((p) => reading[p.id]).length;
  return (
    <>
      <PageHead jp="読解" title="Okuma" sub={`${PASSAGES.length} metin, ${done} tanesi bitti. Kolaydan zora git; her metnin altında kelimeleri ve kalıpları var.`} />
      {(Object.keys(LEVELS) as Level[]).map((lv) => {
        const list = PASSAGES.filter((p) => p.level === lv);
        return (
          <section key={lv} className="exam-types">
            <h2>{LEVELS[lv]}</h2>
            <p className="muted">{ABOUT[lv]}</p>
            <ol className="lessons">
              {list.map((p) => {
                const r = reading[p.id];
                return (
                  <li key={p.id}>
                    <Link className="box" to={p.to}>
                      <b className="no">{PASSAGES.indexOf(p) + 1}</b><span lang="en">{p.title}</span>
                      <small className={r ? "done" : ""}>{r ? (p.qs.length ? `${r.right} / ${p.qs.length}` : "okundu") : "başla →"}</small>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </>
  );
}
