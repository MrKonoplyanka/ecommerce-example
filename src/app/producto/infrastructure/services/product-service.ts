import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ApiError } from '../../../core/infrastructure/http/api-error-interceptor';
import { Product } from '../../domain/models/product';
import { ProductoRepository } from '../../domain/repositories/producto.repository';

@Injectable({
    providedIn: 'root',
})
export class ProductService implements ProductoRepository {

    private readonly BASE_URL = 'http://localhost:8080/';

    constructor(private httpClient: HttpClient) { }
    getAllProducts(): Observable<Product[]> {
        return this.httpClient.get<Product[]>(`${this.BASE_URL}products`).pipe(
            catchError((err: ApiError) => {
                return throwError(() => new Error(err.message));
            })
        );
    }

}
