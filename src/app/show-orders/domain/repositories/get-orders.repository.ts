import { Observable } from "rxjs";
import { Order } from "../../../shipping-payment/domain/models/order";

export abstract class GetOrdersRepository {
    abstract getOrdersByUserId(usuarioId: number): Observable<Order[]>;
}