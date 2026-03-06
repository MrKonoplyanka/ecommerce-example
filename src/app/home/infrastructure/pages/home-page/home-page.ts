import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthState } from '../../../../auth/infrastructure/services/auth-state';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {


 router = inject(Router);
 usuarioState = inject(AuthState);

  navigateToListProducts() {
    this.router.navigate(['/catalog']);
  }
  navigateToMyOrders() {
    this.router.navigate(['/order-history', this.usuarioState.currentUser()?.id]);
  }
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
