import { Routes } from '@angular/router';

export const PARTNERS_ROUTES: Routes = [
  {
    path: '',
    title: 'Parceiros | VySweets',
    loadComponent: () => import('./pages/partners-page/partners-page').then((m) => m.PartnersPage),
  },
];
