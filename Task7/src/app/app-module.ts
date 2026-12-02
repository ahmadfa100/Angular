import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductsDetails } from './products-details/products-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Notfound } from './notfound/notfound';

@NgModule({
  declarations: [App, Home, Products, Categories, ProductsDetails, SpecialOffers, Notfound],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
