import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { Permission } from '../auth.model';
import { AuthService } from '../auth.service';

/** Reads `data.permissions` from the route and requires the user to have all of them. */
export const permissionGuard: CanMatchFn & CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const required = (route.data?.['permissions'] ?? []) as Permission[];

  return auth
    .syncUser()
    .pipe(
      map(() =>
        auth.hasPermissions(required) ? true : router.createUrlTree(['/admin/sem-permissao']),
      ),
    );
};
