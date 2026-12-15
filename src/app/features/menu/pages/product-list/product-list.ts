import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductService } from '../../../../core/products/product.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { ProductCard } from '../../../../shared/components/product-card/product-card';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, Loader, ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.scss',
  templateUrl: './product-list.html',
})
export class ProductList {
  protected readonly products$ = inject(ProductService).getAll().pipe(toLoadState());
}
