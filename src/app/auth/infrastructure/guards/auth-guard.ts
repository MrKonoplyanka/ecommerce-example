import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthState } from '../services/auth-state';


export const authGuard: CanMatchFn = () => {
  const authState = inject(AuthState);
  const router = inject(Router);
  
  if (authState.isAuthenticated) {
    console.log('ISAUTHENTICTED');
    return true;
  }
  console.log('NOT AUTHENTICATED');
  return router.createUrlTree(['/login']);
};
