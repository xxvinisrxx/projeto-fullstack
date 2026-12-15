import { User } from '../../../auth/auth.model';

export interface MockUser extends User {
  password: string;
}

// Mock credentials only — never ship real passwords in the frontend.
export const USERS_MOCK: MockUser[] = [
  {
    name: 'Administrador',
    email: 'admin@vysweets.com',
    password: 'admin123',
    permissions: [
      'admin:access',
      'orders:manage',
      'products:manage',
      'messages:manage',
      'content:manage',
      'partners:manage',
    ],
  },
  {
    name: 'Equipe',
    email: 'equipe@vysweets.com',
    password: 'equipe123',
    permissions: ['admin:access', 'orders:manage', 'messages:manage'],
  },
];
