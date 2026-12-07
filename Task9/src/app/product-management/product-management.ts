import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ProductService } from '../product.service';
import { Product } from '../store.models';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
})
export class ProductManagement {
  productService = inject(ProductService);
  changeDetector = inject(ChangeDetectorRef);

  products: Product[] = [];
  selectedProduct?: Product;
  loading = true;
  message = '';

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        const electronics = data.products.filter((product) =>
          this.productService.categories.includes(product.category),
        );
        this.products = this.productService.getCurrentProducts(electronics);
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.message = 'Could not load products.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  editProduct(id: number) {
    this.message = '';
    this.loading = true;

    this.productService.getProductById(id).subscribe({
      next: (product) => {
        this.selectedProduct = { ...this.productService.getCurrentProduct(product) };
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.message = 'Could not load this product.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  updateProduct(product: Product) {
    if (this.loading) {
      return;
    }

    this.message = '';
    this.loading = true;

    this.productService.updateProduct(product).subscribe({
      next: (updatedProduct) => {
        this.productService.updatedProducts = this.productService.updatedProducts.filter(
          (item) => item.id !== updatedProduct.id,
        );
        this.productService.updatedProducts.push(updatedProduct);
        this.products = this.productService.getCurrentProducts(this.products);
        this.selectedProduct = undefined;
        this.message = 'Product updated successfully.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.message = 'Could not update the product.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }

  deleteProduct(product: Product) {
    if (!window.confirm('Delete ' + product.title + '?')) {
      return;
    }

    this.message = '';
    this.loading = true;

    this.productService.deleteProduct(product.id).subscribe({
      next: (deletedProduct) => {
        this.productService.deletedIds.push(deletedProduct.id);
        this.products = this.products.filter((item) => item.id !== deletedProduct.id);
        this.message = 'Product deleted successfully.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
      error: () => {
        this.message = 'Could not delete the product.';
        this.loading = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
