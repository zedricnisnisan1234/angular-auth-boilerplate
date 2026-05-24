import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { inject } from '@angular/core';
import { HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { AccountService } from './_services';
import { environment } from '../environments/environment';
import { catchError, throwError } from 'rxjs';

function jwtInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const accountService = inject(AccountService);
  const account = accountService.accountValue;
  const isLoggedIn = account?.jwtToken;
  const isApiUrl = req.url.startsWith(environment.apiUrl);

  if (isLoggedIn && isApiUrl) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${account.jwtToken}` }
    });
  }
  return next(req);
}

function errorInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const accountService = inject(AccountService);
  return next(req).pipe(
    catchError(err => {
      console.error('Error:', err);
      if ([401, 403].includes(err.status) && accountService.accountValue) {
        accountService.logout();
      }
      const error = err.error?.message || err.statusText;
      return throwError(() => error);
    })
  );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([jwtInterceptor, errorInterceptor]))
  ]
};