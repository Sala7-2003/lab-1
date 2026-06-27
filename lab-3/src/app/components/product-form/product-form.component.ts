import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card mt-4 shadow-sm">
      <div class="card-header bg-success text-white">
        <h3>{{ isEditMode() ? 'Edit Product ' + productId() : 'Add New Product' }}</h3>
      </div>
      <div class="card-body">
        <form>
          <div class="mb-3">
            <label class="form-label">Product Title</label>
            <input type="text" class="form-control" placeholder="Enter title">
          </div>
          <div class="mb-3">
            <label class="form-label">Price</label>
            <input type="number" class="form-control" placeholder="Enter price">
          </div>
          <button type="button" class="btn btn-success me-2">Save</button>
          <button type="button" class="btn btn-secondary" routerLink="/products">Cancel</button>
        </form>
      </div>
    </div>
  `
})
export class ProductFormComponent implements OnInit {
  private route = inject(ActivatedRoute);
  isEditMode = signal(false);
  productId = signal<string | null>(null);

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode.set(true);
        this.productId.set(id);
      }
    });
  }
}