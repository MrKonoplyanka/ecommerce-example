import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductoRepository } from '../../../../domain/repositories/producto.repository';
import { Product } from '../../../../domain/models/product';
import { Router } from '@angular/router';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { CartStore } from '../../services/cart.store';

@Component({
  selector: 'app-catalog-page',
  imports: [ProductCardComponent],
  templateUrl: './catalog-page.html',
  styleUrl: './catalog-page.css',
})
export class CatalogPage {

  private productRepo = inject(ProductoRepository);
  private router = inject(Router);
  cart = inject(CartStore);
  loading = signal(true);
  error = signal<string | null>(null);
  private productsSource$ = this.productRepo.getAllProducts().pipe(
    map((p): Product[] => p ?? []),
    tap(() => this.error.set(null)),
    catchError(() => {
      this.error.set('No se pudieron cargar los productos');
      return of([] as Product[]);
    }),
    finalize(() => this.loading.set(false))
  );

  products = toSignal(this.productsSource$, { initialValue: [] as Product[] });

  hasProducts = computed(() => this.products().length > 0);
  page = signal(1);        // 1-based para UI
  pageSize = signal(12);

  total = computed(() => this.products().length);

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize()))
  );

  pagedProducts = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.products().slice(start, start + this.pageSize());
  });

  constructor() {
    this.updatePageSize();

    window.addEventListener('resize', () => {
      this.updatePageSize();
    });
  }

  private updatePageSize() {
    const width = window.innerWidth;

    if (width < 640) {
      this.pageSize.set(6);
    } else if (width < 1024) {
      this.pageSize.set(8);
    } else {
      this.pageSize.set(12);
    }
  }

  next(): void {
    this.page.update(p => Math.min(p + 1, this.totalPages()));
  }

  prev(): void {
    this.page.update(p => Math.max(p - 1, 1));
  }

  goTo(p: number): void {
    this.page.set(Math.min(Math.max(p, 1), this.totalPages()));
  }

}
