import { StoredContactMessage } from '../../contact/contact.model';
import { Order } from '../../orders/order.model';
import { Partner } from '../../partners/partner.model';
import { Product } from '../../products/product.model';
import { SiteContent } from '../../site-content/site-content.model';
import { PARTNERS_MOCK } from './data/partners.mock';
import { PRODUCTS_MOCK } from './data/products.mock';
import { SITE_CONTENT_MOCK } from './data/site-content.mock';
import { MockUser, USERS_MOCK } from './data/users.mock';

export interface MockDatabase {
  products: Product[];
  orders: Order[];
  messages: StoredContactMessage[];
  siteContent: SiteContent;
  partners: Partner[];
  users: MockUser[];
}

const STORAGE_KEY = 'vysweets.mock-db';

function seed(): MockDatabase {
  return structuredClone({
    products: PRODUCTS_MOCK,
    orders: [],
    messages: [],
    siteContent: SITE_CONTENT_MOCK,
    partners: PARTNERS_MOCK,
    users: USERS_MOCK,
  });
}

/** Mock backend storage persisted in localStorage so data survives page reloads. */
export function readDatabase(): MockDatabase {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return seed();
  const initial = seed();
  // Users always come from the seed so new mock permissions apply without clearing storage.
  return { ...initial, ...(JSON.parse(stored) as Partial<MockDatabase>), users: initial.users };
}

export function updateDatabase<T>(mutate: (db: MockDatabase) => T): T {
  const db = readDatabase();
  const result = mutate(db);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  return result;
}

export function resetDatabase(): void {
  localStorage.removeItem(STORAGE_KEY);
}
