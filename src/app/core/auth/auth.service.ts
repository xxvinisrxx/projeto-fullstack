import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, map, tap } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { LoginRequest, Permission, Session, User } from './auth.model';

const STORAGE_KEY = 'vysweets.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClient);
  private readonly session = signal<Session | null>(this.restore());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly isAuthenticated = computed(() => this.session() !== null);

  login(credentials: LoginRequest): Observable<User> {
    return this.api.post<Session>('/auth/login', credentials).pipe(
      tap((session) => {
        this.session.set(session);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      }),
      map((session) => session.user),
    );
  }

  logout(): void {
    this.session.set(null);
    localStorage.removeItem(STORAGE_KEY);
  }

  hasPermissions(required: readonly Permission[]): boolean {
    const granted = this.user()?.permissions ?? [];
    return required.every((permission) => granted.includes(permission));
  }

  private restore(): Session | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Session) : null;
  }
}
