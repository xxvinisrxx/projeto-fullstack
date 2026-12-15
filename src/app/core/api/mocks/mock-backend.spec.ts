import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { OrderService } from '../../orders/order.service';
import { ProductService } from '../../products/product.service';
import { ApiError } from '../api-error';
import { provideApi } from '../provide-api';

describe('mock backend', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideApi({ baseUrl: '/api', useMocks: true, mockDelayMs: 0 })],
    });
  });

  it('should reject a wrong password', async () => {
    const error = await firstValueFrom(
      TestBed.inject(AuthService).login({ email: 'admin@vysweets.com', password: 'x' }),
    ).catch((e: ApiError) => e);
    expect(error).toEqual({ status: 401, message: 'E-mail ou senha inválidos.' });
  });

  it('should persist orders and protect the admin listing', async () => {
    const orders = TestBed.inject(OrderService);
    const created = await firstValueFrom(
      orders.create({
        customer: { name: 'Maria', phone: '11999999999' },
        items: [{ slug: 'pudim-de-coco', quantity: 2 }],
      }),
    );
    expect(created.total).toBe(96);

    const denied = await firstValueFrom(orders.getAll()).catch((e: ApiError) => e);
    expect((denied as ApiError).status).toBe(401);

    await firstValueFrom(
      TestBed.inject(AuthService).login({ email: 'equipe@vysweets.com', password: 'equipe123' }),
    );
    const list = await firstValueFrom(orders.getAll());
    expect(list.map((order) => order.id)).toEqual([created.id]);
  });

  it('should forbid product changes without products:manage', async () => {
    await firstValueFrom(
      TestBed.inject(AuthService).login({ email: 'equipe@vysweets.com', password: 'equipe123' }),
    );
    const error = await firstValueFrom(
      TestBed.inject(ProductService).delete('pudim-de-coco'),
    ).catch((e: ApiError) => e);
    expect((error as ApiError).status).toBe(403);
  });
});
