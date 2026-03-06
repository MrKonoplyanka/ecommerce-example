import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartStore } from '../../../../../../producto/infrastructure/ui/services/cart.store';
import { CartDrawer } from '../../../../../../cart/infrastructure/ui/components/cart-drawer/cart-drawer';
import { Shipping } from '../../../services/shipping';
import { AuthState } from '../../../../../../auth/infrastructure/services/auth-state';
import { catchError, EMPTY, tap } from 'rxjs';

@Component({
  selector: 'app-checkout-page',
  imports: [CommonModule, ReactiveFormsModule, CartDrawer],
  templateUrl: './checkout-page.html',
  styleUrl: './checkout-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CheckoutPage {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  cart = inject(CartStore);
  shippingService = inject(Shipping);
  authState = inject(AuthState);

  shippingForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    address: ['', [Validators.required, Validators.minLength(5)]],
    city: ['', [Validators.required]],
    postalCode: ['', [Validators.required, Validators.pattern(/^\d{4,6}$/)]],
  });

  placeOrder(): void {
    this.shippingForm.markAllAsTouched();
    const request = this.buildConfirmOrderRequest();

    this.shippingService.confirmOrder(request).pipe(

      tap(response => {
        console.log('Order confirmed:', response);
        this.cart.clear();
        this.router.navigate(['/order-confirmation', response]);
      }),

      catchError(err => {
        console.error('Error confirming order:', err);
        return EMPTY;
      })

    ).subscribe();
  }

  private buildConfirmOrderRequest() {
    return {
      items: this.cart.items().map(item => ({
        productId: Number(item.product.id),
        productName: item.product.nombre,
        unitPrice: item.product.precio.value,
        quantity: item.qty,
        productImgUrl: item.product.imageUrl
      })),
      shippingAddress: this.shippingForm.value.address!,
      shippingCity: this.shippingForm.value.city!,
      shippingPostalCode: this.shippingForm.value.postalCode!,
      shippingFullName: this.shippingForm.value.fullName!,
      userId: this.authState.currentUser()?.id ?? 0
    };
  }

}
