import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
})
export class Checkout {
  cart = inject(CartService);
  productService = inject(ProductService);
  router = inject(Router);
  changeDetector = inject(ChangeDetectorRef);

  customer = { name: '', email: '', phone: '', address: '' };
  error = '';

  placeOrder() {
    if (this.cart.sending || this.cart.items.length === 0) {
      return;
    }

    const customer = { ...this.customer };
    const items = this.cart.items;
    const total = this.cart.getTotal();
    const products = items.map((item) => ({
      id: item.product.id,
      quantity: item.quantity,
    }));

    this.error = '';
    this.cart.sending = true;
    this.productService.placeOrder(customer, products, total).subscribe({
      next: (data) => {
        this.cart.order = { id: data.id, customer, items, total };
        this.cart.items = [];
        this.cart.sending = false;
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.error = 'Could not place the order.';
        this.cart.sending = false;
        this.changeDetector.markForCheck();
      },
    });
  }
}
