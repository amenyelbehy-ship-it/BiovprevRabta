import { Logo } from "./Login.jsx";

const HOP = [["dash", "Tableau de bord"], ["eq", "Équipements"], ["cal", "Calendrier"], ["rep", "Signaler une panne"], ["proc", "Suivi des procédures"]];
const PRE = [["pdash", "Mes interventions"]];

export default function Sidebar({ role, view, go }) {
  const items = role === "pre" ? PRE : HOP;
  return (
    <aside>
      <div className="logo"><Logo size={30} />BioPrev</div>
      <small style={{ padding: "0 8px 14px" }}>CHU La Rabta · Maintenance biomédicale</small>
      <nav>
        {items.map(([v, label]) => (
          <button key={v} className={view === v ? "on" : ""} onClick={() => go(v)}>{label}</button>
        ))}
      </nav>
      <div className="demo"><small style={{ textAlign: "center" }}>BioPrev 1.0</small></div>
    </aside>
  );
}
