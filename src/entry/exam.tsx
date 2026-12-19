import { TYPES } from "../lib/lesson";
import { PATH } from "../lib/nav";
import { mount } from "../mount";
import Exam from "../pages/Exam";
import ExamResult from "../pages/ExamResult";
import ExamRun from "../pages/ExamRun";
import LessonPage from "../pages/LessonPage";
import Misses from "../pages/Misses";

const PAGES: Record<string, typeof Exam> = { run: ExamRun, result: ExamResult, misses: Misses };
mount(PAGES[PATH[1]] ?? (TYPES.some((l) => l.id === PATH[1]) ? LessonPage : Exam));
