import { CommonModule, UpperCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthState } from '../../../../../auth/infrastructure/services/auth-state';
import { CartStore } from '../../../../../producto/infrastructure/ui/services/cart.store';
import { CartDrawer } from '../../../../../cart/infrastructure/ui/components/cart-drawer/cart-drawer';

@Component({
  standalone: true,
  selector: 'app-header',
  imports: [UpperCasePipe, CommonModule, RouterLink, RouterLinkActive, CartDrawer],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  private authState = inject(AuthState);
  private router = inject(Router);
  cart = inject(CartStore);
  cartOpen = signal(false);
  currentUser = this.authState.currentUser;

  logout() {
    this.authState.logout();
    this.router.navigate(['/login']);
  }
  openCart() { this.cartOpen.set(true); }
  closeCart() { this.cartOpen.set(false); }

}
