import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { CartStore } from '../../../../core/cart/cart.store';
import { Product } from '../../../../core/products/product.model';
import { ProductService } from '../../../../core/products/product.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, CurrencyPipe, RouterLink, Loader],
  selector: 'app-product-detail',
  styleUrl: './product-detail.scss',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  private readonly productService = inject(ProductService);
  private readonly cart = inject(CartStore);

  readonly slug = input.required<string>();
  protected readonly quantity = signal(1);
  protected readonly added = signal(false);

  // switchMap cancels the previous request when the slug changes.
  protected readonly product$ = toObservable(this.slug).pipe(
    switchMap((slug) => this.productService.getBySlug(slug).pipe(toLoadState())),
  );

  protected changeQuantity(delta: number): void {
    this.quantity.update((value) => Math.max(1, value + delta));
  }

  protected addToCart(product: Product): void {
    this.cart.add(product, this.quantity());
    this.added.set(true);
    this.quantity.set(1);
  }
}
