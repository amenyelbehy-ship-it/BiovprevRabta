import { useState } from "react";

export default function Report({ EQ, onSend }) {
  const [name, setName] = useState(EQ[0].n);
  const [desc, setDesc] = useState("");
  const [urg, setUrg] = useState("Normale");
  const [err, setErr] = useState("");
  const send = () => {
    if (!desc.trim()) return setErr("Décrivez le problème pour envoyer la demande.");
    onSend(name, desc.trim(), urg);
  };
  return (
    <>
      <h1>Signaler une panne</h1>
      <p className="sub">Scanner le QR code d’un appareil ouvre ce formulaire</p>
      <div className="card" style={{ maxWidth: 640 }}>
        <label htmlFor="fe">Équipement</label>
        <select id="fe" value={name} onChange={(e) => setName(e.target.value)}>{EQ.map((e) => <option key={e.id}>{e.n}</option>)}</select>
        <label htmlFor="fs">Description du problème</label>
        <textarea id="fs" rows="3" placeholder="Que constatez-vous ?" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <label htmlFor="fu">Urgence</label>
        <select id="fu" value={urg} onChange={(e) => setUrg(e.target.value)}><option>Normale</option><option>Urgente</option></select>
        <div className="err">{err}</div>
        <div style={{ marginTop: 8 }}><button className="btn" onClick={send}>Envoyer la demande</button></div>
      </div>
    </>
  );
}
