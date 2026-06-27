import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RepeatDirective } from '../../directives/repeat.directive';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, RepeatDirective],
  template: `
    <div class="card shadow-sm mt-4">
      <div class="card-header bg-primary text-white">
        <h3>Product Details: ID {{ productId() }}</h3>
      </div>
      <div class="card-body">
        <p>This is where the full product details would be fetched and displayed.</p>
        
        <hr>
        <h5>Custom Structural Directive (*appRepeat)</h5>
        <p class="text-muted">Repeating a star icon 5 times for a fake rating:</p>
        <div class="text-warning fs-4">
          <span *appRepeat="5">★</span>
        </div>
        
        <button class="btn btn-secondary mt-4" routerLink="/products">Back to List</button>
      </div>
    </div>
  `
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  productId = signal<string | null>(null);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.productId.set(params.get('id'));
    });
  }
}