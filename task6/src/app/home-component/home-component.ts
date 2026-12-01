import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home-component',
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {
  productService = inject(ProductService);

  products = this.productService.getProducts().slice(0, 3);
}
