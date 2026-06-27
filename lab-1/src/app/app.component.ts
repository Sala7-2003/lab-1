import { Component } from '@angular/core';
import { ProductListComponent } from './product-list/product-list.component';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductListComponent, ShoppingCartComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  products = [
    { id: 1, name: 'Wireless Mouse', price: 25, description: 'Ergonomic optical mouse' },
    { id: 2, name: 'Mechanical Keyboard', price: 80, description: 'Clicky blue switches' },
    { id: 3, name: 'HD Monitor', price: 200, description: '27-inch 1080p display' }
  ];

  cart: any[] = [];

  onAddToCart(product: any) {
    const existingItem = this.cart.find(item => item.product.id === product.id);
    if (existingItem) {
      existingItem.count++;
    } else {
      this.cart.push({ product: product, count: 1 });
    }
  }
}