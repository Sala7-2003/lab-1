import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {
  @Input() products: any[] = []; 
  @Output() productAdded = new EventEmitter<any>();

  addToCart(product: any) {
    this.productAdded.emit(product);
  }
}