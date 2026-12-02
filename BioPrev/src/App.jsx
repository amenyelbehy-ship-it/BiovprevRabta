import { useEffect, useState } from "react";
import { SC, TODAY, buildDossiers, buildEquipment, load, save } from "./utils.js";
import Login from "./components/Login.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import { AddEquipment, EquipmentList, EquipmentSheet } from "./components/Equipments.jsx";
import Calendar from "./components/Calendar.jsx";
import Report from "./components/Report.jsx";
import Procedures from "./components/Procedures.jsx";
import Provider from "./components/Provider.jsx";

const NO_FILTER = { sv: "Tous", q: "" };

export default function App() {
  const saved = load("bp");
  const [EQ, setEQ] = useState(() => saved?.EQ ?? buildEquipment());
  const [DOS, setDOS] = useState(() => saved?.DOS ?? buildDossiers());
  const [accounts, setAccounts] = useState(() => load("bpu") || []);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("hop");
  const [view, setView] = useState("dash");
  const [sel, setSel] = useState(null); // id d’équipement, "add" ou null
  const [filter, setFilter] = useState(NO_FILTER);

  useEffect(() => save("bp", { EQ, DOS }), [EQ, DOS]);
  useEffect(() => save("bpu", accounts), [accounts]);

  const go = (v) => { setView(v); setSel(null); document.getElementById("mn")?.scrollTo(0, 0); };
  const enter = (name, r) => { setUser({ name }); setRole(r); go(r === "pre" ? "pdash" : "dash"); };
  const switchRole = () => enter(user.name, role === "hop" ? "pre" : "hop");
  const patchEq = (match, fn) => setEQ((list) => list.map((e) => (match(e) ? fn(e) : e)));
  const addHistory = (e, k, t) => ({ ...e, h: [...e.h, { d: TODAY, k, t }] });

  const markDone = (id, i) => patchEq((e) => e.id === id, (e) => addHistory({ ...e, tk: e.tk.map((t, j) => (j === i ? { ...t, done: 1 } : t)) }, "Préventive", e.tk[i].t));
  const addDoc = (id, name) => patchEq((e) => e.id === id, (e) => addHistory({ ...e, d: [...e.d, name] }, "Document", `Document ajouté : ${name}`));

  const createEquipment = (f) => {
    const id = "n" + Date.now();
    const [y, m] = f.mes ? f.mes.split("-") : [];
    setEQ((list) => [...list, {
      id, n: f.n.trim(), sv: f.sv, mq: f.mq.trim() || "—", mes: y ? `${m}/${y}` : "—", ko: 0,
      inv: "RAB-" + SC[f.sv] + "-" + String(100 + list.length * 37).padStart(4, "0"),
      sn: f.sn.trim() || "SN-" + (40000 + list.length * 1873),
      tk: [{ t: "Contrôle préventif initial", o: 30, done: 0 }], h: [], d: ["Fiche de santé"],
    }]);
    setSel(id);
  };

  const reportFault = (name, desc, urg) => {
    patchEq((e) => e.n === name, (e) => addHistory({ ...e, ko: 1 }, "Signalement", desc));
    setDOS((list) => [...list, { n: name, i: 1, r: "DT-2026-0" + (143 + list.length), o: 0, s: 0, u: urg, x: desc }]);
    go("proc");
  };

  const nextStep = (k) => {
    const d = DOS[k];
    setDOS((list) => list.map((x, j) => (j === k ? { ...x, i: x.i + 1, s: 0 } : x)));
    if (d.i + 1 === 8) patchEq((e) => e.n === d.n, (e) => ({ ...e, ko: 0 }));
  };

  const attach = (k, key, name, label) => {
    const d = DOS[k];
    setDOS((list) => list.map((x, j) => (j === k ? { ...x, [key]: name } : x)));
    patchEq((e) => e.n === d.n, (e) => addHistory({ ...e, d: [...e.d, name] }, "Document", `${label} : ${name}`));
  };
  const LABELS = { dv: "Devis", fi: "Fiche d’intervention", f: "Facture" };

  const reset = () => {
    localStorage.removeItem("bp");
    setEQ(buildEquipment()); setDOS(buildDossiers()); setFilter(NO_FILTER); go(role === "pre" ? "pdash" : "dash");
  };

  const onQuery = (q) => { setFilter({ sv: "Tous", q }); go("eq"); };

  if (!user) {
    return <Login accounts={accounts} onLogin={enter}
      onCreate={(a) => { setAccounts([...accounts, a]); enter(a.n, a.r); }} />;
  }

  const current = EQ.find((e) => e.id === sel);
  let content;
  if (view === "dash") content = <Dashboard EQ={EQ} DOS={DOS} user={user} />;
  else if (view === "eq") {
    content = sel === "add" ? <AddEquipment onBack={() => setSel(null)} onSave={createEquipment} />
      : current ? <EquipmentSheet e={current} onBack={() => setSel(null)} onDone={(i) => markDone(current.id, i)} onAddDoc={(n) => addDoc(current.id, n)} />
      : <EquipmentList EQ={EQ} filter={filter} setFilter={setFilter} onOpen={setSel} onAdd={() => setSel("add")} />;
  }
  else if (view === "cal") content = <Calendar EQ={EQ} onOpen={(id) => { setView("eq"); setSel(id); }} />;
  else if (view === "rep") content = <Report EQ={EQ} onSend={reportFault} />;
  else if (view === "proc") content = <Procedures DOS={DOS} onNext={nextStep}
    onInvoice={(k, n) => attach(k, "f", n, "Facture reçue")} />;
  else content = <Provider DOS={DOS} onUpload={(k, key, n) => attach(k, key, n, `${LABELS[key]} reçu(e) du prestataire`)} />;

  return (
    <>
      <Sidebar role={role} view={view} go={go} />
      <main id="mn">
        <Header user={user} role={role} query={filter.q} onQuery={onQuery}
          onBell={() => go(role === "pre" ? "pdash" : "dash")} onSwitch={switchRole}
          onLogout={() => setUser(null)} onReset={reset} />
        <div>{content}</div>
      </main>
    </>
  );
}
