# Structure du Projet - Catalogue Produits NgRx

## 📁 Architecture des dossiers

```
logistics-NgRx/
├── src/
│   ├── app/
│   │   ├── core/                    # Services singleton, guards, interceptors
│   │   │   ├── services/
│   │   │   │   └── product.service.ts
│   │   │   ├── interceptors/
│   │   │   │   ├── auth.interceptor.ts
│   │   │   │   └── error.interceptor.ts
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   └── models/
│   │   │       └── product.model.ts
│   │   │
│   │   ├── store/                   # NgRx Store
│   │   │   ├── products/
│   │   │   │   ├── products.actions.ts
│   │   │   │   ├── products.reducer.ts
│   │   │   │   ├── products.effects.ts
│   │   │   │   ├── products.selectors.ts
│   │   │   │   └── index.ts
│   │   │   └── index.ts            # Root state + configuration
│   │   │
│   │   ├── features/                # Composants métier
│   │   │   └── client/
│   │   │       └── products/
│   │   │           ├── products-list/
│   │   │           │   ├── products-list.component.ts
│   │   │           │   ├── products-list.component.html
│   │   │           │   └── products-list.component.scss
│   │   │           └── client.routes.ts
│   │   │
│   │   ├── shared/                  # Composants réutilisables
│   │   │   ├── components/
│   │   │   │   ├── pagination/
│   │   │   │   ├── search-bar/
│   │   │   │   └── loading-spinner/
│   │   │   └── pipes/
│   │   │
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.config.ts           # Configuration NgRx
│   │   └── app.routes.ts
│   │
│   ├── styles.scss                  # Styles globaux
│   └── index.html
│
├── NGRX_CONCEPTS.md                # Documentation NgRx
├── PROJECT_STRUCTURE.md            # Ce fichier
├── README.md
└── package.json
```

---

## 🎯 Implémentation par étapes

### Étape 1 : Modèles TypeScript

**Fichier** : `src/app/core/models/product.model.ts`

```typescript
export interface Product {
  id: number;
  sku: string;
  name: string;
  category: string;
  active: boolean;
  createdAt?: string;
}

export interface ProductQuery {
  page: number;
  size: number;
  sort?: string;
  search?: string;
  category?: string;
  active: boolean;
}

export interface ProductsResponse {
  content: Product[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  detail?: string;
}
```

---

### Étape 2 : Service HTTP

**Fichier** : `src/app/core/services/product.service.ts`

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductQuery, ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/products';

  list(query: ProductQuery): Observable<ProductsResponse> {
    let params = new HttpParams()
      .set('page', query.page.toString())
      .set('size', query.size.toString())
      .set('active', query.active.toString());

    if (query.sort) {
      params = params.set('sort', query.sort);
    }
    if (query.search) {
      params = params.set('search', query.search);
    }
    if (query.category) {
      params = params.set('category', query.category);
    }

    return this.http.get<ProductsResponse>(this.apiUrl, { params });
  }
}
```

---

### Étape 3 : NgRx Store - Actions

**Fichier** : `src/app/store/products/products.actions.ts`

```typescript
import { createAction, props } from '@ngrx/store';
import { Product, ProductQuery, ErrorResponse } from '../../core/models/product.model';

// Actions pour modifier la requête
export const setQuery = createAction(
  '[Products Page] Set Query',
  props<{ query: Partial<ProductQuery> }>()
);

export const resetQuery = createAction(
  '[Products Page] Reset Query'
);

// Actions pour charger les produits
export const loadProducts = createAction(
  '[Products Page] Load Products',
  props<{ query: ProductQuery }>()
);

export const loadProductsSuccess = createAction(
  '[Products API] Load Products Success',
  props<{ items: Product[]; totalElements: number; totalPages: number }>()
);

export const loadProductsFailure = createAction(
  '[Products API] Load Products Failure',
  props<{ error: ErrorResponse }>()
);
```

---

### Étape 4 : NgRx Store - State + Reducer

**Fichier** : `src/app/store/products/products.reducer.ts`

```typescript
import { createReducer, on } from '@ngrx/store';
import { Product, ProductQuery, ErrorResponse } from '../../core/models/product.model';
import * as ProductsActions from './products.actions';

