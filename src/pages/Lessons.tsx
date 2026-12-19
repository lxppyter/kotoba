import { Link } from "react-router-dom";
import { PageHead } from "../components";
import { LESSONS } from "../lib/lesson";
import { useAppState } from "../lib/store";

export default function Lessons() {
  const { lessons } = useAppState();
  const done = LESSONS.filter((l) => lessons[l.id]).length;
  return (
    <>
      <PageHead jp="文法" title="Gramer" sub={`${LESSONS.length} ders, ${done} tanesi bitti. Sırayla git; her ders bir öncekinin üstüne kurulur.`} />
      <ol className="lessons">
        {LESSONS.map((l, i) => {
          const r = lessons[l.id];
          return (
            <li key={l.id}>
              <Link className="box" to={`/lesson/${l.id}`}>
                <b className="no">{i + 1}</b><span>{l.title}</span>
                <small className={r ? "done" : ""}>{r ? `${r.right} / ${l.qs.length}` : "başla →"}</small>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}
