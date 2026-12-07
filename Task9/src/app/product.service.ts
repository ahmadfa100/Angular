import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Customer, Product } from './store.models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  http = inject(HttpClient);
  url = 'https://dummyjson.com';
  categories = ['laptops', 'smartphones', 'tablets', 'mobile-accessories'];
  updatedProducts: Product[] = [];
  deletedIds: number[] = [];

  getProducts() {
    return this.http.get<{ products: Product[] }>(this.url + '/products?limit=0');
  }

  getProductById(id: number) {
    return this.http.get<Product>(this.url + '/products/' + id);
  }

  getProductsByCategory(category: string) {
    return this.http.get<{ products: Product[] }>(this.url + '/products/category/' + category);
  }

  updateProduct(product: Product) {
    return this.http.put<Product>(this.url + '/products/' + product.id, {
      title: product.title,
      description: product.description,
      price: product.price,
      brand: product.brand,
      category: product.category,
      stock: product.stock,
      discountPercentage: product.discountPercentage,
      thumbnail: product.thumbnail,
    });
  }

  deleteProduct(id: number) {
    return this.http.delete<Product>(this.url + '/products/' + id);
  }

  getCurrentProduct(product: Product) {
    return this.updatedProducts.find((item) => item.id === product.id) || product;
  }

  getCurrentProducts(products: Product[]) {
    const list = products.map((product) => this.getCurrentProduct(product));

    for (const product of this.updatedProducts) {
      if (!list.some((item) => item.id === product.id)) {
        list.push(product);
      }
    }

    return list.filter((product) => !this.deletedIds.includes(product.id));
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
