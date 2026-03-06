import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Order } from "../../domain/models/order";
import { ShippingRepository } from "../../domain/repositories/shipping.repository";

@Injectable({ providedIn: 'root' })
export class ConfirmOrderUseCase {

  private repository = inject(ShippingRepository);

  execute(order: Order): Observable<string> {
    return this.repository.confirmOrder(order);
  }

}