import { Routes } from '@angular/router';
import { permissionGuard } from '../../core/auth/guards/permission.guard';
import { Admin } from './admin';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: Admin,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'painel' },
      {
        path: 'painel',
        title: 'Visão geral | Admin VySweets',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'encomendas',
        title: 'Encomendas | Admin VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['orders:manage'] },
        loadComponent: () => import('./pages/orders/orders').then((m) => m.Orders),
      },
      {
        path: 'produtos',
        title: 'Produtos | Admin VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['products:manage'] },
        loadComponent: () => import('./pages/products/products').then((m) => m.Products),
      },
      {
        path: 'mensagens',
        title: 'Mensagens | Admin VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['messages:manage'] },
        loadComponent: () => import('./pages/messages/messages').then((m) => m.Messages),
      },
      {
        path: 'parceiros',
        title: 'Parceiros | Admin VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['partners:manage'] },
        loadComponent: () => import('./pages/partners/partners').then((m) => m.Partners),
      },
      {
        path: 'conteudo',
        title: 'Conteúdo do site | Admin VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['content:manage'] },
        loadComponent: () => import('./pages/content/content').then((m) => m.Content),
      },
    ],
  },
];
