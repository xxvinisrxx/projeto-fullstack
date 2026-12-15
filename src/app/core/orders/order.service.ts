import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { Order, OrderRequest } from './order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly api = inject(ApiClient);

  create(request: OrderRequest): Observable<Order> {
    return this.api.post<Order>('/orders', request);
  }

  getById(id: string): Observable<Order> {
    return this.api.get<Order>(`/orders/${encodeURIComponent(id)}`);
  }
}
