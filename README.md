# LogiTrack NgRx - Catalogue Produits Client

[![Angular](https://img.shields.io/badge/Angular-21-red?logo=angular)](https://angular.io/)
[![NgRx](https://img.shields.io/badge/NgRx-21-9F4784?logo=ngrx)](https://ngrx.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Application Angular front-end dédiée à la consommation de l'API REST LogiTrack. Gestion d'état centralisée avec **NgRx**, catalogue produits client avec authentification JWT.

---

## Sommaire

- [Objectif](#-objectif)
- [Fonctionnalités](#-fonctionnalités)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Architecture](#️-architecture)
- [Technologies](#-technologies)
- [API Backend](#-api-backend)
- [NgRx Flow](#-ngrx-flow)
- [Scripts disponibles](#-scripts-disponibles)
- [Documentation](#-documentation)
- [Tests & DevTools](#-tests--devtools)
- [Structure du projet](#-structure-du-projet)
- [Contribution](#-contribution)
- [Licence](#-licence)
- [Auteur & Contact](#-auteur--contact)

---

## 🎯 Objectif

Module client pour le système LogiTrack : catalogue de produits actifs avec gestion d'état NgRx, authentification, filtres, tri et pagination.

**Fonctionnalités principales :**

- ✅ Authentification JWT (login / logout)
- ✅ Catalogue produits actifs uniquement
- ✅ Pagination (10, 20, 50 par page)
- ✅ Recherche par SKU et nom
- ✅ Filtre par catégorie (dynamique)
- ✅ Tri par colonnes (SKU, nom, catégorie)
- ✅ Page détail produit
- ✅ Gestion d'état centralisée NgRx
- ✅ États UX (loading, erreur, vide)

---

## ✨ Fonctionnalités

| Module | Description |
|--------|-------------|
| **Authentification** | Connexion JWT, guard, interceptor, redirection par rôle |
| **Catalogue** | Liste produits, filtres, tri, pagination |
| **Détail produit** | Vue détaillée par SKU (nom, catégorie, prix, statut) |
| **NgRx Store** | Actions, Reducer, Effects, Selectors |
| **UI/UX** | États loading, erreur, vide, icônes SVG |

---

## 📋 Prérequis

- **Node.js** : >= 20.x (LTS recommandé)
- **npm** : >= 10.x
- **Backend LogiTrack** : API Spring Boot démarrée sur `http://localhost:8080`

---

## 🚀 Installation

```bash
# Cloner le dépôt (si applicable)
git clone <url-du-depot>
cd logistics-NgRx

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start
```

**Accès :** [http://localhost:4201](http://localhost:4201)

---

## ⚙️ Configuration

| Variable / Fichier | Description | Défaut |
|--------------------|-------------|--------|
| `API_CONFIG.baseUrl` | URL de l'API backend | `http://localhost:8080/api` |
| Port serveur | Port de l'app Angular | `4201` |

Modifier `src/app/core/config/api.config.ts` pour changer l'URL de l'API.

---

## 🏗️ Architecture

```
src/app/
├── core/
│   ├── config/          # Configuration API
│   ├── guards/          # AuthGuard
│   ├── interceptors/    # AuthInterceptor (JWT)
│   ├── models/          # Interfaces (Product, Auth, etc.)
│   └── services/        # AuthService, ProductService
├── store/
│   ├── index.ts         # AppState
│   └── products/
│       ├── products.actions.ts
│       ├── products.reducer.ts
│       ├── products.effects.ts
│       └── products.selectors.ts
├── features/
│   ├── auth/login/      # Page de connexion
│   └── client/products/
│       ├── products-list/   # Liste + filtres + pagination
│       └── product-detail/  # Détail produit par SKU
└── app.config.ts
```

---

## 📦 Technologies

| Technologie | Version | Usage |
|-------------|---------|-------|
| Angular | 21 | Framework, Standalone Components |
| NgRx | 21 | Store, Effects, DevTools |
| RxJS | 7.8 | Programmation réactive |
| TypeScript | 5.9 | Typage statique |
| SCSS | - | Styles |

---

## 🔌 API Backend

**Base URL :** `http://localhost:8080/api`

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/auth/login` | POST | Authentification (email, password) |
| `/products/catalogue` | GET | Liste produits actifs |
| `/products/:sku` | GET | Détail produit par SKU |

**Paramètres catalogue :**

- `active` : `true` (produits actifs)
- `search` : recherche SKU / nom
- `category` : filtre catégorie

---

## 📊 NgRx Flow

```
1. Action utilisateur (recherche, filtre, page)
   ↓
2. Component dispatch Action (setQuery / loadProducts)
   ↓
3. Reducer met à jour le state
   ↓
4. Effect intercepte et appelle ProductService
   ↓
5. API retourne les données
   ↓
6. Effect dispatch loadProductsSuccess / loadProductsFailure
   ↓
7. Selectors notifient les composants
   ↓
8. Template se met à jour
```

---

## 🛠️ Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm start` | Serveur de développement (port 4201) |
| `npm run build` | Build production |
| `npm test` | Tests unitaires |
| `npm run lint` | Vérification du code |

---

## 📚 Documentation

- **[NGRX_CONCEPTS.md](./NGRX_CONCEPTS.md)** — Concepts NgRx détaillés
- **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** — Guide d'implémentation

---

## 🧪 Tests & DevTools

### Redux DevTools

Installer l'extension pour inspecter le store NgRx :

- [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
- [Firefox](https://addons.mozilla.org/fr/firefox/addon/reduxdevtools/)

### Comptes de test

Utiliser les comptes créés dans le backend LogiTrack (rôle CLIENT pour accéder au catalogue).

---

## 📁 Structure du projet

```
logistics-NgRx/
├── public/              # Assets statiques
├── src/
│   ├── app/
│   │   ├── core/        # Services, guards, interceptors
│   │   ├── store/       # NgRx
│   │   └── features/    # Auth, Client
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json
├── package.json
└── tsconfig.json
```

---

## 🤝 Contribution

1. Fork du projet
2. Créer une branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commit (`git commit -m 'feat: ajout fonctionnalité X'`)
4. Push (`git push origin feature/ma-fonctionnalite`)
5. Ouvrir une Pull Request

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👤 Auteur & Contact

| | |
|---|---|
| **Projet** | LogiTrack - Catalogue Produits CLIENT |
| **Contexte** | Cahier des charges — Consommation API Logistique avec NgRx |
| **Date** | Février 2026 |

---

*Développé avec Angular & NgRx pour la gestion logistique.*
