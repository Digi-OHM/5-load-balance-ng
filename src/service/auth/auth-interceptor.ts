import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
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
  const platformId = inject(PLATFORM_ID);
  const isBrowser = isPlatformBrowser(platformId);

  // SSR ไม่มี localStorage -> ข้ามการใส่ token ไปเลย
  if (!isBrowser) {
    return next(req);
  }

  const accessToken = authService.accessToken();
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
              authService.setTokens(newTokens.accessToken, newTokens.refreshToken);
              const retryReq = req.clone({
                setHeaders: { Authorization: `Bearer ${newTokens.accessToken}` },
              });
              return next(retryReq);
            }),
            catchError((refreshErr) => {
              authService.clearTokens();
              if (isBrowser) router.navigate(['/login']);
              return throwError(() => refreshErr);
            })
          );
        } else {
          authService.clearTokens();
          if (isBrowser) router.navigate(['/login']);
        }
      }

      return throwError(() => error);
    })
  );
};
