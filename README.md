# RCOM-SERVICES

Site vitrine statique pour l'agence de communication **RCOM-SERVICES** (Niamey, Niger).

## Pages

- `index.html` — accueil, services, réalisations, partenaires, contact
- `about.html` — à propos, métriques, mission, équipe, contact

## Prérequis

- [Node.js](https://nodejs.org/) 18+ (pour compiler Tailwind CSS)

## Installation

```bash
npm install
```

## Développement

Recompiler le CSS Tailwind à chaque modification de classes dans le HTML :

```bash
npm run watch:css
```

Ou une seule fois :

```bash
npm run build:css
```

## Prévisualisation

Ouvrir `index.html` dans le navigateur, ou servir le dossier localement :

```bash
npx serve .
```

## Structure

```
rcom/
├── index.html
├── about.html
├── css/
│   ├── input.css      # entrée Tailwind
│   ├── tailwind.css   # CSS généré (ne pas éditer à la main)
│   ├── style.css      # styles custom
│   └── aos.css
├── js/
│   ├── script.js
│   ├── whatsapp-form.js
│   ├── counter.js
│   └── aos.js
└── images/
```

## Déploiement

1. `npm run build:css`
2. Publier le contenu du dépôt (sauf `node_modules/`) sur tout hébergeur statique (Netlify, GitHub Pages, serveur Apache/Nginx, etc.)

Le formulaire de contact ouvre WhatsApp (`js/whatsapp-form.js`) avec le numéro métier configuré.
