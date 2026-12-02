import { RAW } from "./data.js";

export const base = new Date();
base.setHours(12, 0, 0, 0);

export const SC = { "Urologie": "UR", "Néphrologie": "NE", "Imagerie médicale": "IM", "Cardio-vasculaire": "CV", "Gastro-entérologie": "GA", "Ophtalmologie": "OP", "Réanimation": "RE" };
export const STEPS = ["Demande", "Diagnostic", "Expertise", "Ministère", "Commande", "Réparation", "Facture reçue", "Contrôle", "Remise en service"];
export const TODAY = `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`;

export const fd = (o) => new Date(base.getTime() + o * 864e5).toLocaleDateString("fr-FR");
export const fi = (s) => s.split("-").reverse().join("/");
export const dt = (o) => (o < 0 ? `en retard de ${-o} j` : o === 0 ? "aujourd’hui" : `dans ${o} j`);
export const ini = (n) => n.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
export const firstName = (n) => n.trim().split(/\s+/)[0];

export async function hashPassword(t) {
  try {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
  } catch {
    return "p:" + btoa(unescape(encodeURIComponent(t)));
  }
}

export const load = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

export function buildEquipment() {
  return RAW.map((r, i) => ({
    id: r[0], n: r[1], sv: r[2], mq: r[3], mes: r[4], ko: r[5],
    inv: "RAB-" + SC[r[2]] + "-" + String(100 + i * 37).padStart(4, "0"),
    sn: "SN-" + (40000 + i * 1873),
    tk: r[6].map((t) => ({ t: t[0], o: t[1], done: 0 })),
    h: r[7].map((x) => ({ d: x[0], k: x[1], t: x[2] })),
    d: r[8] || ["Fiche de santé"],
  }));
}

export function buildDossiers() {
  return [
    { n: "Générateur d’hémodialyse", i: 3, r: "DT-2026-0142", o: -21, s: -21, dv: "Devis_pompe_AK98.pdf" },
    { n: "Arceau chirurgical en C", i: 4, r: "DT-2026-0138", o: -34, s: -6, dv: "Devis_cartes_arceau.pdf" },
  ];
}

export function equipStatus(e) {
  if (e.ko) return ["ko", "En panne"];
  if (e.tk.some((t) => !t.done && t.o < 0)) return ["warn", "À contrôler"];
  return ["ok", "En service"];
}

export const lateTasks = (EQ) => EQ.flatMap((e) => e.tk.filter((t) => !t.done && t.o < 0).map((t) => [e, t]));
