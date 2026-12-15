import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { combineLatest, finalize } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { CartStore } from '../../../../core/cart/cart.store';
import { OrderService } from '../../../../core/orders/order.service';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';

@Component({
  imports: [AsyncPipe, CurrencyPipe, ReactiveFormsModule, RouterLink, SectionHeader],
  selector: 'app-checkout',
  styleUrl: './checkout.scss',
  templateUrl: './checkout.html',
})
export class Checkout {
  protected readonly cart = inject(CartStore);
  private readonly orderService = inject(OrderService);
  private readonly router = inject(Router);

  protected readonly vm$ = combineLatest({ items: this.cart.items$, total: this.cart.total$ });
  protected readonly sending = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[\d\s()+-]{10,}$/)]],
    notes: [''],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending.set(true);
    this.error.set(null);
    const items = this.cart.items.map(({ slug, quantity }) => ({ slug, quantity }));

    this.orderService
      .create({ customer: this.form.getRawValue(), items })
      .pipe(finalize(() => this.sending.set(false)))
      .subscribe({
        next: (order) => {
          this.cart.clear();
          this.router.navigate(['/encomenda/confirmacao', order.id]);
        },
        error: (error: ApiError) => this.error.set(error.message),
      });
  }
}
