import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
  productService = inject(ProductService);

  products: Product[] = this.productService.getDiscountedProducts();
}
