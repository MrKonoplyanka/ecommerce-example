import { Component, inject, input, output } from '@angular/core';
import { CartStore } from '../../../../../producto/infrastructure/ui/services/cart.store';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-drawer',
  imports: [CommonModule],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  open = input.required<boolean>();
  checkout = input<boolean>(false);
  close = output<void>();
  router = inject(Router);

  cart = inject(CartStore);

  onBackdropClick(): void {
    this.close.emit();
  }

  goToCheckout(): void {
    this.close.emit();
    this.router.navigate(['/checkout']);
  }

  goToCatalog(): void {
    this.close.emit();
    this.router.navigate(['/catalog']);
  }
}
