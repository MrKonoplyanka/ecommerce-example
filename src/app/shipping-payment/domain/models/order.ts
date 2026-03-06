import { Usuario } from "../../../auth/domain/models/usuario";
import { OrderItem } from "./order-item";

export interface Order {
  id?: number;
  usuario?: Usuario;
  shippingFullName: string;
  shippingAddress: string;
  shippingCity: string;
  shippingPostalCode: string;
  items: OrderItem[];
}