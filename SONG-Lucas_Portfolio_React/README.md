# Portfolio Lucas SONG — version React

Portage en React (Vite) du portfolio HTML / CSS / JS.

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans dist/
npm run preview  # prévisualiser le build
```

## Structure

```
src/
├── main.jsx            point d'entrée
├── App.jsx             assemble les sections + visionneuse PDF
├── index.css           styles (repris de style.css)
├── components/         une section = un composant (Hero, Stage, Projects…)
│   ├── Section.jsx     gabarit commun (label + titre)
│   └── Modal.jsx       <dialog> natif piloté par React
├── data/               contenu (projets, stage, tableau BTS, veilles)
├── hooks/              useTheme (clair/sombre), useParallax (fond)
└── assets/img/         images importées par Vite
public/assets/          PDF (CV, tableau E5)
```

Pour modifier le contenu (ajouter un projet, une réalisation au tableau BTS…),
il suffit généralement d'éditer les fichiers de `src/data/`.
