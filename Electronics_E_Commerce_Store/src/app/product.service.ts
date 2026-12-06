import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Customer, Product } from './store.models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  http = inject(HttpClient);
  url = 'https://dummyjson.com';
  categories = ['laptops', 'smartphones', 'tablets', 'mobile-accessories'];

  getProducts() {
    return this.http.get<{ products: Product[] }>(this.url + '/products?limit=0');
  }

  getProductById(id: number) {
    return this.http.get<Product>(this.url + '/products/' + id);
  }

  getProductsByCategory(category: string) {
    return this.http.get<{ products: Product[] }>(this.url + '/products/category/' + category);
  }

  placeOrder(customer: Customer, products: { id: number; quantity: number }[], totalPrice: number) {
    return this.http.post<{ id: number }>(this.url + '/carts/add', {
      userId: 1,
      customer,
      products,
      totalPrice,
    });
  }
}
