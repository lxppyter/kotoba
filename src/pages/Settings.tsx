import { useState } from "react";
import { PageHead } from "../components";
import { downloadBackup } from "../lib/backup";
import { defaults, parse, rolled, setState, useAppState } from "../lib/store";

export default function Settings() {
  const s = useAppState();
  const [msg, setMsg] = useState("");

  const importJson = async (file?: File) => {
    if (!file) return;
    const data = parse(await file.text());
    if (!data) { setMsg("Dosya okunamadı."); return; }
    setState(rolled(data));
    setMsg(`Yüklendi: ${Object.keys(data.cards).length} kelime.`);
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
          Günlük kelime sayısı
          <input type="number" min={0} max={200} value={s.settings.perDay}
            onChange={(e) => setState({ ...s, settings: { ...s.settings, perDay: Math.min(200, Math.max(0, Math.floor(+e.target.value) || 0)) } })} />
        </label>
        <div className="row">
          <button className="btn" onClick={downloadBackup}>Yedeği indir (JSON)</button>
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
