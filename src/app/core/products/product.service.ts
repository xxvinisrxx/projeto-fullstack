import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, shareReplay, switchMap, tap } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { Product } from './product.model';

export type ProductInput = Omit<Product, 'slug'>;

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiClient);
  private readonly refresh$ = new BehaviorSubject<void>(undefined);

  // Cached between screens; refetched after any change made in the admin panel.
  private readonly products$ = this.refresh$.pipe(
    switchMap(() => this.api.get<Product[]>('/products')),
    shareReplay({ bufferSize: 1, refCount: false }),
  );

  getAll(): Observable<Product[]> {
    return this.products$;
  }

  getFeatured(): Observable<Product[]> {
    return this.api.get<Product[]>('/products', { featured: true });
  }

  getBySlug(slug: string): Observable<Product> {
    return this.api.get<Product>(`/products/${encodeURIComponent(slug)}`);
  }

  create(input: ProductInput): Observable<Product> {
    return this.api.post<Product>('/products', input).pipe(tap(() => this.refresh$.next()));
  }

  update(slug: string, input: ProductInput): Observable<Product> {
    return this.api
      .put<Product>(`/products/${encodeURIComponent(slug)}`, input)
      .pipe(tap(() => this.refresh$.next()));
  }

  delete(slug: string): Observable<void> {
    return this.api
      .delete<void>(`/products/${encodeURIComponent(slug)}`)
      .pipe(tap(() => this.refresh$.next()));
  }
}
