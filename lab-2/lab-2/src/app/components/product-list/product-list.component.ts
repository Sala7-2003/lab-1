import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductItemComponent } from '../product-item/product-item.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  template: `
    <div class="row row-cols-1 row-cols-md-3 g-4 mb-5">
      @for (prod of products(); track prod.id) {
        <div class="col">
          <app-product-item 
            [product]="prod" 
            (add)="handleAddToCart($event)" />
        </div>
      }
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  
  products = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products.set(data);
    });
  }

  handleAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}

