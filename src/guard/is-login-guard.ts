import { CanActivateChildFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const isLoginGuard: CanActivateChildFn = (route, state) => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  const isBrowser = isPlatformBrowser(platformId);

  // อ่าน token เฉพาะ browser
  let token: string | null = null;
  if (isBrowser) {
    token = localStorage.getItem('refresh_token');
  }

  if (token) return true; // token มี → ผ่าน guard

  if (isBrowser) router.navigate(['/login']); // token ไม่มี → redirect browser

  // บน server → return true เพื่อให้ SSR render ไม่ crash
  return isBrowser ? false : true;
};
