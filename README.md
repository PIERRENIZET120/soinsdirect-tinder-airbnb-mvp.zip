# SoinsDirect — MVP (Tinder x Airbnb)

MVP React + Vite + Tailwind pour une plateforme de mise en relation avec :
- Mode **Swipe** (Tinder)
- Mode **Parcourir** (Airbnb) avec filtres (catégorie, ville, prix, recherche)
- Cartes riches (photo, rating, tags, disponiblités)

## Démarrer en local

```bash
npm install
npm run dev
```

## Déployer sur GitHub (étapes rapides)

1. Crée un nouveau repository vide sur GitHub (sans README/License au moment de la création).
2. Ensuite, en terminal dans ce dossier :

```bash
git init
git add .
git commit -m "init: SoinsDirect MVP — Tinder x Airbnb"
git branch -M main
git remote add origin https://github.com/<ton-user>/<ton-repo>.git
git push -u origin main
```

## Ouvrir dans GitHub Codespaces

- Sur la page du repo GitHub > **Code** > **Create codespace on main**.
- Puis : `npm install` et `npm run dev`.

## Déploiement (option)

- **Vercel** : importer le repo GitHub, framework *Vite*.  
- **Netlify** : build command `npm run build`, publish dir `dist`.

---

> Code généré automatiquement pour l'exemple. Remplace les données mock par tes vraies données et branche un backend (Stripe, auth, calendriers) si besoin.
