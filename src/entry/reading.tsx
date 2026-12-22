import { PATH } from "../lib/nav";
import { mount } from "../mount";
import ReadingPage from "../pages/ReadingPage";
import Readings from "../pages/Readings";

mount(PATH[1] ? ReadingPage : Readings);
