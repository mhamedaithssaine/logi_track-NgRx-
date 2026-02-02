import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../../store';
import * as ProductsActions from '../../../../store/products/products.actions';
import * as ProductsSelectors from '../../../../store/products/products.selectors';
import { Product, ProductQuery, ErrorResponse } from '../../../../core/models/product.model';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss'
})
export class ProductsListComponent implements OnInit {
  private store = inject(Store<AppState>);
  auth = inject(AuthService);

  readonly Math = Math;

  products$ = this.store.select(ProductsSelectors.selectProductsItems);
  loading$ = this.store.select(ProductsSelectors.selectProductsLoading);
  error$ = this.store.select(ProductsSelectors.selectProductsError);
  query$ = this.store.select(ProductsSelectors.selectProductsQuery);
  pagination$ = this.store.select(ProductsSelectors.selectProductsPagination);
  isEmpty$ = this.store.select(ProductsSelectors.selectProductsIsEmpty);
  categories$ = this.store.select(ProductsSelectors.selectProductCategories);

  pageSizes = [10, 20, 50];
  searchTerm = '';
  selectedCategory = '';
  selectedSize = 10;
  currentSort = 'name,asc';

  ngOnInit() {
    // Initialiser les valeurs des inputs depuis la query
    this.query$.subscribe(query => {
      this.searchTerm = query.search || '';
      this.selectedCategory = query.category || '';
      this.selectedSize = query.size;
      this.currentSort = query.sort || 'name,asc';
    });

    // Charger les produits initialement
    this.loadProducts();
  }

  /**
   * Charge les produits avec la query actuelle
   */
  loadProducts() {
    const query: ProductQuery = {
      page: 0,
      size: this.selectedSize,
      search: this.searchTerm,
      category: this.selectedCategory,
      active: true,
      sort: this.currentSort
    };
    this.store.dispatch(ProductsActions.loadProducts({ query }));
  }

  onSearch() {
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        search: this.searchTerm,
        page: 0
      }
    }));
  }

  /**
   * Gère le changement de catégorie
   */
  onCategoryChange() {
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        category: this.selectedCategory,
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

  /**
   * Gère le tri par colonne
   */
  onSort(field: string) {
    // Toggle entre asc et desc
    const currentDirection = this.currentSort.includes(',asc') ? 'asc' : 'desc';
    const newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
    this.currentSort = `${field},${newDirection}`;
    
    this.store.dispatch(ProductsActions.setQuery({
      query: {
        sort: this.currentSort,
        page: 0
      }
    }));
  }

  resetFilters() {
    this.searchTerm = '';
    this.selectedCategory = '';
    this.selectedSize = 10;
    this.currentSort = 'name,asc';
    this.store.dispatch(ProductsActions.resetQuery());
    this.loadProducts();
  }

  getSortIcon(field: string): string {
    if (!this.currentSort.startsWith(field)) return '⇅';
    return this.currentSort.includes(',asc') ? '▲' : '▼';
  }
}
