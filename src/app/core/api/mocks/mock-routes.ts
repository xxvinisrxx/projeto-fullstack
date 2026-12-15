import { MockRoute } from './mock-router';
import { AUTH_MOCK_ROUTES } from './routes/auth.routes';
import { CONTACT_MOCK_ROUTES } from './routes/contact.routes';
import { ORDERS_MOCK_ROUTES } from './routes/orders.routes';
import { PARTNERS_MOCK_ROUTES } from './routes/partners.routes';
import { PRODUCTS_MOCK_ROUTES } from './routes/products.routes';
import { SITE_CONTENT_MOCK_ROUTES } from './routes/site-content.routes';

export const MOCK_ROUTES: MockRoute[] = [
  ...AUTH_MOCK_ROUTES,
  ...PRODUCTS_MOCK_ROUTES,
  ...ORDERS_MOCK_ROUTES,
  ...CONTACT_MOCK_ROUTES,
  ...SITE_CONTENT_MOCK_ROUTES,
  ...PARTNERS_MOCK_ROUTES,
];
