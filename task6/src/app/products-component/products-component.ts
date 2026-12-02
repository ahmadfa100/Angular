import { Component, inject } from '@angular/core';
import { ProductService } from '../Services/product.service';
import { UpperCasePipe, TitleCasePipe , SlicePipe, CurrencyPipe, PercentPipe, DecimalPipe} from '@angular/common';
@Component({
  imports: [],
  selector: 'app-products-component',
  styleUrl: './products-component.css',
  templateUrl: './products-component.html',
})
export class ProductsComponent {
  productService = inject(ProductService);

  products = this.productService.getProducts();

  ngOnInit() {
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }
}
