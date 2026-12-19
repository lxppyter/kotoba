import { PATH } from "../lib/nav";
import { mount } from "../mount";
import Exam from "../pages/Exam";
import ExamResult from "../pages/ExamResult";
import ExamRun from "../pages/ExamRun";
import Misses from "../pages/Misses";

const PAGES: Record<string, typeof Exam> = { run: ExamRun, result: ExamResult, misses: Misses };
mount(PAGES[PATH[1]] ?? Exam);
