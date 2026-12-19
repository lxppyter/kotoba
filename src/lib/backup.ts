import { dayKey } from "./daily";
import { getState, setState, type AppState } from "./store";

const WEEK = 7 * 86400000;

export function downloadBackup() {
  setState({ ...getState(), backupAt: Date.now() });
  const s = getState();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: "application/json" }));
  a.download = `kotoba-yedek-${s.day}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Son yedeğin (yoksa ilk çalışmanın) üstünden 7 gün geçtiyse ve o günden sonra çalışıldıysa
export function needsBackup(s: AppState, now = Date.now()) {
  const days = Object.keys(s.log).sort();
  if (!days.length) return false;
  if (!s.backupAt) return now - Date.parse(days[0]) > WEEK;
  return now - s.backupAt > WEEK && days.at(-1)! > dayKey(s.backupAt);
}
