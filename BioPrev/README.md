# BioPrev – maintenance biomédicale

Application React (Vite) de suivi de la maintenance biomédicale du CHU La Rabta :
tableau de bord, parc d’équipements, calendrier préventif, signalement de pannes,
suivi des procédures et espace prestataire.

▶ **Démonstration vidéo** : [`demo/BioPrev_demo_jury.mp4`](demo/BioPrev_demo_jury.mp4)

## Premiers pas
Au premier lancement, aucun compte n’existe : cliquez sur **Créer un compte**,
choisissez l’espace *hôpital* ou *prestataire*, puis connectez-vous.
Le bouton **Connexion prestataire** ouvre l’espace prestataire avec un compte existant.
Le menu rond (en haut à droite) permet de changer d’espace, de se déconnecter
ou de réinitialiser les données de démonstration.

## Lancer en local
```bash
npm install
npm run dev
```

## Construire
```bash
npm run build
```

## Déploiement (GitHub Pages)
Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
Dans *Settings → Pages*, choisir **Source : GitHub Actions**.

## Structure
- `src/App.jsx` : état global et navigation
- `src/components/` : écrans (Dashboard, Equipments, Calendar, Report, Procedures, Provider, Login…)
- `src/data.js` : données initiales (25 équipements)
- `src/utils.js` : fonctions utilitaires
- `src/styles.css` : styles
- `demo/` : vidéo de démonstration

Les données et comptes sont stockés dans le `localStorage` du navigateur (démonstration uniquement :
pas de serveur, mots de passe non adaptés à un usage en production).
