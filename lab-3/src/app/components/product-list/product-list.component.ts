import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgClass, NgStyle, CurrencyPipe , SlicePipe } from '@angular/common';
import { HighlightDirective } from '../../directives/highlight.directive';
import { DiscountPipe } from '../../pipes/discount.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, NgClass, NgStyle, CurrencyPipe, HighlightDirective, DiscountPipe , SlicePipe],
  
  template: `
    <h2>Product Listing</h2>
    <div class="row row-cols-1 row-cols-md-3 g-4 mt-2">
      @for (prod of products(); track prod.id) {
        <div class="col">
          <div class="card h-100 shadow-sm" [attr.data-product-id]="prod.id" appHighlight>
            <div class="card-body">
              <h5 class="card-title">{{ prod.title | slice:0:30 }}...</h5>
              
              <p class="card-text" 
                 [ngClass]="{'text-danger fw-bold': prod.price > 100, 'text-success': prod.price <= 100}"
                 [ngStyle]="{'font-size': prod.price > 100 ? '1.2rem' : '1rem'}">
                Original: {{ prod.price | currency }}
              </p>

              <p class="text-primary fw-bold">
                With 20% Discount: {{ prod.price | discount:20 | currency }}
              </p>

            </div>
            <div class="card-footer bg-white border-top-0 d-flex justify-content-between">
              <button class="btn btn-outline-info btn-sm" [routerLink]="['/products', prod.id]">Details</button>
              <button class="btn btn-outline-warning btn-sm" [routerLink]="['/products', prod.id, 'edit']">Edit</button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class ProductListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  products = signal<any[]>([]);

  ngOnInit() {
    this.route.data.subscribe(data => {
      this.products.set(data['resolvedProducts']);
    });
  }
}