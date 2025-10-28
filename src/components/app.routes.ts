import { Routes } from '@angular/router';
import { MainLayout } from './app/layouts/main-layout/main-layout';
import { AuthLayout } from './app/layouts/auth-layout/auth-layout';
import { LoginPage } from './login-page/login-page';
import path from 'path';
import { HomePage } from './home-page/home-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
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
