import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';
import { Product } from '../store.models';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
})
export class ProductDetails {
  productService = inject(ProductService);
  cart = inject(CartService);
  route = inject(ActivatedRoute);
  changeDetector = inject(ChangeDetectorRef);

  product?: Product;
  error = '';

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productService.deletedIds.includes(id)) {
      this.error = 'This product was deleted.';
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.product = this.productService.getCurrentProduct(product);
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.error = 'Could not load this product.';
        this.changeDetector.markForCheck();
      },
    });
  }
}
