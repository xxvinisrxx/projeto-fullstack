import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    title: 'Entrar | VySweets',
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'sem-permissao',
    title: 'Acesso negado | VySweets',
    loadComponent: () => import('./pages/forbidden/forbidden').then((m) => m.Forbidden),
  },
];
