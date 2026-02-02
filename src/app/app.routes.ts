import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/client/products',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: 'client/products',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/client/products/products-list/products-list.component').then(
        (m) => m.ProductsListComponent
      )
  },
  {
    path: 'client/products/:sku',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/client/products/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent
      )
  },
  {
    path: '**',
    redirectTo: '/client/products'
  }
];
