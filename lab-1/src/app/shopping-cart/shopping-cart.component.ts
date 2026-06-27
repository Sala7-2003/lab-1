import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, FormsModule], // ضفناهم هنا
  templateUrl: './shopping-cart.component.html'
})
export class ShoppingCartComponent {
  @Input() cartItems: any[] = [];
  
  discountRate: number = 0.15; 
  get totalBeforeDiscount(): number {
    return this.cartItems.reduce((acc, item) => acc + (item.product.price * item.count), 0);
  }

  get totalAfterDiscount(): number {
    return this.totalBeforeDiscount * (1 - this.discountRate);
  }
}