import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Shipping } from '../../services/shipping';
import { Order } from '../../../../domain/models/order';
import { catchError, EMPTY, tap } from 'rxjs';

type OrderItemVM = {
  productId: number;
  productName: string;
  description?: string;
  imageUrl?: string;
  unitPrice: number;
  qty: number;
};

type OrderConfirmationVM = {
  orderId: string;
  customerName: string;
  items: OrderItemVM[];
  shipping: { fullName: string; address: string; city: string; postalCode: string };
  estimatedDelivery: { from: Date; to: Date; carrier: string };
};

@Component({
  selector: 'app-confirmation-page',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './confirmation-page.html',
  styleUrl: './confirmation-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConfirmationPage {

  constructor(private router: Router) { }

  private route = inject(ActivatedRoute);
  private shippingService = inject(Shipping);

  vm = signal<Order | null>(null);
  total = computed(() => {
    const order = this.vm();
    if (!order) return 0;
    return order.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  });
  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('orderId');
    console.log('Order ID from route:', id);
    if(!id) return;

    this.shippingService.getOrderById(id).pipe(

      tap(order => {
        this.vm.set(order);
      }),

      catchError(err => {        
        return EMPTY;
      })

    ).subscribe();

  } continueShopping(): void {
    this.router.navigate(['/catalog']);
  }
}