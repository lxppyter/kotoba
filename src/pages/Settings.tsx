import { useState } from "react";
import { PageHead } from "../components";
import { dayKey, defaults, getState, setState, useAppState } from "../lib/store";

export default function Settings() {
  const s = useAppState();
  const [msg, setMsg] = useState("");

  const exportJson = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(getState())], { type: "application/json" }));
    a.download = `kotoba-yedek-${dayKey()}.json`;
    a.click();
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data.cards) throw new Error();
      const d = defaults();
      setState({ ...d, ...data, settings: { ...d.settings, ...data.settings } });
      setMsg(`Yüklendi: ${Object.keys(data.cards).length} kart.`);
    } catch { setMsg("Dosya okunamadı."); }
  };

  const reset = () => {
    if (!confirm("Tüm ilerleme silinsin mi? Geri alınamaz.")) return;
    setState({ ...defaults(), settings: s.settings });
    setMsg("Sıfırlandı.");
  };

  return (
    <>
      <PageHead jp="設定" title="Ayarlar" sub="İlerleme yalnızca bu tarayıcıda durur. Ara ara yedek al." />
      <div className="settings box">
        <label className="field">
          Günlük yeni kelime sayısı
          <input type="number" min={0} max={200} value={s.settings.newPerDay}
            onChange={(e) => setState({ ...s, settings: { ...s.settings, newPerDay: Math.max(0, +e.target.value || 0) } })} />
        </label>
        <div className="row">
          <button className="btn" onClick={exportJson}>Yedeği indir (JSON)</button>
          <label className="btn ghost">
            Yedekten yükle
            <input type="file" accept="application/json" hidden onChange={(e) => importJson(e.target.files?.[0])} />
          </label>
          <button className="btn warn" onClick={reset}>İlerlemeyi sıfırla</button>
        </div>
        {msg && <p className="muted">{msg}</p>}
      </div>
    </>
  );
}
