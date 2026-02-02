import { createAction, props } from '@ngrx/store';
import { Product, ProductQuery, ErrorResponse } from '../../core/models/product.model';

export const setQuery = createAction(
  '[Products Page] Set Query',
  props<{ query: Partial<ProductQuery> }>()
);

export const resetQuery = createAction(
  '[Products Page] Reset Query'
);

export const loadProducts = createAction(
  '[Products Page] Load Products',
  props<{ query: ProductQuery }>()
);

export const loadProductsSuccess = createAction(
  '[Products API] Load Products Success',
  props<{ 
    items: Product[]; 
    totalElements: number; 
    totalPages: number;
    currentPage: number;
    categories?: string[];
  }>()
);

export const loadProductsFailure = createAction(
  '[Products API] Load Products Failure',
  props<{ error: ErrorResponse }>()
);
