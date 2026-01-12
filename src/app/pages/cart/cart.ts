import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductCart } from '../../components/product-cart/product-cart';

@Component({
  selector: 'app-cart',
  imports: [RouterModule, ProductCart],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  
}
