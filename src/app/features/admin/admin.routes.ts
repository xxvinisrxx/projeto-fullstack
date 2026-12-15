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
        title: 'Painel | VySweets',
        loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'produtos',
        title: 'Produtos | VySweets',
        canActivate: [permissionGuard],
        data: { permissions: ['products:manage'] },
        loadComponent: () => import('./pages/products/products').then((m) => m.Products),
      },
    ],
  },
];
