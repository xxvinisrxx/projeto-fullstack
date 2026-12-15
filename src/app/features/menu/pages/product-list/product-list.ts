import { Component, inject } from '@angular/core';
import { ProductService } from '../../../../core/products/product.service';
import { ProductCard } from '../../../../shared/components/product-card/product-card';

@Component({
  imports: [ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.scss',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly products = inject(ProductService).getAll();
}
