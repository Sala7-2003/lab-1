import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, CartComponent],
  template: `
    <div class="container mt-4">
      <h1 class="text-center mb-4">Lab 2 Store</h1>
      <div class="row">
        <div class="col-md-8">
          <app-product-list />
        </div>
        <div class="col-md-4">
          <app-cart />
        </div>
      </div>
    </div>
  `
})
export class AppComponent {}