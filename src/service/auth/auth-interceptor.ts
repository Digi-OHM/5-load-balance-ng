// src/app/service/auth/auth-interceptor.ts
import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse,
} from '@angular/common/http';
import { AuthService } from './auth-service';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const authService = inject(AuthService);
  const accessToken = authService.accessToken;

  const isRefreshCall = req.url.includes('/api/auth/refresh');

  const authReq = accessToken
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${accessToken}` },
      })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && authService.refreshToken && !isRefreshCall) {
        return authService.refreshAccessToken(authService.refreshToken).pipe(
          switchMap((newTokens) => {
            console.log('routing to login page here');
            authService.setTokens(newTokens.accessToken, newTokens.refreshToken);

            const retryReq = req.clone({
              setHeaders: { Authorization: `Bearer ${newTokens.accessToken}` },
            });
            return next(retryReq);
          }),
          catchError((refreshErr) => {
            authService.clearTokens();
            return throwError(() => refreshErr);
          })
        );
      }

      return throwError(() => error);
    })
  );
};
