import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AccountService } from '../_services';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const accountService = inject(AccountService);
  const account = accountService.accountValue;

  if (account) {
    // Check role if specified
    if (route.data['roles'] && !route.data['roles'].includes(account.role)) {
      router.navigate(['/home']);
      return false;
    }
    return true;
  }

  router.navigate(['/account/login'], { queryParams: { returnUrl: state.url } });
  return false;
};