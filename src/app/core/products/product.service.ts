import { inject, Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { Product } from './product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiClient);

  // Cached so navigating between screens doesn't refetch the catalog.
  private readonly products$ = this.api
    .get<Product[]>('/products')
    .pipe(shareReplay({ bufferSize: 1, refCount: false }));

  getAll(): Observable<Product[]> {
    return this.products$;
  }

  getFeatured(): Observable<Product[]> {
    return this.api.get<Product[]>('/products', { featured: true });
  }

  getBySlug(slug: string): Observable<Product> {
    return this.api.get<Product>(`/products/${encodeURIComponent(slug)}`);
  }
}
