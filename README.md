# MOTUS - Le Jeu des Mots 🎮

Une version moderne du jeu MOTUS créée avec React, Vite et déployable sur Vercel.

## Fonctionnalités

✨ **Gameplay moderne** avec interface épurée
🎨 **Design responsive** (mobile et desktop)
💾 **Persistance des scores** avec localStorage
⌨️ **Support clavier complet** (souris et clavier physique)
🌐 **Base de mots française** complète
📊 **Statistiques** (victoires, défaites, moyenne)

## Installation

### Prérequis
- Node.js 16+ 
- npm ou yarn

### Étapes

1. **Installer les dépendances**
```bash
npm install
```

2. **Lancer en développement**
```bash
npm run dev
```

L'app ouvrira automatiquement sur `http://localhost:3000`

3. **Construire pour la production**
```bash
npm run build
```

## Déploiement sur Vercel

### Option 1 : Déploiement automatique avec GitHub

1. **Poussez votre code sur GitHub**
```bash
git add .
git commit -m "React MOTUS app"
git push origin main
```

2. **Connectez votre repo à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez "New Project"
   - Sélectionnez votre repo
   - Vercel détecte automatiquement la config Vite
   - Cliquez "Deploy"

### Option 2 : Déploiement avec Vercel CLI

```bash
npm install -g vercel
vercel
```

Suivez les prompts et c'est déployé! 🚀

## Comment jouer

1. Trouvez le mot caché en 6 tentatives
2. La première lettre est révélée
3. Les couleurs indiquent:
   - 🔴 **Rouge** : Lettre bien placée
   - 🟡 **Jaune** : Lettre présente mais mal placée
   - ⚫ **Gris** : Lettre absente

## Architecture

```
src/
├── components/
│   ├── Header.jsx
│   ├── Stats.jsx
│   ├── GameBoard.jsx
│   ├── Keyboard.jsx
│   └── Modal.jsx
├── data/
│   └── words.js        # Base de mots français
├── styles/
│   └── index.css
├── App.jsx             # Logique principale
└── main.jsx
```

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool (rapide et moderne)
- **CSS3** - Styling (gradients, glassmorphism)
- **localStorage** - Persistance des données

## Améliorations possibles

- [ ] Ajouter des niveaux de difficulté
- [ ] Intégrer une vraie API de mots
- [ ] Système de progression/achievements
- [ ] Mode multijoueur
- [ ] Thème sombre/clair
- [ ] Partage de résultats

## Auteur

**Jordan** - jordan.valente@hotmail.fr

**Amusez-vous bien !** 🎉
