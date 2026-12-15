import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { Product } from '../products/product.model';
import { CartStore } from './cart.store';

const product: Product = {
  slug: 'pudim-tradicional',
  name: 'Pudim Tradicional',
  shortDescription: '',
  description: '',
  price: 45,
  featured: true,
};

describe('CartStore', () => {
  let store: CartStore;

  beforeEach(() => {
    localStorage.clear();
    store = TestBed.inject(CartStore);
  });

  it('should merge quantities of the same product', async () => {
    store.add(product);
    store.add(product, 2);
    expect(store.items).toHaveLength(1);
    expect(await firstValueFrom(store.count$)).toBe(3);
    expect(await firstValueFrom(store.total$)).toBe(135);
  });

  it('should remove an item when quantity reaches zero', () => {
    store.add(product);
    store.updateQuantity(product.slug, 0);
    expect(store.items).toEqual([]);
  });
});
