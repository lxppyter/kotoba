import { useEffect, useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";
import { getState, rollDay, setState, settleExam, useAppState } from "./lib/store";
import DrillList from "./pages/DrillList";
import DrillRun from "./pages/DrillRun";
import Drills from "./pages/Drills";
import Exam from "./pages/Exam";
import ExamResult from "./pages/ExamResult";
import ExamRun from "./pages/ExamRun";
import LessonPage from "./pages/LessonPage";
import Lessons from "./pages/Lessons";
import Misses from "./pages/Misses";
import Settings from "./pages/Settings";
import Study from "./pages/Study";
import Today from "./pages/Today";
import Words from "./pages/Words";

const NAV = [
  ["/", "Bugün", "今日"], ["/study", "Çalış", "練習"], ["/lesson", "Gramer", "文法"], ["/drill", "Kalıplar", "型"], ["/exam", "Sınav", "試験"],
  ["/words", "Kelimeler", "単語"], ["/settings", "Ayarlar", "設定"],
] as const;

function toggleTheme() {
  const s = getState();
  setState({ ...s, settings: { ...s.settings, theme: s.settings.theme === "dark" ? "light" : "dark" } });
}

function Brand() {
  return <NavLink className="brand" to="/"><b>Kotoba</b><span className="hanko">言</span></NavLink>;
}

export default function App() {
  const { settings, day } = useAppState();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const current = NAV.find(([to]) => (to === "/" ? pathname === "/" : pathname.startsWith(to)));

  // Açık kalan sekmede de gün dönünce liste yenilensin
  useEffect(() => {
    const tick = () => { rollDay(); settleExam(); };
    tick();
    const t = setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", tick); };
  }, []);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="shell">
      <header className="top">
        <div className="top-left">
          <Brand />
          <a className="by" href="https://lxppyter.github.io/">by lxppyter</a>
        </div>
        <div className="top-right">
          {current && current[0] !== "/" && <span className="crumb-now">{current[1]}</span>}
          <button className="round plain" onClick={toggleTheme} aria-label="Temayı değiştir" title="Tema">
            {settings.theme === "dark" ? "☀" : "☾"}
          </button>
          <button className="round" onClick={() => setOpen(true)} aria-label="Menüyü aç" aria-expanded={open}>
            <span className="burger"><i /><i /><i /></span>
          </button>
        </div>
      </header>

      {open && (
        <div className="menu" role="dialog" aria-label="Menü">
          <div className="menu-head">
            <Brand />
            <button className="round" onClick={() => setOpen(false)} aria-label="Menüyü kapat">✕</button>
          </div>
          <nav>
            {NAV.map(([to, label, jp]) => (
              <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "on" : "")}>
                {label}<small>{jp}</small>
              </NavLink>
            ))}
          </nav>
          <div className="menu-foot">言葉は心の使い</div>
        </div>
      )}

      <main>
        <Routes>
          <Route path="/" element={<Today />} />
          <Route path="/study" element={<Study key={day} />} />
          <Route path="/lesson" element={<Lessons />} />
          <Route path="/lesson/:id" element={<LessonPage key={pathname} />} />
          <Route path="/drill" element={<Drills />} />
          <Route path="/drill/:deck" element={<DrillRun key={pathname} />} />
          <Route path="/drill/:deck/list" element={<DrillList />} />
          <Route path="/exam" element={<Exam />} />
          <Route path="/exam/run" element={<ExamRun />} />
          <Route path="/exam/result/:i" element={<ExamResult />} />
          <Route path="/exam/misses" element={<Misses />} />
          <Route path="/words" element={<Words />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Today />} />
        </Routes>
      </main>

    </div>
  );
}
