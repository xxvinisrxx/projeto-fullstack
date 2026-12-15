import { ContactMessage, ContactReceipt } from '../../contact/contact.model';
import { Order, OrderRequest } from '../../orders/order.model';
import { PRODUCTS_MOCK } from './data/products.mock';
import { MockHttpError, MockRoute } from './mock-router';

// In-memory "database" for the mock backend; resets on page reload.
const orders: Order[] = [];
let nextOrderNumber = 1;

export const MOCK_ROUTES: MockRoute[] = [
  {
    method: 'GET',
    path: '/products',
    handler: ({ query }) => {
      const featured = query.get('featured');
      return featured === null
        ? PRODUCTS_MOCK
        : PRODUCTS_MOCK.filter((product) => String(product.featured) === featured);
    },
  },
  {
    method: 'GET',
    path: '/products/:slug',
    handler: ({ params }) => {
      const product = PRODUCTS_MOCK.find((item) => item.slug === params['slug']);
      if (!product) throw new MockHttpError(404, 'Produto não encontrado.');
      return product;
    },
  },
  {
    method: 'POST',
    path: '/orders',
    handler: ({ body }) => {
      const request = body as OrderRequest;
      if (!request.items?.length) throw new MockHttpError(400, 'A encomenda está vazia.');

      const items = request.items.map(({ slug, quantity }) => {
        const product = PRODUCTS_MOCK.find((item) => item.slug === slug);
        if (!product) throw new MockHttpError(400, `Produto ${slug} inválido.`);
        return { slug, name: product.name, unitPrice: product.price, quantity };
      });

      const order: Order = {
        id: `VY-${String(nextOrderNumber++).padStart(4, '0')}`,
        customer: request.customer,
        items,
        total: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
        status: 'received',
        createdAt: new Date().toISOString(),
      };
      orders.push(order);
      return order;
    },
  },
  {
    method: 'GET',
    path: '/orders/:id',
    handler: ({ params }) => {
      const order = orders.find((item) => item.id === params['id']);
      if (!order) throw new MockHttpError(404, 'Encomenda não encontrada.');
      return order;
    },
  },
  {
    method: 'POST',
    path: '/contact-messages',
    handler: ({ body }): ContactReceipt => {
      const message = body as ContactMessage;
      if (!message.email) throw new MockHttpError(400, 'E-mail obrigatório.');
      return { id: crypto.randomUUID(), receivedAt: new Date().toISOString() };
    },
  },
];
