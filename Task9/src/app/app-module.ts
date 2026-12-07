import { provideHttpClient } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import { App } from './app';
import { CartPage } from './cart/cart';
import { Catalog } from './catalog/catalog';
import { Checkout } from './checkout/checkout';
import { Confirmation } from './confirmation/confirmation';
import { ProductDetails } from './product-details/product-details';
import { ProductManagement } from './product-management/product-management';

const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Catalog, data: { title: 'Products' } },
  { path: 'products/:id', component: ProductDetails },
  { path: 'categories', component: Catalog, data: { title: 'Categories' } },
  { path: 'special-offers', component: Catalog, data: { title: 'Special Offers' } },
  { path: 'cart', component: CartPage },
  { path: 'checkout', component: Checkout },
  { path: 'order-confirmation', component: Confirmation },
  { path: 'product-management', component: ProductManagement },
  { path: '**', redirectTo: 'products' },
];

@NgModule({
  declarations: [App, CartPage, Catalog, Checkout, Confirmation, ProductDetails, ProductManagement],
  imports: [BrowserModule, FormsModule, RouterModule.forRoot(routes)],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
