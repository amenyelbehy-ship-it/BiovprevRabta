import { useState } from "react";
import { hashPassword } from "../utils.js";

const Logo = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
    <rect width="30" height="30" rx="8" fill="#d7263d" />
    <path d="M4 16h6l3-7 4 13 3-6h6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export { Logo };

export default function Login({ accounts, onCreate, onLogin }) {
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [s, setS] = useState({ name: "", email: "", pw: "", role: "hop" });

  async function enter(forceRole) {
    const h = await hashPassword(pw);
    const a = accounts.find((x) => x.e === email.trim().toLowerCase() && x.h === h);
    if (!a) return setErr("E-mail ou mot de passe incorrect. Pas encore de compte ? Créez-en un.");
    setErr("");
    onLogin(a.n, forceRole || a.r);
  }

  async function create() {
    const e = s.email.trim().toLowerCase();
    if (s.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(e) || s.pw.length < 6)
      return setErr("Renseignez un nom, un e-mail valide et un mot de passe de 6 caractères minimum.");
    if (accounts.some((x) => x.e === e)) return setErr("Cette adresse e-mail a déjà un compte. Connectez-vous.");
    onCreate({ n: s.name.trim(), e, h: await hashPassword(s.pw), r: s.role });
  }

  const up = (k) => (ev) => setS({ ...s, [k]: ev.target.value });

  return (
    <div id="login">
      {!signup ? (
        <div className="lc">
          <Logo size={44} />
          <h1>BioPrev</h1>
          <p className="sub" style={{ margin: 0 }}>CHU La Rabta · Maintenance biomédicale</p>
          <label htmlFor="lu">Adresse e-mail professionnelle</label>
          <input id="lu" type="email" placeholder="prenom.nom@exemple.com" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label htmlFor="lp">Mot de passe</label>
          <input id="lp" type="password" placeholder="Votre mot de passe" autoComplete="current-password" value={pw}
            onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === "Enter" && enter()} />
          <button className="btn" style={{ marginTop: 20, width: "100%" }} onClick={() => enter()}>Se connecter</button>
          <button className="btn alt" style={{ marginTop: 10, width: "100%" }} onClick={() => enter("pre")}>Connexion prestataire</button>
          <div role="alert" style={{ color: "var(--k)", fontSize: 13, marginTop: 10, minHeight: 16 }}>{err}</div>
          <p style={{ textAlign: "center", margin: "10px 0 0", fontSize: 14 }}>
            Pas encore de compte ?{" "}
            <a href="#" style={{ color: "var(--navy2)", fontWeight: 700 }} onClick={(e) => { e.preventDefault(); setErr(""); setSignup(true); }}>Créer un compte</a>
          </p>
        </div>
      ) : (
        <div className="lc">
          <h1>Créer un compte</h1>
          <p className="sub" style={{ margin: 0 }}>Accès à BioPrev · CHU La Rabta</p>
          <label htmlFor="sn">Nom complet</label>
          <input id="sn" placeholder="Prénom Nom" autoComplete="name" value={s.name} onChange={up("name")} />
          <label htmlFor="se">Adresse e-mail</label>
          <input id="se" type="email" placeholder="prenom.nom@exemple.com" autoComplete="email" value={s.email} onChange={up("email")} />
          <label htmlFor="sp">Mot de passe (6 caractères minimum)</label>
          <input id="sp" type="password" autoComplete="new-password" value={s.pw} onChange={up("pw")} />
          <label htmlFor="sr">Espace</label>
          <select id="sr" value={s.role} onChange={up("role")}>
            <option value="hop">Espace hôpital (atelier biomédical)</option>
            <option value="pre">Espace prestataire</option>
          </select>
          <div role="alert" style={{ color: "var(--k)", fontSize: 13, marginTop: 10, minHeight: 16 }}>{err}</div>
          <button className="btn" style={{ marginTop: 10, width: "100%" }} onClick={create}>Créer mon compte</button>
          <button className="btn alt" style={{ marginTop: 10, width: "100%" }} onClick={() => { setErr(""); setSignup(false); }}>Retour à la connexion</button>
        </div>
      )}
    </div>
  );
}
