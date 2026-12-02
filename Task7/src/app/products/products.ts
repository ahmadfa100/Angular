import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  productService = inject(ProductService);

  products: Product[] = this.productService.getProducts();
}
