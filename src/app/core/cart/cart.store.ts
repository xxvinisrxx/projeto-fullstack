import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged, map, Observable } from 'rxjs';
import { Product } from '../products/product.model';
import { CartItem } from './cart.model';

const STORAGE_KEY = 'vysweets.cart';

/** Shares the order cart between screens (menu, header, checkout) through RxJS streams. */
@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.restore());

  readonly items$: Observable<CartItem[]> = this.itemsSubject.asObservable();
  readonly count$ = this.items$.pipe(
    map((items) => items.reduce((sum, item) => sum + item.quantity, 0)),
    distinctUntilChanged(),
  );
  readonly total$ = this.items$.pipe(
    map((items) => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)),
    distinctUntilChanged(),
  );

  get items(): CartItem[] {
    return this.itemsSubject.value;
  }

  add(product: Product, quantity = 1): void {
    const existing = this.items.find((item) => item.slug === product.slug);
    if (existing) {
      this.updateQuantity(product.slug, existing.quantity + quantity);
      return;
    }
    this.set([
      ...this.items,
      { slug: product.slug, name: product.name, unitPrice: product.price, quantity },
    ]);
  }

  updateQuantity(slug: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(slug);
      return;
    }
    this.set(this.items.map((item) => (item.slug === slug ? { ...item, quantity } : item)));
  }

  remove(slug: string): void {
    this.set(this.items.filter((item) => item.slug !== slug));
  }

  clear(): void {
    this.set([]);
  }

  private set(items: CartItem[]): void {
    this.itemsSubject.next(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  private restore(): CartItem[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CartItem[]) : [];
  }
}
