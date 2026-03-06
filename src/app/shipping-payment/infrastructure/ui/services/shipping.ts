import { inject, Injectable } from '@angular/core';
import { ShippingRepository } from '../../../domain/repositories/shipping.repository';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order } from '../../../domain/models/order';

@Injectable({
  providedIn: 'root',
})
export class Shipping implements ShippingRepository {
  

  private readonly BASE_URL = 'http://localhost:8080/';

  private http = inject(HttpClient);

  confirmOrder(order: Order): Observable<string> {
    console.log('Confirming order:', order);
    return this.http.post<string>(this.BASE_URL + "confirmOrder", order);
  }

  getOrderById(orderId: string): Observable<Order> {
    return this.http.get<Order>(this.BASE_URL + "getOrderById/" + orderId);
  }


}
