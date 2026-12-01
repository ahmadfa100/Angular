import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { Product } from '../models/product.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-add-product-component',
  styleUrl: './add-product-component.css',
  templateUrl: './add-product-component.html',
})
export class AddProductComponent {

  ps = inject(ProductService);
  router = inject(Router);

  product: Product = {
    id: 0,
    productName: '',
    description: '',
    price: 0,
    category: 1,
    image: '',
    isAvailable: true,
    discount: 0
  };

  addProduct(product: Product) {

    let maxId = 0;

    for (let p of this.ps.getProducts()) {
      if (p.id > maxId) {
        maxId = p.id;
      }
    }

    product.id = maxId + 1;

    this.ps.addProduct(product);

    this.router.navigate(['/products']);
  }
}
