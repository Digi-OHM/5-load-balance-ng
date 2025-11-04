import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse,
} from '@angular/common/http';
import { AuthService } from './auth-service';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const accessToken = authService.accessToken;
  const refreshToken = authService.refreshToken();
  const isRefreshCall = req.url.includes('/api/auth/refresh');

  const authReq = accessToken
    ? req.clone({
        setHeaders: { Authorization: `Bearer ${accessToken}` },
      })
    : req;

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && !isRefreshCall) {
        if (refreshToken) {
          return authService.refreshAccessToken(refreshToken).pipe(
            switchMap((newTokens) => {
              console.log('can router path url here: xxx');
              authService.setTokens(newTokens.accessToken, newTokens.refreshToken);
              const retryReq = req.clone({
                setHeaders: { Authorization: `Bearer ${newTokens.accessToken}` },
              });
              return next(retryReq);
            }),
            catchError((refreshErr) => {
              authService.clearTokens();
              router.navigate(['/login']);
              return throwError(() => refreshErr);
            })
          );
        } else {
          authService.clearTokens();
          router.navigate(['/login']);
        }
      }

      return throwError(() => error);
    })
  );
};
