import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom, Observable } from 'rxjs';
import { provideApi } from '../../api/provide-api';
import { AuthService } from '../auth.service';
import { permissionGuard } from './permission.guard';

describe('permissionGuard', () => {
  let auth: AuthService;

  const run = (permissions: string[]) => {
    const route = { data: { permissions } } as unknown as ActivatedRouteSnapshot;
    const result = TestBed.runInInjectionContext(() =>
      permissionGuard(route, {} as RouterStateSnapshot),
    ) as Observable<true | UrlTree>;
    return firstValueFrom(result);
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideApi({ baseUrl: '/api', useMocks: true, mockDelayMs: 0 })],
    });
    auth = TestBed.inject(AuthService);
  });

  it('should redirect when the user is not logged in', async () => {
    const result = (await run(['admin:access'])) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/admin/sem-permissao');
  });

  it('should allow a user with every required permission', async () => {
    await firstValueFrom(auth.login({ email: 'admin@vysweets.com', password: 'admin123' }));
    expect(await run(['admin:access', 'products:manage'])).toBe(true);
  });

  it('should block a user missing a required permission', async () => {
    await firstValueFrom(auth.login({ email: 'equipe@vysweets.com', password: 'equipe123' }));
    expect(await run(['products:manage'])).toBeInstanceOf(UrlTree);
  });

  it('should refresh permissions of a session saved before they changed', async () => {
    await firstValueFrom(auth.login({ email: 'admin@vysweets.com', password: 'admin123' }));
    const stored = JSON.parse(localStorage.getItem('vysweets.session')!);
    stored.user.permissions = ['admin:access'];
    localStorage.setItem('vysweets.session', JSON.stringify(stored));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [provideApi({ baseUrl: '/api', useMocks: true, mockDelayMs: 0 })],
    });
    expect(await run(['partners:manage'])).toBe(true);
  });
});
