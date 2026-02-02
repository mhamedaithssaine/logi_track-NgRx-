import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { API_CONFIG } from '../config/api.config';
import { Product, ProductQuery, ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = API_CONFIG.baseUrl + '/products';

  list(query: ProductQuery): Observable<ProductsResponse> {
    const catalogueUrl = this.apiUrl + '/catalogue';
    let params = new HttpParams().set('active', query.active.toString());
    if (query.search?.trim()) {
      params = params.set('search', query.search.trim());
    }
    if (query.category?.trim()) {
      params = params.set('category', query.category.trim());
    }

    return this.http.get<Product[]>(catalogueUrl, { params }).pipe(
      map((arr) => {
        const items = Array.isArray(arr) ? arr : [];
        const categories = [...new Set(items.map((p) => (p as any).category).filter(Boolean))].sort();
        const sortField = query.sort?.split(',')[0] || 'name';
        const sortDir = query.sort?.toLowerCase().includes('desc') ? -1 : 1;
        items.sort((a, b) => {
          const va = (a as any)[sortField] ?? '';
          const vb = (b as any)[sortField] ?? '';
          return String(va).localeCompare(String(vb)) * sortDir;
        });
        // Pagination côté client
        const size = query.size || 10;
        const page = query.page || 0;
        const start = page * size;
        const pageItems = items.slice(start, start + size);
        const totalElements = items.length;
        const totalPages = Math.max(1, Math.ceil(totalElements / size));
        return {
          content: pageItems,
          totalElements,
          totalPages,
          number: page,
          size,
          first: page === 0,
          last: page >= totalPages - 1,
          categories,
        };
      })
    );
  }

  getById(sku: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${sku}`);
  }
}