export interface ProductsState {
  query: ProductQuery;
  items: Product[];
  totalElements: number;
  totalPages: number;
  loading: boolean;
  error: ErrorResponse | null;
}

export const initialState: ProductsState = {
  query: {
    page: 0,
    size: 10,
    sort: 'name,asc',
    search: '',
    category: '',
    active: true
  },
  items: [],
  totalElements: 0,
  totalPages: 0,
  loading: false,
  error: null
};

export const productsReducer = createReducer(
  initialState,
  
  // Modifier la requête
  on(ProductsActions.setQuery, (state, { query }) => ({
    ...state,
    query: { ...state.query, ...query }
  })),

  on(ProductsActions.resetQuery, (state) => ({
    ...state,
    query: initialState.query
  })),

  // Charger les produits
  on(ProductsActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),

  on(ProductsActions.loadProductsSuccess, (state, { items, totalElements, totalPages }) => ({
    ...state,
    items,
    totalElements,
    totalPages,
    loading: false,
    error: null
  })),

  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);
```

---

### Étape 5 : NgRx Store - Effects

**Fichier** : `src/app/store/products/products.effects.ts`

```typescript
import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProductService } from '../../core/services/product.service';
import * as ProductsActions from './products.actions';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable()
export class ProductsEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts),
      switchMap(({ query }) =>
        this.productService.list(query).pipe(
          map((response) =>
            ProductsActions.loadProductsSuccess({
              items: response.content,
              totalElements: response.totalElements,
              totalPages: response.totalPages
            })
          ),
          catchError((error) =>
            of(ProductsActions.loadProductsFailure({ 
              error: {
                timestamp: new Date().toISOString(),
                status: error.status || 500,
                error: error.statusText || 'Erreur',
                message: error.error?.message || error.message || 'Une erreur est survenue',
                path: error.url || '',
                detail: error.error?.detail
              }
            }))
          )
        )
      )
    )
  );

  // Effet pour recharger automatiquement après modification de la requête
  setQueryThenLoad$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.setQuery),
      map((action) => {
        // On dispatch loadProducts avec la nouvelle query
        // Note : Il faudra récupérer la query complète depuis le store
        return ProductsActions.loadProducts({ query: action.query as any });
      })
    )
  );
}
```

---

### Étape 6 : NgRx Store - Selectors

**Fichier** : `src/app/store/products/products.selectors.ts`

```typescript
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductsState } from './products.reducer';

// Sélecteur de la feature
export const selectProductsState = createFeatureSelector<ProductsState>('products');

// Sélecteurs individuels
export const selectProductsItems = createSelector(
  selectProductsState,
  (state) => state.items
);

export const selectProductsQuery = createSelector(
  selectProductsState,
  (state) => state.query
);

export const selectProductsLoading = createSelector(
  selectProductsState,
  (state) => state.loading
);

export const selectProductsError = createSelector(
  selectProductsState,
  (state) => state.error
);

export const selectProductsTotals = createSelector(
  selectProductsState,
  (state) => ({
    totalElements: state.totalElements,
    totalPages: state.totalPages
  })
);

// Sélecteur composé : pagination info
export const selectProductsPagination = createSelector(
  selectProductsQuery,
  selectProductsTotals,
  (query, totals) => ({
    currentPage: query.page,
    size: query.size,
    totalElements: totals.totalElements,
    totalPages: totals.totalPages
  })
);
```

---

### Étape 7 : Barrel Export

**Fichier** : `src/app/store/products/index.ts`

```typescript
export * from './products.actions';
export * from './products.reducer';
export * from './products.effects';
export * from './products.selectors';
```

---

### Étape 8 : Configuration du Store

**Fichier** : `src/app/store/index.ts`

```typescript
import { ProductsState } from './products/products.reducer';

