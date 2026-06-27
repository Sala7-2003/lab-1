import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="card shadow">
      <div class="card-header bg-dark text-white">
        <h4>Shopping Cart</h4>
      </div>
      <ul class="list-group list-group-flush">
        @for (item of cartService.cartItems(); track item.product.id) {
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <h6 class="mb-0">{{ item.product.title }}</h6>
              <small class="text-muted">
                Price: {{ item.product.price | currency }} | 
                Count: <strong>{{ item.quantity }}</strong>
              </small>
            </div>
            <span class="badge bg-primary rounded-pill fs-6">
              {{ (item.product.price * item.quantity) | currency }}
            </span>
          </li>
        } @empty {
          <li class="list-group-item text-center">Your cart is empty.</li>
        }
      </ul>
      <div class="card-footer text-end">
        <h5 class="mb-0">Grand Total: <span class="text-danger">{{ cartService.grandTotal() | currency }}</span></h5>
      </div>
    </div>
  `
})
export class CartComponent {
  cartService = inject(CartService);
}