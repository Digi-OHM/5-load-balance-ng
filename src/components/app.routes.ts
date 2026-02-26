import { Routes } from '@angular/router';
import { MainLayout } from './_app/layouts/main-layout/main-layout';
import { AuthLayout } from './_app/layouts/auth-layout/auth-layout';
import { LoginPage } from './login-page/login-page';
import { HomePage } from './home-page/home-page';
import { isLoginGuard } from '../guard/is-login-guard';
import { DeveloperPage } from './developer-page/developer-page';
import { CategoryPage } from './category-page/category-page';
import { FilePage } from './file-page/file-page';
import { AboutPage } from './about-page/about-page';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    canActivateChild: [isLoginGuard],
    children: [
      {
        path: 'home',
        component: HomePage,
      },
      {
        path: 'file',
        component: FilePage,
      },
      {
        path: 'about',
        component: AboutPage
      },
      {
        path: 'developer',
        component: DeveloperPage,
      },
      {
        path: '',
        component: CategoryPage,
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
