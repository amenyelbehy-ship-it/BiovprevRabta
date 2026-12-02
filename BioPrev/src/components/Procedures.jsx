import { STEPS, fd } from "../utils.js";
import { Tag } from "./Tag.jsx";

const DOCS = [["dv", "Devis"], ["fi", "Fiche d’intervention"], ["f", "Facture"]];

export default function Procedures({ DOS, onNext, onInvoice }) {
  return (
    <>
      <h1>Suivi des procédures</h1>
      <p className="sub">Du diagnostic à la remise en service, chaque dossier garde ses étapes et ses documents</p>
      {DOS.map((d, k) => (
        <div className="card" style={{ marginBottom: 14 }} key={d.r}>
          <div className="row" style={{ alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h2 style={{ margin: 0 }}>{d.n}</h2>
              <small style={{ color: "var(--mu)" }}>Dossier {d.r} · ouvert le {fd(d.o)}{d.u ? ` · urgence ${d.u.toLowerCase()}` : ""}</small>
            </div>
            {d.i === 3 ? <Tag cls="ko">Au ministère depuis {-d.s} jours</Tag> : d.i === 8 ? <Tag cls="ok">Terminé</Tag> : null}
          </div>
          {d.x && <p style={{ margin: "10px 0 0", color: "var(--mu)" }}>{d.x}</p>}
          <div className="steps">
            {STEPS.map((s, j) => <div key={s} className={j < d.i ? "d" : j === d.i ? "c" : ""}><i />{s}</div>)}
          </div>
          <div style={{ margin: "0 0 14px", display: "flex", gap: 8, flexWrap: "wrap" }}>
            {DOCS.map(([key, label]) => d[key]
              ? <Tag key={key} cls="ok">✓ {label} reçu(e) du prestataire : {d[key]}</Tag>
              : <Tag key={key} cls="warn">{label} en attente</Tag>)}
          </div>
          {d.i === 6 && (
            <>
              <label className="btn sm alt" htmlFor={`f${k}`} style={{ display: "inline-block", margin: "0 8px 0 0" }}>+ Joindre la facture</label>
              <input id={`f${k}`} type="file" accept=".pdf,image/*" hidden
                onChange={(ev) => { const f = ev.target.files[0]; if (f) onInvoice(k, f.name); ev.target.value = ""; }} />
            </>
          )}
          {d.i < 8 && (
            <button className="btn sm" onClick={() => onNext(k)}>
              {d.i === 6 ? "Valider la réception de la facture" : "Passer à l’étape suivante"}
            </button>
          )}
        </div>
      ))}
    </>
  );
}
