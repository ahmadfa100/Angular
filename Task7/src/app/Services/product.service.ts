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
    {
      id: 9,
      productName: 'Gaming Keyboard',
      description: 'Mechanical RGB gaming keyboard',
      price: 85,
      category: 5,
      image: '/products/Keyboard.png',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 10,
      productName: 'Gaming Headset',
      description: 'Gaming headset with microphone',
      price: 120,
      category: 5,
      image: '/products/Headphones.png',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 11,
      productName: 'Microwave',
      description: 'Digital microwave oven',
      price: 150,
      category: 6,
      image: '/products/Microwave.png',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 12,
      productName: 'Vacuum Cleaner',
      description: 'Powerful vacuum cleaner',
      price: 200,
      category: 6,
      image: '/products/VacuumCleaner.png',
      isAvailable: false,
      discount: 10,
    },
  ];

  categories = [
    { id: 1, name: 'Laptops' },
    { id: 2, name: 'Smartphones' },
    { id: 3, name: 'Accessories' },
    { id: 4, name: 'Tablets' },
    { id: 5, name: 'Gaming' },
    { id: 6, name: 'Home Appliances' },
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

  numberOfAvailableProducts() {
    let c = 0;
    this.products.forEach((element) => {
      if (element.isAvailable) {
        c++;
      }
    });
    return c;
  }

  getCategories() {
    return this.categories;
  }

  getCategoryName(id: number) {
    let category = this.categories.find((element) => element.id === id);

    if (category) {
      return category.name;
    }

    return '';
  }

  getDiscountedProducts() {
    return this.products.filter((element) => element.discount > 0);
  }
  getProductsByCategory(id: number) {
    return this.products.filter((element) => element.category === id);
  }

  numberOfDiscountedProducts() {
    let c = 0;
    this.products.forEach((element) => {
      if (element.discount > 0) {
        c++;
      }
    });
    return c;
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
