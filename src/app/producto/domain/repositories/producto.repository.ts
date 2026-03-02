import { Observable } from "rxjs";
import { Product } from "../models/product";

export abstract class ProductoRepository {
    abstract getAllProducts(): Observable<Product[]>;
}