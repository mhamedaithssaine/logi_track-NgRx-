import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductsState } from './products.reducer';

export const selectProductsState = createFeatureSelector<ProductsState>('products');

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

export const selectProductCategories = createSelector(
  selectProductsState,
  (state) => state.categories ?? []
);

export const selectProductsTotals = createSelector(
  selectProductsState,
  (state) => ({
    totalElements: state.totalElements,
    totalPages: state.totalPages,
    currentPage: state.currentPage
  })
);

/**
 * Sélecteur composé pour les informations de pagination
 */
export const selectProductsPagination = createSelector(
  selectProductsQuery,
  selectProductsTotals,
  (query, totals) => ({
    currentPage: totals.currentPage,
    size: query.size,
    totalElements: totals.totalElements,
    totalPages: totals.totalPages,
    hasNext: totals.currentPage < totals.totalPages - 1,
    hasPrevious: totals.currentPage > 0
  })
);

export const selectProductsIsEmpty = createSelector(
  selectProductsItems,
  selectProductsLoading,
  (items, loading) => !loading && (!items || items.length === 0)
);
