import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ToastContainerComponent } from './shared/toast-container/toast-container.component';
import { CartDrawerComponent } from './features/cart/cart-drawer/cart-drawer.component';
import { CheckoutOverlayComponent } from './features/cart/checkout-overlay/checkout-overlay.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ToastContainerComponent,
    CartDrawerComponent,
    CheckoutOverlayComponent,
  ],
  template: `
    <div class="flex flex-col min-h-screen">
      <app-toast-container />
      <app-header />
      <main class="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <router-outlet />
      </main>
      <app-footer />
      <app-cart-drawer />
      <app-checkout-overlay />
    </div>
  `,
})
export class AppComponent {}
