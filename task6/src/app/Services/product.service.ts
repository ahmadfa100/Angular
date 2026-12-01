import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  products: Product[] = [
    {
      id: 1,
      productName: 'MacBook Pro',
      description: 'Apple MacBook Pro with M3 chip and 16GB RAM',
      price: 1499,
      category: 1,
      image: '/products/Laptop.png',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 2,
      productName: 'iPhone 16',
      description: 'Apple smartphone with 128GB storage',
      price: 799,
      category: 2,
      image: '/products/SmartPhone.png',
      isAvailable: true,
      discount: 5,
    },
    {
      id: 3,
      productName: 'Samsung Galaxy S24',
      description: 'Samsung smartphone with AMOLED display',
      price: 699,
      category: 2,
      image: '/products/SmartPhone.png',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 4,
      productName: 'Dell XPS 15',
      description: 'High-performance laptop with 16GB RAM',
      price: 1199,
      category: 1,
      image: '/products/Laptop.png',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 5,
      productName: 'AirPods Pro',
      description: 'Wireless earbuds with noise cancellation',
      price: 249,
      category: 3,
      image: '/products/Headphones.png',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 6,
      productName: 'Logitech MX Master 3S',
      description: 'Wireless ergonomic mouse',
      price: 99,
      category: 3,
      image: '/products/GamingMouse.png',
      isAvailable: false,
      discount: 10,
    },
    {
      id: 7,
      productName: 'iPad Air',
      description: 'Apple tablet with 128GB storage',
      price: 599,
      category: 4,
      image: '/products/Tablet.png',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 8,
      productName: 'Samsung Galaxy Tab S9',
      description: 'Android tablet with AMOLED display',
      price: 649,
      category: 4,
      image: '/products/Tablet.png',
      isAvailable: false,
      discount: 0,
    },
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find((element) => element.id === id);
  }

  addProduct(product: Product) {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product) {
    let index = this.products.findIndex((element) => element.id === id);

    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number) {
    this.products = this.products.filter((element) => element.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount() {
    let total = this.products.length;
    let available = 0;

    for (let product of this.products) {
      if (product.isAvailable) {
        available++;
      }
    }

    return of({
      total: total,
      available: available,
    });
  }
}
