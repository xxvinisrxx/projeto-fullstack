import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, map, of, take } from 'rxjs';
import { AuthService } from '../../../../core/auth/auth.service';
import { ContactService } from '../../../../core/contact/contact.service';
import { ORDER_STATUS_LABELS } from '../../../../core/orders/order.model';
import { OrderService } from '../../../../core/orders/order.service';
import { ProductService } from '../../../../core/products/product.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, CurrencyPipe, DatePipe, RouterLink, Loader],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly user = inject(AuthService).user;
  protected readonly statusLabels = ORDER_STATUS_LABELS;

  // Each source falls back to [] so a missing permission doesn't break the whole screen.
  protected readonly summary$ = forkJoin({
    orders: inject(OrderService)
      .getAll()
      .pipe(catchError(() => of([]))),
    messages: inject(ContactService)
      .getAll()
      .pipe(catchError(() => of([]))),
    // getAll() is a cached stream that never completes; take(1) lets forkJoin emit.
    products: inject(ProductService)
      .getAll()
      .pipe(
        take(1),
        catchError(() => of([])),
      ),
  }).pipe(
    map(({ orders, messages, products }) => ({
      pendingOrders: orders.filter((o) => o.status === 'received' || o.status === 'preparing')
        .length,
      revenue: orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0),
      unreadMessages: messages.filter((m) => !m.read).length,
      productCount: products.length,
      recentOrders: orders.slice(0, 5),
    })),
    toLoadState(),
  );
}
