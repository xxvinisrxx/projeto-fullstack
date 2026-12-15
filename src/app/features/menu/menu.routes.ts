import { Routes } from '@angular/router';
import { Menu } from './menu';

export const MENU_ROUTES: Routes = [
  {
    path: '',
    component: Menu,
    children: [
      {
        path: '',
        title: 'Cardápio | VySweets',
        loadComponent: () => import('./pages/product-list/product-list').then((m) => m.ProductList),
      },
      {
        path: ':slug',
        title: 'Produto | VySweets',
        loadComponent: () =>
          import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
      },
    ],
  },
];
