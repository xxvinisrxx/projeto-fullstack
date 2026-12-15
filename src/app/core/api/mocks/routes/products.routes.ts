import { Product } from '../../../products/product.model';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockHttpError, MockRoute } from '../mock-router';

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const PRODUCTS_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'GET',
    path: '/products',
    handler: ({ query }) => {
      const { products } = readDatabase();
      const featured = query.get('featured');
      return featured === null
        ? products
        : products.filter((product) => String(product.featured) === featured);
    },
  },
  {
    method: 'GET',
    path: '/products/:slug',
    handler: ({ params }) => {
      const product = readDatabase().products.find((item) => item.slug === params['slug']);
      if (!product) throw new MockHttpError(404, 'Produto não encontrado.');
      return product;
    },
  },
  {
    method: 'POST',
    path: '/products',
    permission: 'products:manage',
    handler: ({ body }) =>
      updateDatabase((db) => {
        const input = body as Omit<Product, 'slug'>;
        const slug = slugify(input.name);
        if (!slug) throw new MockHttpError(400, 'Nome inválido.');
        if (db.products.some((item) => item.slug === slug)) {
          throw new MockHttpError(409, 'Já existe um produto com esse nome.');
        }
        const product: Product = { ...input, slug };
        db.products.push(product);
        return product;
      }),
  },
  {
    method: 'PUT',
    path: '/products/:slug',
    permission: 'products:manage',
    handler: ({ params, body }) =>
      updateDatabase((db) => {
        const index = db.products.findIndex((item) => item.slug === params['slug']);
        if (index < 0) throw new MockHttpError(404, 'Produto não encontrado.');
        db.products[index] = { ...(body as Product), slug: params['slug'] };
        return db.products[index];
      }),
  },
  {
    method: 'DELETE',
    path: '/products/:slug',
    permission: 'products:manage',
    handler: ({ params }) =>
      updateDatabase((db) => {
        db.products = db.products.filter((item) => item.slug !== params['slug']);
        return null;
      }),
  },
];
