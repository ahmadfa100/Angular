import { Routes } from '@angular/router';
import { ProductsComponent } from './products-component/products-component';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { HomeComponent } from './home-component/home-component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'products',
    component: ProductsComponent,
  },
  {
    path: 'product-details/:id',
    component: ProductDetailsComponent,
  },
];
