import { computed, Injectable, signal } from '@angular/core';
import { Permission, User } from './auth.model';

const STORAGE_KEY = 'vysweets.user';

// Temporary in-memory/localStorage authentication until a backend exists.
const MOCK_USERS: Record<string, User> = {
  'admin@vysweets.com': {
    name: 'Administrador',
    email: 'admin@vysweets.com',
    permissions: ['admin:access', 'products:manage'],
  },
  'equipe@vysweets.com': {
    name: 'Equipe',
    email: 'equipe@vysweets.com',
    permissions: ['admin:access'],
  },
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<User | null>(this.restore());

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  login(email: string): boolean {
    const user = MOCK_USERS[email.trim().toLowerCase()];
    if (!user) {
      return false;
    }
    this.currentUser.set(user);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  hasPermissions(required: readonly Permission[]): boolean {
    const granted = this.currentUser()?.permissions ?? [];
    return required.every((permission) => granted.includes(permission));
  }

  private restore(): User | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as User) : null;
  }
}
