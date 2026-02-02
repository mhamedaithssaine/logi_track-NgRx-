# LogiTrack NgRx - Catalogue Produits

Application Angular dédiée à la consommation de l'API REST de gestion logistique avec **NgRx** pour la gestion d'état.

## 🎯 Objectif

Mettre en place une page `/client/products` qui affiche uniquement les produits actifs avec :
- ✅ Pagination
- ✅ Recherche (SKU / nom)
- ✅ Filtre catégorie
- ✅ Tri (nom, SKU, catégorie)
- ✅ Gestion d'état centralisée avec **NgRx**

---

## 🏗️ Architecture

```
src/app/
├── core/
│   ├── models/           # Interfaces TypeScript
│   └── services/         # Services HTTP
├── store/
│   └── products/
│       ├── products.actions.ts
│       ├── products.reducer.ts
│       ├── products.effects.ts
│       └── products.selectors.ts
└── features/
    └── client/
        └── products/
            └── products-list/
```

---

## 📦 Technologies

- **Angular 21** (Standalone Components)
- **NgRx** (Store + Effects + DevTools)
- **RxJS** (Reactive Programming)
- **TypeScript**
- **SCSS**

---

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm start

# Accéder à l'application
http://localhost:4200
```

---

## 🔌 Backend

L'application consomme l'API REST LogiTrack :

**Base URL**: `http://localhost:8080/api`

**Endpoint produits**: `GET /products`

Paramètres :
- `page` : numéro de page (0..n)
- `size` : taille de page (10, 20, 50)
- `sort` : tri (ex: `name,asc`)
- `search` : recherche par SKU ou nom
- `category` : filtre par catégorie
- `active` : filtre actif/inactif (`true` par défaut)

---

## 🎨 Fonctionnalités

### 1. **Liste des produits**
- Affichage en tableau
- Tri cliquable sur les colonnes
- Badge de statut (Actif/Inactif)

### 2. **Filtres**
- **Recherche** : par SKU ou nom (appui sur Entrée ou bouton 🔍)
- **Catégorie** : dropdown (Toutes / Électronique / Vêtements / etc.)
- **Taille de page** : 10, 20 ou 50 produits
- **Réinitialiser** : bouton pour reset tous les filtres

### 3. **Pagination**
- Boutons : Début / Précédent / Suivant / Fin
- Affichage : "Page X / Y"
- Info : "Affichage de X à Y sur Z produits"

### 4. **États UX**
- **Loading** : spinner animé
- **Empty** : message "Aucun produit trouvé"
- **Error** : affichage clair de l'erreur + bouton "Réessayer"

### 5. **Debug NgRx**
- Panel dépliable pour voir l'état du store en temps réel
- Extension **Redux DevTools** pour le debug avancé

---

## 📊 NgRx Flow

```
1. User action (search, filter, page change)
   ↓
2. Component dispatch une Action (setQuery)
   ↓
3. Reducer met à jour le State (query)
   ↓
4. Effect intercepte l'action
   ↓
5. Effect appelle ProductService.list()
   ↓
6. API retourne les données
   ↓
7. Effect dispatch loadProductsSuccess
   ↓
8. Reducer met à jour items + loading = false
   ↓
9. Selector notifie le Component
   ↓
10. Template se met à jour automatiquement
```

---

## 🧪 Testing

### DevTools

Installer l'extension **Redux DevTools** :
- [Chrome](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
- [Firefox](https://addons.mozilla.org/fr/firefox/addon/reduxdevtools/)

### Actions disponibles

```typescript
// Modifier la requête
setQuery({ query: { search: 'laptop', page: 0 } })

// Charger les produits
loadProducts({ query: {...} })

// Réinitialiser
resetQuery()
```

---

## 📝 Documentation

- **NGRX_CONCEPTS.md** : Explication détaillée de NgRx
- **PROJECT_STRUCTURE.md** : Guide d'implémentation complet

---

## 🎓 Critères d'évaluation

### Fonctionnalités (40%)
- ✅ Pagination fonctionnelle
- ✅ Recherche par SKU/nom
- ✅ Filtre par catégorie
- ✅ Tri par colonnes
- ✅ États UX (loading, error, empty)

### NgRx (40%)
- ✅ Store bien structuré
- ✅ Actions claires et descriptives
- ✅ Effects pour les appels API
- ✅ Selectors avec memoization
- ✅ Reducer immuable

### Code Quality (20%)
- ✅ Architecture claire et maintenable
- ✅ Code TypeScript typé
- ✅ Commentaires pertinents
- ✅ Styles SCSS organisés

---

## 🛠️ Commandes utiles

```bash
# Développement
npm start

# Build production
npm run build

# Tests
npm test

# Linter
npm run lint
```

---

## 👨‍💻 Auteur

**Projet LogiTrack**  
Cahier des charges : Catalogue Produits CLIENT avec NgRx

**Date** : 02/02/2026
