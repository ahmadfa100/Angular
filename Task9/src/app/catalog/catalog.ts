import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';
import { Product } from '../store.models';

@Component({
  selector: 'app-catalog',
  standalone: false,
  templateUrl: './catalog.html',
})
export class Catalog {
  productService = inject(ProductService);
  cart = inject(CartService);
  route = inject(ActivatedRoute);
  changeDetector = inject(ChangeDetectorRef);

  title = this.route.snapshot.data['title'];
  products: Product[] = [];
  loading = false;
  error = '';

  ngOnInit() {
    if (this.title === 'Categories') {
      this.loadProducts(this.productService.categories[0]);
    } else {
      this.loadProducts();
    }
  }

  loadProducts(category = '') {
    this.loading = true;
    this.error = '';

    let request = this.productService.getProducts();
    if (category) {
      request = this.productService.getProductsByCategory(category);
    }

    request.subscribe({
      next: (data) => {
        this.products = this.productService.getCurrentProducts(data.products).filter((product) => {
          if (category) {
            return product.category === category;
          }
          return this.productService.categories.includes(product.category);
        });
        if (this.title === 'Special Offers') {
          this.products = this.products.filter((product) => product.discountPercentage);
        }
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.error = 'Could not load products.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
