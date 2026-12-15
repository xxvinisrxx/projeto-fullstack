import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const authGuard: CanMatchFn & CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }

  const returnUrl = router.currentNavigation()?.initialUrl.toString() ?? '/';
  return router.createUrlTree(['/acesso/login'], { queryParams: { returnUrl } });
};
