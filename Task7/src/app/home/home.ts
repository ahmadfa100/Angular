import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  ps = inject(ProductService);

  products: Product[] = this.ps.getProducts();

  welcomeMessage = 'Welcome to ElectroShop';

  aProducts = this.ps.numberOfAvailableProducts();
  dProducts = this.ps.numberOfDiscountedProducts();
}
