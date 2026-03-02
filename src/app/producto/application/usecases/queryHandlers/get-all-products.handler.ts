import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Product } from "../../../domain/models/product";
import { ProductoRepository } from "../../../domain/repositories/producto.repository";

@Injectable()
export class GetAllProductsHandler {

    constructor(private productRepository: ProductoRepository) { }

    handle(query: ProductoRepository): Observable<Product[]> {
        return this.productRepository.getAllProducts();
    }
}