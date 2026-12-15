import { AsyncPipe, CurrencyPipe, DatePipe, KeyValuePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, startWith, switchMap } from 'rxjs';
import { ApiError } from '../../../../core/api/api-error';
import { Order, ORDER_STATUS_LABELS, OrderStatus } from '../../../../core/orders/order.model';
import { OrderService } from '../../../../core/orders/order.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { LoadState, toLoadState } from '../../../../shared/rxjs/load-state';

@Component({
  imports: [AsyncPipe, CurrencyPipe, DatePipe, KeyValuePipe, ReactiveFormsModule, Loader],
  selector: 'app-orders',
  styleUrl: './orders.scss',
  templateUrl: './orders.html',
})
export class Orders {
  private readonly orderService = inject(OrderService);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  protected readonly statusLabels = ORDER_STATUS_LABELS;
  protected readonly preserveOrder = () => 0;
  protected readonly statusFilter = new FormControl<OrderStatus | 'all'>('all', {
    nonNullable: true,
  });
  protected readonly error = signal<string | null>(null);

  protected readonly state$ = combineLatest([
    this.refresh$.pipe(switchMap(() => this.orderService.getAll().pipe(toLoadState()))),
    this.statusFilter.valueChanges.pipe(startWith(this.statusFilter.value)),
  ]).pipe(
    map(([state, filter]): LoadState<Order[]> => {
      if (state.status !== 'success' || filter === 'all') return state;
      return { status: 'success', data: state.data.filter((order) => order.status === filter) };
    }),
  );

  protected changeStatus(order: Order, status: string): void {
    this.error.set(null);
    this.orderService.updateStatus(order.id, status as OrderStatus).subscribe({
      next: () => this.refresh$.next(),
      error: (error: ApiError) => this.error.set(error.message),
    });
  }
}
