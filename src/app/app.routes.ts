import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { guestGuard } from './core/auth/guards/guest.guard';
import { permissionGuard } from './core/auth/guards/permission.guard';
import { PublicLayout } from './core/layout/public-layout/public-layout';

export const routes: Routes = [
  // Not linked anywhere on the public site: reachable only by typing /admin.
  {
    path: 'admin',
    children: [
      {
        path: 'login',
        title: 'Entrar | VySweets',
        canActivate: [guestGuard],
        loadComponent: () => import('./features/auth/pages/login/login').then((m) => m.Login),
      },
      {
        path: 'sem-permissao',
        title: 'Acesso negado | VySweets',
        loadComponent: () =>
          import('./features/auth/pages/forbidden/forbidden').then((m) => m.Forbidden),
      },
      {
        path: '',
        canMatch: [authGuard, permissionGuard],
        data: { permissions: ['admin:access'] },
        loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
      },
    ],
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
        path: 'parceiros',
        loadChildren: () =>
          import('./features/partners/partners.routes').then((m) => m.PARTNERS_ROUTES),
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
        path: '**',
        title: 'Página não encontrada | VySweets',
        loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
