import { Routes } from '@angular/router';

export const CONTACT_ROUTES: Routes = [
  {
    path: '',
    title: 'Contato | VySweets',
    loadComponent: () => import('./pages/contact-form/contact-form').then((m) => m.ContactForm),
  },
];
