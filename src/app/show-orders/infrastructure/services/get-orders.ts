import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { GetOrdersRepository } from '../../domain/repositories/get-orders.repository';
import { Observable } from 'rxjs';
import { Order } from '../../../shipping-payment/domain/models/order';

@Injectable({
  providedIn: 'root',
})
export class GetOrders implements GetOrdersRepository {

  private readonly BASE_URL = 'http://localhost:8080/';

  private http = inject(HttpClient);

  getOrdersByUserId(usuarioId: number): Observable<Order[]> {
    return this.http.get<Order[]>(this.BASE_URL + "getMyOrders/" + usuarioId);
  }

}
