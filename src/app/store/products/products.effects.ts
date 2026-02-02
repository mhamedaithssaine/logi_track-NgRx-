import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { ProductService } from '../../core/services/product.service';
import * as ProductsActions from './products.actions';
import { switchMap, map, catchError, withLatestFrom } from 'rxjs/operators';
import { of } from 'rxjs';
import { selectProductsQuery } from './products.selectors';

@Injectable()
export class ProductsEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);
  private store = inject(Store);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts),
      switchMap(({ query }) =>
        this.productService.list(query).pipe(
          map((response) =>
            ProductsActions.loadProductsSuccess({
              items: response.content,
              totalElements: response.totalElements,
              totalPages: response.totalPages,
              currentPage: response.number,
              categories: response.categories
            })
          ),
          catchError((error) => {
            console.error('Erreur lors du chargement des produits:', error);
            return of(
              ProductsActions.loadProductsFailure({
                error: {
                  timestamp: new Date().toISOString(),
                  status: error.status || 500,
                  error: error.statusText || 'Erreur',
                  message: error.error?.message || error.message || 'Une erreur est survenue lors du chargement des produits',
                  path: error.url || '/api/products',
                  detail: error.error?.detail
                }
              })
            );
          })
        )
      )
    )
  );

  /**
   * Effect pour recharger les produits après modification de la requête
   */
  setQueryThenLoad$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.setQuery),
      withLatestFrom(this.store.select(selectProductsQuery)),
      map(([action, currentQuery]) => {
        const newQuery = { ...currentQuery, ...action.query };
        return ProductsActions.loadProducts({ query: newQuery });
      })
    )
  );
}
