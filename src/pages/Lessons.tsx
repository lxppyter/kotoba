import { PageHead } from "../components";
import { LESSONS } from "../lib/lesson";
import { useAppState } from "../lib/store";
import { LessonList } from "./LessonList";

export default function Lessons() {
  const { lessons } = useAppState();
  const done = LESSONS.filter((l) => lessons[l.id]).length;
  return (
    <>
      <PageHead jp="文法" title="Gramer" sub={`${LESSONS.length} ders, ${done} tanesi bitti. Sırayla git; her ders bir öncekinin üstüne kurulur.`} />
      <LessonList list={LESSONS} />
    </>
  );
}
