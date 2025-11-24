import { Routes } from '@angular/router';
import { LoginPage } from './usuario/infrastructure/ui/pages/login-page/login-page';
import { RegisterPage } from './usuario/infrastructure/ui/pages/register-page/register-page';

export const routes: Routes = [
    {
        path: '',
        component: LoginPage
    },
    {
        path: 'registro',
        component: RegisterPage
    }
];
