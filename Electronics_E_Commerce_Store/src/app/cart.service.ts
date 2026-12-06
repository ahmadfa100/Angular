import { Injectable } from '@angular/core';
import { CartItem, Order, Product, salePrice } from './store.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  items: CartItem[] = [];
  order?: Order;
  sending = false;
  price = salePrice;

  addProduct(product: Product) {
    const item = this.items.find((item) => item.product.id === product.id);

    if (item) {
      if (product.stock === undefined || item.quantity < product.stock) {
        item.quantity++;
      }
    } else if (product.stock !== 0) {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeProduct(item: CartItem) {
    this.items = this.items.filter((cartItem) => cartItem !== item);
  }

  getTotal() {
    let total = 0;
    for (const item of this.items) {
      total += this.price(item.product) * item.quantity;
    }
    return Number(total.toFixed(2));
  }
}
