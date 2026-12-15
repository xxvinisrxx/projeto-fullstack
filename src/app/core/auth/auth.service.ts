import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, catchError, map, of, shareReplay, tap } from 'rxjs';
import { ApiClient } from '../api/api-client';
import { LoginRequest, Permission, Session, User } from './auth.model';

const STORAGE_KEY = 'vysweets.session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(ApiClient);
  private readonly session = signal<Session | null>(this.restore());
  private sync$?: Observable<void>;

  readonly user = computed(() => this.session()?.user ?? null);
  readonly token = computed(() => this.session()?.token ?? null);
  readonly isAuthenticated = computed(() => this.session() !== null);

  login(credentials: LoginRequest): Observable<User> {
    return this.api.post<Session>('/auth/login', credentials).pipe(
      tap((session) => {
        this.save(session);
        this.sync$ = of(undefined);
      }),
      map((session) => session.user),
    );
  }

  logout(): void {
    this.session.set(null);
    this.sync$ = undefined;
    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Reloads the stored user (permissions included) from the API once per app load,
   * so a session saved before a permission change doesn't keep stale access.
   */
  syncUser(): Observable<void> {
    const session = this.session();
    if (!session) return of(undefined);

    this.sync$ ??= this.api.get<User>('/auth/me').pipe(
      tap((user) => this.save({ ...session, user })),
      map(() => undefined),
      // A 401 is handled by authTokenInterceptor (logout); other errors keep the stored user.
      catchError(() => of(undefined)),
      shareReplay(1),
    );
    return this.sync$;
  }

  hasPermissions(required: readonly Permission[]): boolean {
    const granted = this.user()?.permissions ?? [];
    return required.every((permission) => granted.includes(permission));
  }

  private save(session: Session): void {
    this.session.set(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  }

  private restore(): Session | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Session) : null;
  }
}
