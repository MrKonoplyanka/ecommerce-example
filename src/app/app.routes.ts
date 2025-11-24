import { Routes } from '@angular/router';
import { LoginPage } from './auth/infrastructure/ui/pages/login-page/login-page';
import { RegisterPage } from './auth/infrastructure/ui/pages/register-page/register-page';
import { authGuard } from './auth/infrastructure/guards/auth-guard';

export const routes: Routes = [

  {
    path: 'registro',
    component: RegisterPage
  },
  {
    path: 'home',
    canMatch: [authGuard],
    loadComponent: () => import('./home/infrastructure/pages/home-page/home-page')
      .then(m => m.HomePage),
  },
  {
    path: 'login',
    component: LoginPage
  },

];
