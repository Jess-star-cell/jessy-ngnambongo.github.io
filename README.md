# Portfolio de Jessy Ngnambongo

Ceci est un template de portfolio en français.

Contenu créé:
- `index.html`, `about.html`, `contact.html` — pages statiques
- `assets/css/style.css` — styles (thème sombre / clair)
- `assets/js/main.js` — bascule thème + gestion du formulaire
- `assets/images/logo.svg` — logo SVG (initiales JN)
- `backend/` — backend Node.js minimal pour stocker les messages de contact

Comment lancer le frontend
- Ouvrez les fichiers HTML directement dans un navigateur (double-cliquez sur `index.html`) ou servez le dossier via un simple serveur (ex: `npx http-server` ou `live-server`).

Backend (contact)
1. Ouvrez PowerShell dans `backend`:

```powershell
cd backend
npm install
npm start
```

2. Le serveur écoute par défaut sur `http://localhost:3000`.
3. Le formulaire POST `/api/contact` enregistre les messages dans `backend/messages.json`.

Remarques et prochaines étapes
- Pour envoyer des e‑mails réels, intégrer un service SMTP/SendGrid/Mailgun dans `server.js`.
- Ajouter validations et protection (rate limit, CAPTCHA) pour éviter les abus.
- Ajouter images réelles et mettre à jour les liens projets dans `index.html`.

Utiliser Tailwind pour prototypage
- J'ai ajouté Tailwind via le CDN dans les pages HTML pour que vous puissiez utiliser les classes utilitaires immédiatement. C'est idéal pour prototypage rapide.
- Pour un usage en production et dans React, préférez une intégration Tailwind native (PostCSS) : voir la section suivante.

Migrer vers React (Vite) + Tailwind (recommandé)
1. Depuis la racine du projet, créez une app Vite React :

```powershell
cd 'C:\Users\onlin\Desktop\Portofolio'
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
```

2. Installer Tailwind et configurer (PostCSS) :

```powershell
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Configurez `tailwind.config.cjs` :

```js
module.exports = {
	content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
	theme: { extend: {} },
	plugins: [],
}
```

4. Ajoutez Tailwind directives dans `src/index.css` :

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

5. Déplacez votre HTML/CSS vers des composants React et utilisez les classes Tailwind.

Déployer sur GitHub (options)
- GitHub Pages: vous pouvez déployer la build (par ex. `npm run build`) sur Pages en utilisant `gh-pages` ou GitHub Actions.
- Recommandé: Vercel ou Netlify pour une configuration plus simple et déploiement continu (ils détectent Vite automatiquement).

Je peux également scaffolder une app Vite + Tailwind dans `my-portfolio` et y migrer le contenu si vous voulez que je le fasse maintenant.
