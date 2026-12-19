import { useEffect, type ReactNode } from "react";
import { Link, PATH } from "./lib/nav";
import { getState, rollDay, setState, settleExam, useAppState } from "./lib/store";

const NAV = [
  ["/", "Bugün", "今日"], ["/lesson", "Gramer", "文法"], ["/words", "Kelimeler", "単語"], ["/drill", "Kalıplar", "型"],
  ["/exam", "Sınav", "試験"], ["/settings", "Ayarlar", "設定"],
] as const;
const HERE = `/${PATH[0] === "study" ? "words" : PATH[0] ?? ""}`;

function toggleTheme() {
  const s = getState();
  setState({ ...s, settings: { ...s.settings, theme: s.settings.theme === "dark" ? "light" : "dark" } });
}

export default function App({ children }: { children: ReactNode }) {
  const { settings } = useAppState();

  // Açık kalan sekmede de gün dönünce liste yenilensin
  useEffect(() => {
    const tick = () => { rollDay(); settleExam(); };
    tick();
    const t = setInterval(tick, 30000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", tick); };
  }, []);

  return (
    <div className="shell">
      <header className="top">
        <div className="top-left">
          <Link className="brand" to="/">kotoba <span className="jp">言葉</span></Link>
          <a className="by" href="https://lxppyter.github.io/">by lxppyter</a>
        </div>
        <nav>
          {NAV.map(([to, label, jp]) => (
            <Link key={to} to={to} aria-current={to === HERE ? "page" : undefined}><span className="jp" aria-hidden>{jp}</span>{label}</Link>
          ))}
        </nav>
        <button className="theme" onClick={toggleTheme} aria-label="Temayı değiştir" title="Tema">{settings.theme === "dark" ? "☀" : "☾"}</button>
      </header>
      <main>{children}</main>
    </div>
  );
}
