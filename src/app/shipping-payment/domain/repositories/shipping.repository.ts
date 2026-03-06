import { Observable } from "rxjs";
import { Order } from "../models/order";

export abstract class ShippingRepository {
    abstract confirmOrder(order: Order): Observable<string>;
    abstract getOrderById(orderId: string): Observable<Order>;
}