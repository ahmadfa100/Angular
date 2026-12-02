import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  ps = inject(ProductService);

  categories = this.ps.getCategories();

  selectedCategory = 1;

  products = this.ps.getProductsByCategory(this.selectedCategory);

  changeCategory(id: number) {
    this.selectedCategory = id;
    this.products = this.ps.getProductsByCategory(id);
  }

  hasAvailableProducts() {
    return this.products.some((element) => element.isAvailable);
  }
}
