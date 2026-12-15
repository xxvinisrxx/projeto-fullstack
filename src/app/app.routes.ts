import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { permissionGuard } from './core/auth/guards/permission.guard';
import { PublicLayout } from './core/layout/public-layout/public-layout';

export const routes: Routes = [
  {
    path: 'admin',
    canMatch: [authGuard, permissionGuard],
    data: { permissions: ['admin:access'] },
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
      },
      {
        path: 'cardapio',
        loadChildren: () => import('./features/menu/menu.routes').then((m) => m.MENU_ROUTES),
      },
      {
        path: 'contato',
        loadChildren: () =>
          import('./features/contact/contact.routes').then((m) => m.CONTACT_ROUTES),
      },
      {
        path: 'encomenda',
        loadChildren: () => import('./features/order/order.routes').then((m) => m.ORDER_ROUTES),
      },
      {
        path: 'acesso',
        loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
      },
      {
        path: '**',
        title: 'Página não encontrada | VySweets',
        loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
