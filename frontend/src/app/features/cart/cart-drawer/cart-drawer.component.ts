import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-cart-drawer',
  standalone: true,
  imports: [IconComponent, DecimalPipe],
  templateUrl: './cart-drawer.component.html',
})
export class CartDrawerComponent {
  readonly cartService = inject(CartService);
}
