import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Order } from '../../../../../shipping-payment/domain/models/order';
import { GetOrders } from '../../../services/get-orders';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthState } from '../../../../../auth/infrastructure/services/auth-state';
import { catchError, map, of } from 'rxjs';

// import { ShippingService } from '...'; // si lo conectas al backend

type Filter = 'all'; // si no quieres estados, lo dejamos simple

export interface OrderItemVM {
  productId: number;
  productName: string;
  imageUrl?: string;
  quantity: number;
}

export interface OrderSummaryVM {
  id: string;          // UUID
  createdAt?: string;   // ISO string
  total: number;
  items: OrderItemVM[];
}

@Component({
  selector: 'app-order-history-page',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './order-history-page.html',
  styleUrl: './order-history-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderHistoryPage {

  private router = inject(Router);
  private getOrdersService = inject(GetOrders);
  private authState = inject(AuthState);

  filter = signal<Filter>('all');
  private ordersResponse = toSignal(
    this.getOrdersService.getOrdersByUserId(this.authState.currentUser()?.id ?? 0).pipe(
      map(orders => orders.map(order => this.mapOrderToSummaryVM(order))),
      catchError(err => {
        console.error('Error loading orders', err);
        return of([] as OrderSummaryVM[]);
      })
    ),
    { initialValue: [] as OrderSummaryVM[] }
  );

  orders = computed(() => this.ordersResponse());
  filteredOrders = computed(() => {
    return this.orders();
  });

  openDetails(orderId: string) {
    console.log('orders', this.orders());
    this.router.navigate(['/order-confirmation', orderId]);
  }

  private mapOrderToSummaryVM(order: Order): OrderSummaryVM {
    return {
      id: String(order.id ?? ''),
      total: order.items.reduce(
        (acc, item) => acc + (item.unitPrice * item.quantity),
        0
      ),
      items: order.items.map(item => ({
        productId: item.productId,
        productName: item.productName,
        imageUrl: item.productImgUrl,
        quantity: item.quantity
      }))
    };
  }
}
