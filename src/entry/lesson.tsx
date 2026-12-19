import { PATH } from "../lib/nav";
import { mount } from "../mount";
import LessonPage from "../pages/LessonPage";
import Lessons from "../pages/Lessons";

mount(PATH[1] ? LessonPage : Lessons);
