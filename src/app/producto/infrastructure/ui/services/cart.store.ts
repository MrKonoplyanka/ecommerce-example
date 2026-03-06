import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../../../domain/models/product';

export interface CartItem {
  product: Product;
  qty: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartStore {
  private _items = signal<CartItem[]>([]);
  items = computed(() => this._items());

  count = computed(() => this._items().reduce((acc, it) => acc + it.qty, 0));
  total = computed(() =>
    this._items().reduce((acc, it) => acc + (it.product.precio.value * it.qty), 0)
  );

  add(product: Product): void {
    this._items.update(items => {
      const idx = items.findIndex(i => i.product.id === product.id);
      if (idx >= 0) {
        const copy = [...items];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...items, { product, qty: 1 }];
    });
  }

  inc(productId: string | number): void {
    this._items.update(items =>
      items.map(i => i.product.id === productId ? { ...i, qty: i.qty + 1 } : i)
    );
  }

  dec(productId: string | number): void {
    this._items.update(items =>
      items
        .map(i => i.product.id === productId ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0)
    );
  }

  remove(productId: string | number): void {
    this._items.update(items => items.filter(i => i.product.id !== productId));
  }

  clear(): void {
    this._items.set([]);
  }
}
