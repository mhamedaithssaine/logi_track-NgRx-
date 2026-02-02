# NgRx - Gestion d'État pour Angular

## 📚 Table des matières
1. [Introduction à NgRx](#introduction)
2. [Concepts clés](#concepts-clés)
3. [Architecture NgRx](#architecture)
4. [Flux de données](#flux-de-données)
5. [Implémentation pratique](#implémentation-pratique)

---

## Introduction

**NgRx** est une bibliothèque de gestion d'état pour Angular basée sur le pattern **Redux**. Elle permet de gérer l'état de l'application de manière centralisée, prévisible et traçable.

### Pourquoi NgRx ?

**Problèmes sans NgRx :**
- État dispersé dans plusieurs composants
- Communication complexe entre composants (parent/enfant, siblings)
- Difficulté à maintenir la cohérence des données
- Bugs liés aux mutations d'état non contrôlées

**Avantages avec NgRx :**
- ✅ **État centralisé** : une seule source de vérité
- ✅ **Prévisibilité** : flux de données unidirectionnel
- ✅ **Traçabilité** : chaque changement est enregistré (DevTools)
- ✅ **Testabilité** : reducers = fonctions pures
- ✅ **Scalabilité** : architecture qui grandit avec l'application

---

## Concepts clés

### 1️⃣ **Store** (Le magasin)

Le **Store** est un objet JavaScript immuable qui contient tout l'état de l'application.

```typescript
// Exemple de Store
{
  products: {
    query: { page: 0, size: 10, search: '', category: '', active: true },
    items: [...],
    totalElements: 100,
    loading: false,
    error: null
  },
  auth: {
    user: { ... },
    token: '...'
  }
}
```

**Caractéristiques :**
- **Immuable** : on ne modifie jamais directement le store
- **Observable** : les composants s'abonnent aux changements
- **Unique** : une seule instance pour toute l'application

---

### 2️⃣ **Actions** (Les actions)

Les **Actions** sont des événements qui décrivent ce qui s'est passé dans l'application.

```typescript
// Définition d'une action
export const loadProducts = createAction(
  '[Products Page] Load Products',
  props<{ query: ProductQuery }>()
);

// Dispatch (déclenchement) de l'action
store.dispatch(loadProducts({ query: { page: 0, size: 10 } }));
```

**Structure d'une action :**
- **Type** : identifiant unique (ex: `[Products Page] Load Products`)
- **Payload** : données optionnelles (ex: `{ query: {...} }`)

**Bonnes pratiques :**
- Nommer avec `[Source] Event` : `[Products Page] Load Products`
- Une action = un événement métier, pas une mutation technique

---

### 3️⃣ **Reducers** (Les réducteurs)

Les **Reducers** sont des fonctions pures qui prennent l'état actuel + une action et retournent un nouvel état.

```typescript
export const productsReducer = createReducer(
  initialState,
  on(loadProducts, (state) => ({
    ...state,
    loading: true
  })),
  on(loadProductsSuccess, (state, { items, totalElements }) => ({
    ...state,
    items,
    totalElements,
    loading: false,
    error: null
  })),
  on(loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
```

**Règles d'or :**
- ✅ **Fonction pure** : pas d'effets de bord
- ✅ **Immuabilité** : toujours retourner un nouvel état (`{ ...state, ... }`)
- ❌ **Jamais** : mutations directes, appels API, logique métier complexe

---

### 4️⃣ **Selectors** (Les sélecteurs)

Les **Selectors** sont des fonctions qui extraient et calculent des données depuis le store.

```typescript
// Sélecteur simple
export const selectProductsState = (state: AppState) => state.products;

// Sélecteur composé (avec memoization)
export const selectProductsItems = createSelector(
  selectProductsState,
  (state) => state.items
);

export const selectProductsLoading = createSelector(
  selectProductsState,
  (state) => state.loading
);

// Utilisation dans un composant
this.products$ = this.store.select(selectProductsItems);
this.loading$ = this.store.select(selectProductsLoading);
```

**Avantages :**
- **Memoization** : recalcul uniquement si l'état change
- **Réutilisabilité** : composables et partagés
- **Performance** : évite les calculs inutiles

---

### 5️⃣ **Effects** (Les effets de bord)

Les **Effects** gèrent les opérations asynchrones (API, localStorage, etc.).

```typescript
@Injectable()
export class ProductsEffects {
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadProducts),
      switchMap(({ query }) =>
        this.productService.list(query).pipe(
          map((response) => loadProductsSuccess({
            items: response.content,
            totalElements: response.totalElements
          })),
          catchError((error) => of(loadProductsFailure({ error })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) {}
}
```

**Rôle :**
- Écouter les actions (ex: `loadProducts`)
- Effectuer des appels API
- Dispatcher une nouvelle action (succès ou erreur)

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      APPLICATION ANGULAR                     │
│                                                              │
│  ┌──────────────┐                                           │
│  │  Component   │                                           │
│  │              │                                           │
│  │  1. dispatch │─────────────┐                            │
│  │     action   │              │                            │
│  └──────────────┘              ▼                            │
│         ▲              ┌───────────────┐                    │
│         │              │    ACTIONS    │                    │
│         │              └───────┬───────┘                    │
│         │                      │                            │
│         │                      ▼                            │
│         │              ┌───────────────┐                    │
│         │              │   REDUCERS    │◄────────┐          │
│         │              │ (update state)│         │          │
│         │              └───────┬───────┘         │          │
│         │                      │                 │          │
│         │                      ▼                 │          │
│         │              ┌───────────────┐         │          │
│         │              │     STORE     │         │          │
│         │              │  (immutable)  │         │          │
│         │              └───────┬───────┘         │          │
│         │                      │                 │          │
│         │                      ▼                 │          │
│         │              ┌───────────────┐         │          │
│  6. subscribe          │   SELECTORS   │         │          │
│         │              │  (memoized)   │         │          │
│         │              └───────┬───────┘         │          │
│         │                      │                 │          │
│         └──────────────────────┘                 │          │
│                                                  │          │
│         ┌────────────────────────────────────────┘          │
│         │                                                   │
│         ▼                                                   │
│  ┌──────────────┐        2. trigger                        │
│  │   EFFECTS    │──────────API call                        │
│  │ (side effects)│                                          │
│  └──────────────┘        3. dispatch                        │
│         │                   success/error                   │
│         └────────────────────┘                              │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Flux de données

### Exemple : Charger une liste de produits

```typescript
// 1. L'utilisateur clique sur "Rechercher"
onSearch(searchTerm: string) {
  this.store.dispatch(loadProducts({ 
    query: { ...this.currentQuery, search: searchTerm, page: 0 } 
  }));
}

// 2. Le Reducer met loading = true
on(loadProducts, (state) => ({ ...state, loading: true }))

// 3. L'Effect intercepte l'action et appelle l'API
loadProducts$ = createEffect(() =>
  this.actions$.pipe(
    ofType(loadProducts),
    switchMap(({ query }) =>
      this.productService.list(query).pipe(
        map((response) => loadProductsSuccess({ items: response.content })),
        catchError((error) => of(loadProductsFailure({ error })))
      )
    )
  )
);

// 4. En cas de succès, dispatch loadProductsSuccess
// 5. Le Reducer met à jour items + loading = false
on(loadProductsSuccess, (state, { items }) => ({
  ...state,
  items,
  loading: false,
  error: null
}))

// 6. Le composant reçoit les nouvelles données via le selector
this.products$ = this.store.select(selectProductsItems);
```

---

## Implémentation pratique

### Structure de fichiers recommandée

```
src/app/
├── store/
│   ├── products/
│   │   ├── products.actions.ts       # Actions
│   │   ├── products.reducer.ts       # Reducer + State
│   │   ├── products.effects.ts       # Effects
│   │   ├── products.selectors.ts     # Selectors
│   │   └── index.ts                  # Barrel export
│   └── index.ts                      # Root State + Reducers
├── services/
│   └── product.service.ts            # Service HTTP
├── models/
│   └── product.model.ts              # Interfaces
└── features/
    └── products/
        └── products-list/
            ├── products-list.component.ts
            ├── products-list.component.html
            └── products-list.component.scss
```

---

### Installation NgRx

```bash
npm install @ngrx/store @ngrx/effects @ngrx/entity @ngrx/store-devtools
```

### Configuration du Store

```typescript
// app.config.ts
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

export const appConfig: ApplicationConfig = {
  providers: [
    provideStore({
      products: productsReducer
    }),
    provideEffects([ProductsEffects]),
    provideStoreDevtools({ maxAge: 25 })
  ]
};
```

---

## 🎯 Résumé

| Concept | Rôle | Analogie |
|---------|------|----------|
| **Store** | Contient tout l'état | Base de données en mémoire |
| **Actions** | Décrivent les événements | Messages / Commandes |
| **Reducers** | Mettent à jour l'état | Gestionnaires d'événements |
| **Selectors** | Extraient des données | Requêtes SQL |
| **Effects** | Gèrent les effets de bord | Workers asynchrones |

---

## 🔗 Ressources

- [Documentation officielle NgRx](https://ngrx.io/)
- [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools)
- [NgRx Best Practices](https://ngrx.io/guide/eslint-plugin/rules)

---

**Projet** : LogiTrack - Catalogue Produits avec NgRx
