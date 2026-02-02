import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: Product | null = null;
  loading = true;
  error = '';

  ngOnInit() {
    const sku = this.route.snapshot.paramMap.get('sku');
    if (!sku) {
      this.error = 'SKU manquant';
      this.loading = false;
      return;
    }
    this.productService.getById(sku).subscribe({
      next: (p) => {
        this.product = p;
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || err?.message || 'Produit introuvable';
        this.loading = false;
      },
    });
  }
}
