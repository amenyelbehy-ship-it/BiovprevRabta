import { STEPS, fd } from "../utils.js";
import { Tag } from "./Tag.jsx";

const DOCS = [["dv", "Devis"], ["fi", "Fiche d’intervention"], ["f", "Facture"]];
const canSend = (d, key) => (key === "dv" ? d.i >= 1 : d.i >= 5);

export default function Provider({ DOS, onUpload }) {
  let todo = 0, sent = 0;
  DOS.forEach((d) => DOCS.forEach(([key]) => { if (d[key]) sent++; else if (canSend(d, key)) todo++; }));
  return (
    <>
      <h1>Espace prestataire</h1>
      <p className="sub">MédiTech Service · maintenance des équipements du CHU La Rabta</p>
      <div className="grid g4">
        <div className="card stat"><b>{DOS.length}</b><span>Interventions en cours</span></div>
        <div className="card stat"><b style={{ color: "var(--w)" }}>{todo}</b><span>Documents à envoyer</span></div>
        <div className="card stat"><b style={{ color: "var(--g)" }}>{sent}</b><span>Documents envoyés</span></div>
        <div className="card stat"><b>0</b><span>Papier à imprimer</span></div>
      </div>
      <div className="card" style={{ marginTop: 16, overflowX: "auto" }}>
        <h2>Mes interventions</h2>
        <p className="sub" style={{ marginBottom: 10 }}>Chaque document envoyé est visible immédiatement par l’hôpital dans le dossier.</p>
        <table>
          <thead><tr><th>Dossier</th><th>Équipement</th><th>Étape</th><th>Demande</th><th>Devis</th><th>Fiche d’intervention</th><th>Facture</th></tr></thead>
          <tbody>
            {DOS.map((d, k) => (
              <tr key={d.r}>
                <td>{d.r}</td><td><b>{d.n}</b></td>
                <td><Tag cls="bl">{STEPS[Math.min(d.i, 8)]}</Tag></td>
                <td><Tag cls="ok">✓ reçue le {fd(d.o)}</Tag></td>
                {DOCS.map(([key]) => (
                  <td key={key}>
                    {d[key] ? <Tag cls="ok">✓ {d[key]}</Tag> : canSend(d, key) ? (
                      <>
                        <label className="btn sm" htmlFor={`u${k}${key}`} style={{ display: "inline-block", margin: 0 }}>Envoyer</label>
                        <input id={`u${k}${key}`} type="file" accept=".pdf,image/*" hidden
                          onChange={(ev) => { const f = ev.target.files[0]; if (f) onUpload(k, key, f.name); ev.target.value = ""; }} />
                      </>
                    ) : <span style={{ color: "var(--mu)" }}>Après réparation</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
