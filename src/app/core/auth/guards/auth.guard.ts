import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../auth.service';

export const authGuard: CanMatchFn & CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const returnUrl = router.currentNavigation()?.initialUrl.toString() ?? '/';

  return auth
    .syncUser()
    .pipe(
      map(() =>
        auth.isAuthenticated()
          ? true
          : router.createUrlTree(['/admin/login'], { queryParams: { returnUrl } }),
      ),
    );
};
