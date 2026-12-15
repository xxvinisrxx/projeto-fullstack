import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductService } from '../../../../core/products/product.service';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export class Products {
  protected readonly products = inject(ProductService).getAll();
}
