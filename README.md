# Kasa – Application web de location immobilière

> Projet 5 du parcours **Développeur Web** d'OpenClassrooms : *Créez une application web de location immobilière avec React*
> Bloc de compétences RNCP38145BC02 – Développer les fonctionnalités front-end et back-end d'une solution informatique

**Site en ligne** : https://zanoulez.github.io/OCR_projet_Kasa/

## But du projet

Implémenter le front-end de Kasa, une application de location de logements entre particuliers. L'interface est découpée en composants React réutilisables et la navigation entre les pages est gérée avec React Router.

## Compétences ciblées

- Initialiser une application avec Vite
- Configurer la navigation entre les pages de l'application avec React Router
- Développer des éléments de l'interface d'un site web grâce à des composants React
- Mettre en œuvre des animations CSS
- Développer une interface web avec Sass

## Pages

| Route | Page |
| --- | --- |
| `/` | Accueil : bannière et liste des logements |
| `/hebergement/:id` | Fiche d'un logement : carrousel, hôte, note, tags, description et équipements |
| `/a-propos` | À propos : bannière et menus dépliants |
| `*` | Page d'erreur 404 |

Un identifiant de logement inconnu affiche également la page d'erreur.

## Composants principaux

- `Banner` : bannière avec image, texte et opacité paramétrables
- `Card` : carte d'un logement
- `Collapses` : menu dépliant animé
- `Slideshow` : carrousel qui boucle, avec compteur d'images
- `Router` : déclaration des routes (`HashRouter`, adapté à GitHub Pages)

## Technologies

- React 19 et React Router 7
- Vite
- Sass (syntaxe indentée)
- Font Awesome
- ESLint
- GitHub Actions et GitHub Pages

Les données des logements proviennent du fichier statique `src/api.json`.

## Structure

```
src/
├── components/     # Composants réutilisables et leurs styles
├── pages/          # Une page par route
├── assets/         # Images et styles des pages
├── Layout.jsx      # En-tête et pied de page communs
├── api.json        # Données des logements
└── collapses.json  # Contenus de la page À propos
```

## Lancer le projet

Prérequis : Node.js 22 et npm.

```bash
git clone https://github.com/ZanouLeZ/OCR_projet_Kasa.git
cd OCR_projet_Kasa
npm install
npm run dev
```

L'application est disponible sur http://localhost:5173/OCR_projet_Kasa/.

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build |
| `npm run lint` | Analyse du code avec ESLint |

## Déploiement

Chaque push sur `main` déclenche le build et la publication sur GitHub Pages avec GitHub Actions (`.github/workflows/static.yml`).

## Auteur

Alexandre Zanelly – [GitHub](https://github.com/ZanouLeZ)
