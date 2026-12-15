import { Routes } from '@angular/router';

export const ORDER_ROUTES: Routes = [
  {
    path: '',
    title: 'Encomenda | VySweets',
    loadComponent: () => import('./pages/checkout/checkout').then((m) => m.Checkout),
  },
  {
    path: 'confirmacao/:id',
    title: 'Encomenda confirmada | VySweets',
    loadComponent: () => import('./pages/confirmation/confirmation').then((m) => m.Confirmation),
  },
];
