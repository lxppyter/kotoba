import { PATH } from "../lib/nav";
import { mount } from "../mount";
import DrillList from "../pages/DrillList";
import DrillRun from "../pages/DrillRun";
import Drills from "../pages/Drills";

mount(PATH[2] === "list" ? DrillList : PATH[1] ? DrillRun : Drills);
