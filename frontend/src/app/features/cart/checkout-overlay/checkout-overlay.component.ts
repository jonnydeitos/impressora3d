import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, effect, inject, OnDestroy } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { UserLibraryService } from '../../../core/services/user-library.service';

@Component({
  selector: 'app-checkout-overlay',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './checkout-overlay.component.html',
})
export class CheckoutOverlayComponent implements OnDestroy {
  readonly cartService = inject(CartService);
  private readonly libraryService = inject(UserLibraryService);
  progress = 0;
  private timeouts: ReturnType<typeof setTimeout>[] = [];
  private processing = false;

  constructor() {
    effect(() => {
      if (this.cartService.checkoutActive() && !this.processing) {
        this.runCheckoutAnimation();
      }
    });
  }

  ngOnDestroy(): void {
    this.timeouts.forEach(clearTimeout);
  }

  private runCheckoutAnimation(): void {
    this.processing = true;
    this.timeouts.forEach(clearTimeout);
    this.timeouts = [];
    this.progress = 0;

    this.timeouts.push(setTimeout(() => (this.progress = 40), 200));
    this.timeouts.push(setTimeout(() => (this.progress = 80), 800));
    this.timeouts.push(
      setTimeout(() => {
        this.progress = 100;
        this.cartService.completeCheckout().subscribe({
          next: (result) => {
            this.libraryService.setLibrary(result.library);
            this.processing = false;
          },
          error: () => {
            this.cartService.cancelCheckout();
            this.processing = false;
          },
        });
      }, 1500)
    );
  }
}
