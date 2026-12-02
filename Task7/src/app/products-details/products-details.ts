import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../Services/product.service';
@Component({
  selector: 'app-products-details',
  standalone: false,
  styleUrl: './products-details.css',
  templateUrl: './products-details.html',
})
export class ProductsDetails {
  ps = inject(ProductService);

  route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));

  product = this.ps.getProductById(this.id);

  calculateFinalPrice(price: number, discount: number) {
    return price - (price * discount) / 100;
  }
}
