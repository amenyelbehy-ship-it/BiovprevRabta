# BioPrevRabta – Application de gestion de la maintenance biomédicale

## 1. Présentation du projet

**BioPrev** est une application web destinée à faciliter la gestion et le suivi de la maintenance des équipements biomédicaux au sein des établissements de santé.

L'objectif principal de cette application est d'améliorer la disponibilité, la sécurité et la durée de vie des équipements médicaux grâce à une meilleure organisation des opérations de maintenance préventive et corrective.

L'application permet de centraliser les informations relatives aux équipements, de suivre les interventions techniques et de faciliter la communication entre les responsables de maintenance et les prestataires techniques.

## 2. Objectifs de l'application

BioPrev a pour objectifs de :

- Centraliser les informations des équipements biomédicaux.
- Organiser et planifier les opérations de maintenance préventive.
- Faciliter le signalement des pannes.
- Assurer le suivi des interventions de maintenance corrective.
- Consulter l'historique des opérations effectuées.
- Améliorer la disponibilité des équipements médicaux.
- Faciliter la gestion des procédures techniques.

## 3. Fonctionnalités principales

L'application est organisée autour de plusieurs modules :

### Tableau de bord
- Visualisation des statistiques générales.
- Suivi de l'état des équipements.
- Consultation des alertes de maintenance.
- Vue globale de l'activité.

### Gestion des équipements
- Consultation de la liste des équipements.
- Recherche des équipements.
- Consultation des informations techniques.
- Suivi de leur état de fonctionnement.

### Maintenance préventive
- Planification des opérations de maintenance.
- Consultation du calendrier.
- Suivi des contrôles périodiques.
- Identification des maintenances en retard.

### Maintenance corrective
- Signalement des pannes.
- Description des problèmes techniques.
- Suivi des demandes d'intervention.
- Suivi des réparations.

### Gestion des procédures
- Consultation des procédures techniques.
- Organisation des documents liés à la maintenance.

## 4. Technologies utilisées

Le projet utilise les technologies suivantes :

| Technologie | Rôle |
|---|---|
| React.js | Développement de l'interface utilisateur |
| JavaScript | Gestion des interactions et de la logique |
| HTML5 | Structure des pages |
| CSS3 | Mise en forme et design |
| Vite | Serveur de développement et compilation |
| Node.js | Environnement d'exécution |
| npm | Gestion des dépendances |

## 5. Architecture du projet

Le projet est organisé selon une structure React :

``````
BioPrev/
├── index.html
├── package.json
├── vite.config.js
├── demo/
│   └── BioPrev_demo_jury.mp4   vidéo de démonstration pour le jury
└── src/
    ├── main.jsx          point d'entrée : monte <App /> dans #root
    ├── App.jsx           état global, navigation, authentification
    ├── data.js           données de démonstration des équipements
    ├── utils.js          fonctions utilitaires (dates, hachage, stockage)
    ├── styles.css        thème et mise en page
    └── components/
        ├── Login.jsx        connexion et création de compte
        ├── Sidebar.jsx      menu latéral
        ├── Header.jsx       recherche, notifications, menu du compte
        ├── Dashboard.jsx    statistiques et alertes
        ├── Equipments.jsx   liste, fiche et ajout d'équipement
        ├── Calendar.jsx     calendrier de maintenance
        ├── Report.jsx       signalement d'une panne
        ├── Procedures.jsx   suivi des dossiers de réparation
        ├── Provider.jsx     espace prestataire
        ├── QRCode.jsx       QR code d'équipement
        └── Tag.jsx          étiquette d'état
```
```

## 6. Prérequis

Pour installer et exécuter le projet, il faut disposer de :

- Windows, Linux ou macOS.
- Node.js (version LTS recommandée).
- npm (installé automatiquement avec Node.js).
- Visual Studio Code (recommandé).
- Un navigateur web (Chrome, Edge ou Firefox).

Téléchargement de Node.js :

https://nodejs.org/

## 7. Installation du projet

### Étape 1 : Télécharger le code source

Cloner le dépôt GitHub :

```bash

```

Il est également possible de télécharger le projet au format ZIP depuis GitHub.

### Étape 2 : Ouvrir le dossier

Ouvrir le dossier du projet dans Visual Studio Code.

Accéder au dossier qui contient le fichier `package.json`.

### Étape 3 : Installer les dépendances

Ouvrir le terminal de Visual Studio Code et exécuter :

```bash
npm install
```

Cette commande installe les bibliothèques nécessaires au fonctionnement du projet.

## 8. Lancement de l'application

Pour démarrer l'application en mode développement, exécuter :

```bash
npm run dev
```

Vite démarre alors le serveur de développement.

Ouvrir ensuite le navigateur et accéder à :

http://localhost:5173/

L'interface de BioPrev sera accessible localement.

**Important :** le serveur doit rester actif dans le terminal pendant l'utilisation de l'application.

## 9. Compilation pour la production

Pour générer une version optimisée de l'application :

```bash
npm run build
```

Les fichiers compilés seront générés dans le dossier `dist/`.

Pour prévisualiser cette version :

```bash
npm run preview
```

## 10. Accès au code source

Le code source du projet est disponible publiquement sur GitHub :

https://github.com/amenyelbehby-ship-it/BiovprevRabta

## 11. Conclusion

BioPrev est un projet visant à moderniser et à faciliter la gestion de la maintenance biomédicale.

L'utilisation de React permet de développer une interface modulaire et dynamique, facilitant l'évolution et la maintenance de l'application.

Ce projet constitue une solution informatique destinée à améliorer le suivi des équipements médicaux et l'organisation des interventions techniques.

---

**Projet :** BioPrev – Maintenance biomédicale  
**Domaine :** génie biomédica 
**Frontend :** React.js  
**Outil de développement :** Vite  
**Gestion du code source :** GitHub
