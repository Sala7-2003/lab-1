import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router, Event, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4 px-3">
      <a class="navbar-brand" routerLink="/products">Store Admin</a>
      <div class="navbar-nav">
        <a class="nav-link" routerLink="/products">Product List</a>
        <a class="nav-link" routerLink="/products/new">Add Product</a>
      </div>
    </nav>

    <div class="container">
      @if (isLoading()) {
        <div class="d-flex flex-column align-items-center justify-content-center my-5">
          <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <h5 class="mt-3 text-muted">Resolving Data...</h5>
        </div>
      }

      <div [style.display]="isLoading() ? 'none' : 'block'">
        <router-outlet />
      </div>
    </div>
  `
})
export class AppComponent {
  private router = inject(Router);
  isLoading = signal(false);

  constructor() {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationStart) {
        this.isLoading.set(true);
      }
      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        this.isLoading.set(false);
      }
    });
  }
}