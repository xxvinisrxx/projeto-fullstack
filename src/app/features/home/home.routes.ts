import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'VySweets | Pudins artesanais',
    loadComponent: () => import('./pages/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'sobre',
    title: 'Sobre | VySweets',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
];
