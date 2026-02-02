import { createReducer, on } from '@ngrx/store';
import { Product, ProductQuery, ErrorResponse } from '../../core/models/product.model';
import * as ProductsActions from './products.actions';

export interface ProductsState {
  query: ProductQuery;
  items: Product[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  categories: string[];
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
  currentPage: 0,
  categories: [],
  loading: false,
  error: null
};

export const productsReducer = createReducer(
  initialState,

  on(ProductsActions.setQuery, (state, { query }) => ({
    ...state,
    query: { ...state.query, ...query }
  })),

  on(ProductsActions.resetQuery, (state) => ({
    ...state,
    query: initialState.query
  })),

  on(ProductsActions.loadProducts, (state, { query }) => ({
    ...state,
    query,
    loading: true,
    error: null
  })),

  on(ProductsActions.loadProductsSuccess, (state, { items, totalElements, totalPages, currentPage, categories }) => ({
    ...state,
    items,
    totalElements,
    totalPages,
    currentPage,
    categories: categories ?? state.categories,
    loading: false,
    error: null
  })),

  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    items: [],
    loading: false,
    error
  }))
);
