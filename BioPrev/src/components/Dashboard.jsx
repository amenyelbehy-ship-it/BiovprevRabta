import { SC, base, dt, fi, firstName, lateTasks } from "../utils.js";

export default function Dashboard({ EQ, DOS, user }) {
  const late = lateTasks(EQ);
  const ko = EQ.filter((e) => e.ko).length;
  const cnt = {};
  EQ.forEach((e) => e.h.forEach((x) => { if (x.k === "Corrective") cnt[e.sv] = (cnt[e.sv] || 0) + 1; }));
  const mx = Math.max(1, ...Object.keys(SC).map((k) => cnt[k] || 0));
  const events = EQ.flatMap((e) => e.h.map((x) => [x.d, e.n, `${x.k} : ${x.t}`])).sort((a, b) => (a[0] < b[0] ? 1 : -1));
  const date = base.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <h1>Bonjour {firstName(user.name)}</h1>
      <p className="sub">{date} · état du parc biomédical</p>
      <div className="grid g4">
        <div className="card stat"><b>{EQ.length}</b><span>Équipements suivis</span></div>
        <div className="card stat"><b style={{ color: "var(--g)" }}>{Math.round(((EQ.length - ko) / EQ.length) * 100)} %</b><span>Disponibilité du parc</span></div>
        <div className="card stat"><b style={{ color: "var(--w)" }}>{late.length}</b><span>Contrôles en retard</span></div>
        <div className="card stat"><b>{DOS.length}</b><span>Dossiers en cours</span></div>
      </div>
      <div className="grid g2" style={{ marginTop: 16 }}>
        <div className="card">
          <h2>Alertes</h2>
          {DOS.filter((d) => d.i === 3).map((d) => (
            <div className="tk" key={d.r}>
              <div>{d.n} : en attente du ministère<small>Dossier {d.r} · depuis {-d.s} jours</small></div>
              <span className="tag ko">Urgent</span>
            </div>
          ))}
          {late.slice(0, 3).map(([e, t], i) => (
            <div className="tk" key={i}>
              <div>{t.t}<small>{e.n} · {dt(t.o)}</small></div>
              <span className="tag warn">En retard</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h2>Interventions correctives par service</h2>
          {Object.keys(SC).map((k) => {
            const c = cnt[k] || 0;
            return (
              <div className="bar" key={k}>
                <span>{k}</span><i style={{ width: `${(c / mx) * 60 + 2}%` }} /><em>{c}</em>
              </div>
            );
          })}
        </div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h2>Activité récente</h2>
        {events.slice(0, 5).map((x, i) => (
          <div className="tk" key={i}><div>{x[1]} · {x[2]}<small>{fi(x[0])} · Équipe biomédicale</small></div></div>
        ))}
      </div>
    </>
  );
}
