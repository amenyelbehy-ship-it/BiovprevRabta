import { useState } from "react";
import { ini } from "../utils.js";

export default function Header({ user, role, query, onQuery, onBell, onSwitch, onLogout, onReset }) {
  const [open, setOpen] = useState(false);
  const pre = role === "pre";
  const close = (fn) => () => { setOpen(false); fn(); };
  return (
    <header id="hd">
      <input placeholder="Rechercher un équipement ou un n° d’inventaire" style={{ maxWidth: 400, visibility: pre ? "hidden" : "visible" }}
        aria-label="Rechercher" value={query} onChange={(e) => onQuery(e.target.value)} />
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span title="Notifications" onClick={onBell} style={{ position: "relative", fontSize: 20, cursor: "pointer" }}>
          🔔<b style={{ position: "absolute", top: -6, right: -8, background: "var(--k)", color: "#fff", borderRadius: 99, fontSize: 11, padding: "0 5px" }}>3</b>
        </span>
        <div style={{ textAlign: "right", lineHeight: 1.25 }}>
          <b>{user.name}</b><br />
          <small style={{ color: "var(--mu)" }}>{pre ? "Société prestataire" : "Atelier biomédical"}</small>
        </div>
        <button aria-label="Menu du compte" onClick={() => setOpen(!open)}
          style={{ all: "unset", cursor: "pointer", width: 38, height: 38, borderRadius: "50%", background: "var(--g)", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>
          {ini(user.name)}
        </button>
        {open && (
          <div className="card" style={{ position: "absolute", right: 34, top: 70, zIndex: 10, padding: 8, width: 230 }}>
            <button className="btn sm alt" style={{ display: "block", marginBottom: 6 }} onClick={close(onSwitch)}>{pre ? "Espace hôpital" : "Espace prestataire"}</button>
            <button className="btn sm alt" style={{ display: "block", marginBottom: 6 }} onClick={close(onLogout)}>Se déconnecter</button>
            <button className="btn sm alt" style={{ display: "block" }} onClick={close(onReset)}>Réinitialiser les données</button>
          </div>
        )}
      </div>
    </header>
  );
}