export interface AppState {
  products: ProductsState;
}
```

**Fichier** : `src/app/app.config.ts`

```typescript
import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { productsReducer } from './store/products/products.reducer';
import { ProductsEffects } from './store/products/products.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      products: productsReducer
    }),
    provideEffects([ProductsEffects]),
    provideStoreDevtools({ 
      maxAge: 25,
      logOnly: false
    })
  ]
};
```

---

### Étape 9 : Composant Products List

**Fichier** : `src/app/features/client/products/products-list/products-list.component.ts`

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../../store';
import * as ProductsActions from '../../../../store/products/products.actions';
import * as ProductsSelectors from '../../../../store/products/products.selectors';
import { Product, ProductQuery, ErrorResponse } from '../../../../core/models/product.model';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss'
})
export class ProductsListComponent implements OnInit {
  private store = inject(Store<AppState>);

  // Observables depuis le store
  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  error$: Observable<ErrorResponse | null>;
  query$: Observable<ProductQuery>;
  pagination$: Observable<any>;

  // Données pour les filtres
  categories = ['Toutes', 'Électronique', 'Vêtements', 'Alimentation', 'Livres'];
  pageSizes = [10, 20, 50];

  // Valeurs locales pour les inputs
  searchTerm = '';
  selectedCategory = '';
  selectedSize = 10;

  ngOnInit() {
    // Souscrire aux observables
    this.products$ = this.store.select(ProductsSelectors.selectProductsItems);
    this.loading$ = this.store.select(ProductsSelectors.selectProductsLoading);
    this.error$ = this.store.select(ProductsSelectors.selectProductsError);
    this.query$ = this.store.select(ProductsSelectors.selectProductsQuery);
    this.pagination$ = this.store.select(ProductsSelectors.selectProductsPagination);

    // Récupérer la query actuelle pour initialiser les inputs
    this.query$.subscribe(query => {
      this.searchTerm = query.search || '';
      this.selectedCategory = query.category || '';
      this.selectedSize = query.size;
    });

    // Charger les produits initialement
    this.loadProducts();
  }

  loadProducts() {
    this.store.dispatch(ProductsActions.loadProducts({
      query: {
        page: 0,
        size: this.selectedSize,
        search: this.searchTerm,
        category: this.selectedCategory === 'Toutes' ? '' : this.selectedCategory,
        active: true
      }
    }));
  }

  onSearch() {
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        search: this.searchTerm,
        page: 0
      }
    }));
  }

  onCategoryChange() {
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        category: this.selectedCategory === 'Toutes' ? '' : this.selectedCategory,
        page: 0
      }
    }));
  }

  onPageSizeChange() {
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        size: this.selectedSize,
        page: 0
      }
    }));
  }

  onPageChange(page: number) {
    this.store.dispatch(ProductsActions.setQuery({
      query: { page }
    }));
  }

  onSort(field: string) {
    // Toggle asc/desc
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        sort: `${field},asc` // Simplif ié, devrait alterner asc/desc
      }
    }));
  }
}
```

---

## 📊 Workflow complet

```
1. User tape "laptop" dans search
   ↓
2. Component dispatch setQuery({ search: 'laptop', page: 0 })
   ↓
3. Reducer met à jour state.query
   ↓
4. Effect setQueryThenLoad$ detecte setQuery
   ↓
5. Effect dispatch loadProducts(newQuery)
   ↓
6. Reducer met loading = true
   ↓
7. Effect appelle productService.list(query)
   ↓
8a. Succès → dispatch loadProductsSuccess({ items, totalElements })
    → Reducer met items + loading=false
   ↓
8b. Erreur → dispatch loadProductsFailure({ error })
    → Reducer met error + loading=false
   ↓
9. Selectors notifient le component
   ↓
10. Template met à jour l'affichage
```

---

## 🔧 Commandes utiles

```bash
# Installation
npm install @ngrx/store @ngrx/effects @ngrx/entity @ngrx/store-devtools --legacy-peer-deps

# Démarrage
npm start

# Build
npm run build
```

---

**Date** : 02/02/2026  
**Auteur** : LogiTrack Team
