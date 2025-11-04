import { Routes } from '@angular/router';
import { MainLayout } from './app/layouts/main-layout/main-layout';
import { AuthLayout } from './app/layouts/auth-layout/auth-layout';
import { LoginPage } from './login-page/login-page';
import { HomePage } from './home-page/home-page';
import { isLoginGuard } from '../guard/is-login-guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    canActivateChild: [isLoginGuard],
    children: [
      {
        path: '',
        component: HomePage,
      },
    ],
  },
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        component: LoginPage,
      },
    ],
  },
];
