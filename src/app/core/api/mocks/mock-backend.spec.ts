import { TestBed } from '@angular/core/testing';
import { filter, firstValueFrom } from 'rxjs';
import { AuthService } from '../../auth/auth.service';
import { OrderService } from '../../orders/order.service';
import { PartnerService } from '../../partners/partner.service';
import { ProductService } from '../../products/product.service';
import { SiteContentService } from '../../site-content/site-content.service';
import { SITE_CONTENT_MOCK } from './data/site-content.mock';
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

  it('should list partners publicly and only let partners:manage create them', async () => {
    const partners = TestBed.inject(PartnerService);
    const input = {
      name: 'Doceria Teste',
      category: 'Doceria',
      address: 'Rua A, 1',
      city: 'São Paulo - SP',
      lat: -23.5,
      lng: -46.6,
    };
    expect((await firstValueFrom(partners.partners$)).length).toBe(3);

    const denied = await firstValueFrom(partners.create(input)).catch((e: ApiError) => e);
    expect((denied as ApiError).status).toBe(401);

    await firstValueFrom(
      TestBed.inject(AuthService).login({ email: 'admin@vysweets.com', password: 'admin123' }),
    );
    await firstValueFrom(partners.create(input));
    // partners$ replays the cached list first, then emits the refetched one.
    const updated = await firstValueFrom(
      partners.partners$.pipe(filter((list) => list.length > 3)),
    );
    expect(updated.map((p) => p.name)).toContain('Doceria Teste');
  });

  it('should fill home sections for content saved before they existed', async () => {
    const { homeSections: _, ...legacy } = SITE_CONTENT_MOCK;
    localStorage.setItem('vysweets.mock-db', JSON.stringify({ siteContent: legacy }));
    const content = await firstValueFrom(TestBed.inject(SiteContentService).content$);
    expect(content.homeSections).toEqual(SITE_CONTENT_MOCK.homeSections);
  });
});
