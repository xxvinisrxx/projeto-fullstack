import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { provideApi } from '../../api/provide-api';
import { AuthService } from '../auth.service';
import { permissionGuard } from './permission.guard';

describe('permissionGuard', () => {
  let auth: AuthService;

  const run = (permissions: string[]) => {
    const route = { data: { permissions } } as unknown as ActivatedRouteSnapshot;
    return TestBed.runInInjectionContext(() => permissionGuard(route, {} as RouterStateSnapshot));
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideApi({ baseUrl: '/api', useMocks: true, mockDelayMs: 0 })],
    });
    auth = TestBed.inject(AuthService);
  });

  it('should redirect when the user is not logged in', () => {
    const result = run(['admin:access']) as UrlTree;
    expect(TestBed.inject(Router).serializeUrl(result)).toBe('/acesso/sem-permissao');
  });

  it('should allow a user with every required permission', async () => {
    await firstValueFrom(auth.login({ email: 'admin@vysweets.com', password: 'admin123' }));
    expect(run(['admin:access', 'products:manage'])).toBe(true);
  });

  it('should block a user missing a required permission', async () => {
    await firstValueFrom(auth.login({ email: 'equipe@vysweets.com', password: 'equipe123' }));
    expect(run(['products:manage'])).toBeInstanceOf(UrlTree);
  });
});
