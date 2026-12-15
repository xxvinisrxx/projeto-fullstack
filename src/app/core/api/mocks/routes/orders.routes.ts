import { Order, OrderRequest, OrderStatus } from '../../../orders/order.model';
import { readDatabase, updateDatabase } from '../mock-database';
import { MockHttpError, MockRoute } from '../mock-router';

export const ORDERS_MOCK_ROUTES: MockRoute[] = [
  {
    method: 'POST',
    path: '/orders',
    handler: ({ body }) =>
      updateDatabase((db) => {
        const request = body as OrderRequest;
        if (!request.items?.length) throw new MockHttpError(400, 'A encomenda está vazia.');

        const items = request.items.map(({ slug, quantity }) => {
          const product = db.products.find((item) => item.slug === slug);
          if (!product) throw new MockHttpError(400, `Produto ${slug} indisponível.`);
          return { slug, name: product.name, unitPrice: product.price, quantity };
        });

        const order: Order = {
          id: `VY-${String(db.orders.length + 1).padStart(4, '0')}`,
          customer: request.customer,
          items,
          total: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
          status: 'received',
          createdAt: new Date().toISOString(),
        };
        db.orders.push(order);
        return order;
      }),
  },
  {
    method: 'GET',
    path: '/orders',
    permission: 'orders:manage',
    handler: () => [...readDatabase().orders].reverse(),
  },
  {
    method: 'GET',
    path: '/orders/:id',
    handler: ({ params }) => {
      const order = readDatabase().orders.find((item) => item.id === params['id']);
      if (!order) throw new MockHttpError(404, 'Encomenda não encontrada.');
      return order;
    },
  },
  {
    method: 'PUT',
    path: '/orders/:id/status',
    permission: 'orders:manage',
    handler: ({ params, body }) =>
      updateDatabase((db) => {
        const order = db.orders.find((item) => item.id === params['id']);
        if (!order) throw new MockHttpError(404, 'Encomenda não encontrada.');
        order.status = (body as { status: OrderStatus }).status;
        return order;
      }),
  },
];
