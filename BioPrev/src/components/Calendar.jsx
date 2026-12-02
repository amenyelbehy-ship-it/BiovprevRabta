import { dt, fd } from "../utils.js";

const GROUPS = [["En retard", (o) => o < 0], ["Cette semaine", (o) => o >= 0 && o <= 7], ["Plus tard", (o) => o > 7]];

export default function Calendar({ EQ, onOpen }) {
  const all = EQ.flatMap((e) => e.tk.filter((t) => !t.done).map((t) => [e, t])).sort((x, y) => x[1].o - y[1].o);
  return (
    <>
      <h1>Calendrier de maintenance</h1>
      <p className="sub">{all.length} tâches planifiées</p>
      {GROUPS.map(([label, test]) => {
        const list = all.filter(([, t]) => test(t.o));
        return list.length ? (
          <div className="card" style={{ marginBottom: 16 }} key={label}>
            <h2>{label}</h2>
            {list.map(([e, t], i) => (
              <div className="tk" key={i}>
                <div><b>{e.n}</b> · {t.t}<small>{fd(t.o)} · {dt(t.o)}</small></div>
                <button className="btn sm alt" onClick={() => onOpen(e.id)}>Ouvrir la fiche</button>
              </div>
            ))}
          </div>
        ) : null;
      })}
    </>
  );
}
