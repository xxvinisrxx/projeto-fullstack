import { CartItem } from '../cart/cart.model';

export interface Customer {
  name: string;
  phone: string;
  notes?: string;
}

export interface OrderRequest {
  customer: Customer;
  items: { slug: string; quantity: number }[];
}

export type OrderStatus = 'received' | 'preparing' | 'delivered' | 'cancelled';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  received: 'Recebida',
  preparing: 'Em preparo',
  delivered: 'Entregue',
  cancelled: 'Cancelada',
};

export interface Order {
  id: string;
  customer: Customer;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}
