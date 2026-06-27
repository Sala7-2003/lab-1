import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="card h-100 shadow-sm">
      <img [src]="product().image" class="card-img-top" alt="product image" style="height: 200px; object-fit: contain;">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">{{ product().title }}</h5>
        <p class="card-text fw-bold text-success">{{ product().price | currency }}</p>
        <button class="btn btn-primary mt-auto" (click)="onAddToCart()">Add to Cart</button>
      </div>
    </div>
  `
})
export class ProductItemComponent {
  product = input.required<Product>();
  
  add = output<Product>();

  onAddToCart() {
    this.add.emit(this.product());
  }
}