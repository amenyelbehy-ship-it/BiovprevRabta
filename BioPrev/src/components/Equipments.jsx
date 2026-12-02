import { SC, dt, fd, fi } from "../utils.js";
import { StatusTag, Tag } from "./Tag.jsx";
import QRCode from "./QRCode.jsx";
import { useState } from "react";

export function EquipmentList({ EQ, filter, setFilter, onOpen, onAdd }) {
  const q = filter.q.toLowerCase();
  const rows = EQ.filter((e) => (filter.sv === "Tous" || e.sv === filter.sv) && (!q || (e.n + e.inv + e.sv).toLowerCase().includes(q)));
  const s = rows.length > 1 ? "s" : "";
  return (
    <>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <h1>Équipements</h1>
        <button className="btn" onClick={onAdd}>+ Ajouter un équipement</button>
      </div>
      <p className="sub">{rows.length} équipement{s} affiché{s}</p>
      <div className="chips">
        {["Tous", ...Object.keys(SC)].map((sv) => (
          <button key={sv} className={`chip${filter.sv === sv ? " on" : ""}`} onClick={() => setFilter({ ...filter, sv })}>{sv}</button>
        ))}
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead><tr><th>N° d’inventaire</th><th>Équipement</th><th>Service</th><th>Prochaine échéance</th><th>État</th></tr></thead>
          <tbody>
            {rows.map((e) => {
              const next = e.tk.filter((t) => !t.done).map((t) => t.o).sort((a, b) => a - b)[0];
              return (
                <tr key={e.id} data-eq tabIndex={0} onClick={() => onOpen(e.id)} onKeyDown={(k) => k.key === "Enter" && onOpen(e.id)}>
                  <td>{e.inv}</td><td><b>{e.n}</b></td><td>{e.sv}</td>
                  <td>{next === undefined ? "—" : fd(next)}</td><td><StatusTag e={e} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export function EquipmentSheet({ e, onBack, onDone, onAddDoc }) {
  const history = [...e.h].sort((a, b) => (a.d < b.d ? 1 : -1));
  return (
    <>
      <button className="back" onClick={onBack}>← Retour aux équipements</button>
      <div className="row">
        <div style={{ flex: 1 }}>
          <h1>{e.n}</h1>
          <p className="sub" style={{ marginBottom: 6 }}>{e.sv} · <StatusTag e={e} /></p>
          <p className="sub">N° d’inventaire {e.inv} · {e.mq} · N° de série {e.sn} · Mise en service {e.mes}</p>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <QRCode id={e.id} />
          <small style={{ display: "block", color: "var(--mu)" }}>À coller sur l’appareil</small>
        </div>
      </div>
      <div className="grid g2">
        <div className="card">
          <h2>Tâches préventives</h2>
          {e.tk.map((t, i) => (
            <div key={i} className={`tk${t.done ? " done" : ""}`}>
              <div className="t">{t.t}<small>{t.done ? `Fait le ${fd(0)}` : `${fd(t.o)} · ${dt(t.o)}`}</small></div>
              {t.done ? <Tag cls="ok">Fait</Tag> : <button className="btn sm" onClick={() => onDone(i)}>Marquer fait</button>}
            </div>
          ))}
          <h2 style={{ marginTop: 18 }}>Bonnes pratiques</h2>
          <p style={{ margin: 0, color: "var(--mu)" }}>Consulter la fiche de santé avant toute intervention et signaler tout écart au chef d’atelier.</p>
        </div>
        <div className="card">
          <h2>Documents</h2>
          {e.d.map((x, i) => <Tag key={i} cls="bl" style={{ margin: "0 6px 6px 0" }}>📄 {x}</Tag>)}
          <div style={{ marginTop: 12 }}>
            <label className="btn sm alt" htmlFor="up" style={{ display: "inline-block", margin: 0 }}>+ Ajouter un document</label>
            <input id="up" type="file" accept=".pdf,image/*" hidden
              onChange={(ev) => { const f = ev.target.files[0]; if (f) onAddDoc(f.name); ev.target.value = ""; }} />
          </div>
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Historique des interventions</h2>
        {history.length ? (
          <table>
            <thead><tr><th>Date</th><th>Type</th><th>Description</th></tr></thead>
            <tbody>
              {history.map((x, i) => (
                <tr key={i}>
                  <td>{fi(x.d)}</td>
                  <td><Tag cls={x.k === "Corrective" || x.k === "Expertise" ? "warn" : "ok"}>{x.k}</Tag></td>
                  <td>{x.t}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p style={{ margin: 0, color: "var(--mu)" }}>Aucune intervention enregistrée.</p>}
      </div>
    </>
  );
}

export function AddEquipment({ onBack, onSave }) {
  const [f, setF] = useState({ n: "", sv: Object.keys(SC)[0], mq: "", sn: "", mes: "" });
  const [err, setErr] = useState("");
  const up = (k) => (ev) => setF({ ...f, [k]: ev.target.value });
  const submit = () => {
    if (!f.n.trim()) return setErr("Indiquez la désignation de l’équipement.");
    onSave(f);
  };
  return (
    <>
      <button className="back" onClick={onBack}>← Retour aux équipements</button>
      <h1>Nouvel équipement</h1>
      <p className="sub">Un numéro d’inventaire et un QR code sont générés automatiquement</p>
      <div className="card" style={{ maxWidth: 640 }}>
        <label htmlFor="an">Désignation</label>
        <input id="an" placeholder="Ex. : Moniteur de surveillance" value={f.n} onChange={up("n")} />
        <label htmlFor="as">Service</label>
        <select id="as" value={f.sv} onChange={up("sv")}>{Object.keys(SC).map((s) => <option key={s}>{s}</option>)}</select>
        <label htmlFor="am">Modèle ou type</label>
        <input id="am" value={f.mq} onChange={up("mq")} />
        <label htmlFor="ar">Numéro de série</label>
        <input id="ar" value={f.sn} onChange={up("sn")} />
        <label htmlFor="ad">Mise en service</label>
        <input id="ad" type="month" value={f.mes} onChange={up("mes")} />
        <div className="err">{err}</div>
        <div style={{ marginTop: 8 }}><button className="btn" onClick={submit}>Enregistrer l’équipement</button></div>
      </div>
    </>
  );
}
