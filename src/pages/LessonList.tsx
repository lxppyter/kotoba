import type { Lesson } from "../lib/lesson";
import { Link } from "../lib/nav";
import { useAppState } from "../lib/store";

export function LessonList({ list }: { list: Lesson[] }) {
  const { lessons } = useAppState();
  return (
    <ol className="lessons">
      {list.map((l, i) => {
        const r = lessons[l.id];
        return (
          <li key={l.id}>
            <Link className="box" to={l.to}>
              <b className="no">{i + 1}</b><span>{l.title}</span>
              <small className={r ? "done" : ""}>{r ? `${r.right} / ${l.qs.length}` : "başla →"}</small>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
