import { Routes } from '@angular/router';
import { authGuard } from './auth/infrastructure/guards/auth-guard';
import { LoginPage } from './auth/infrastructure/ui/pages/login-page/login-page';
import { RegisterPage } from './auth/infrastructure/ui/pages/register-page/register-page';
import { CatalogPage } from './producto/infrastructure/ui/pages/catalog-page/catalog-page';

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
  {
    path: 'catalog',
    canMatch: [authGuard],
    loadComponent: () => import('./producto/infrastructure/ui/pages/catalog-page/catalog-page')
      .then(m => m.CatalogPage),
  },
  {
    path: 'checkout',
    canMatch: [authGuard],
    loadComponent: () => import('./shipping-payment/infrastructure/ui/pages/checkout/checkout-page/checkout-page').then(m => m.CheckoutPage)
  },
  {
    path: 'order-confirmation/:orderId',
    canMatch: [authGuard],
    loadComponent: () => import('./shipping-payment/infrastructure/ui/pages/confirmation-page/confirmation-page').then(m => m.ConfirmationPage)
  },
  {
    path: 'order-history/:usuarioId',
    canMatch: [authGuard],
    loadComponent: () => import('./show-orders/infrastructure/ui/pages/order-history-page/order-history-page').then(m => m.OrderHistoryPage)
  },
  {
    path: '**',
    redirectTo: 'home',
  },

];
