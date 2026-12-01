import { Component , inject} from '@angular/core';
import { ProductService } from '../Services/product.service';
import { ActivatedRoute } from '@angular/router';


@Component({
  imports: [],
  selector: 'app-product-details-component',
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent {
   productService=  inject(ProductService)
   route=  inject(ActivatedRoute)

    productId = Number(this.route.snapshot.paramMap.get('id'));

    product = this.productService.getProductById(this.productId)


}
