import { Link, useParams } from "react-router-dom";
import { PageHead } from "../components";
import { DECKS, DRILLS, type Deck, type Drill } from "../lib/drill";
import { Sentence } from "./DrillRun";

export default function DrillList() {
  const { deck = "" } = useParams();
  if (!(deck in DECKS)) return <div className="empty"><PageHead jp="型" title="Deste yok" /><Link className="btn" to="/drill">Destelere dön</Link></div>;
  const groups = new Map<string, Drill[]>();
  const seen = new Set<string>();
  for (const d of DRILLS.filter((x) => x.deck === deck)) {
    // Zarflar kelime kelime değil, eş anlamlı grup olarak bir satır
    if (d.same) { const k = d.same.join(); if (seen.has(k)) continue; seen.add(k); }
    groups.set(d.g, [...(groups.get(d.g) ?? []), d]);
  }
  return (
    <>
      <PageHead jp="型" title={DECKS[deck as Deck][0]} sub={<Link to="/drill">← Desteler</Link>} />
      {[...groups].map(([g, ds]) => (
        <section key={g} className="box drill-list">
          <h2>{g}</h2>
          <ul>
            {ds.map((d) => (
              <li key={d.id}>
                <div><b lang="en">{d.kind === "form" ? [d.w, ...d.ans].join(" · ") : d.same?.join(", ") ?? d.w}</b><span>{d.tr}</span></div>
                {(d.use || d.s) && <div>{d.use && <span className="muted">{d.use}</span>}{d.s && <span className="ex" lang="en"><Sentence s={d.s} fill={d.ans[0]} /></span>}</div>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
