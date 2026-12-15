import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Product } from '../../products/product.model';
import { ApiError } from '../api-error';
import { API_CONFIG } from '../api.config';
import { httpErrorInterceptor } from './http-error.interceptor';
import { mockApiInterceptor } from './mock-api.interceptor';

describe('mockApiInterceptor', () => {
  let http: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: API_CONFIG, useValue: { baseUrl: '/api', useMocks: true, mockDelayMs: 0 } },
        provideHttpClient(withInterceptors([httpErrorInterceptor, mockApiInterceptor])),
      ],
    });
    http = TestBed.inject(HttpClient);
  });

  it('should return the mocked product list', async () => {
    const products = await firstValueFrom(http.get<Product[]>('/api/products'));
    expect(products.length).toBeGreaterThan(0);
  });

  it('should filter by query params', async () => {
    const products = await firstValueFrom(
      http.get<Product[]>('/api/products', { params: { featured: true } }),
    );
    expect(products.every((product) => product.featured)).toBe(true);
  });

  it('should resolve route params', async () => {
    const product = await firstValueFrom(http.get<Product>('/api/products/pudim-de-coco'));
    expect(product.name).toBe('Pudim de Coco');
  });

  it('should emit a normalized ApiError for unknown resources', async () => {
    const error = await firstValueFrom(http.get('/api/products/nao-existe')).catch(
      (e: ApiError) => e,
    );
    expect(error).toEqual({ status: 404, message: 'Produto não encontrado.' });
  });
});
