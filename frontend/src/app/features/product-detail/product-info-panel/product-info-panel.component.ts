import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { StlModel } from '../../../core/models/model.interface';

@Component({
  selector: 'app-product-info-panel',
  standalone: true,
  imports: [IconComponent, DecimalPipe],
  templateUrl: './product-info-panel.component.html',
})
export class ProductInfoPanelComponent {
  readonly model = input<StlModel | null>(null);
  readonly addToCart = output<void>();
  readonly buyNow = output<void>();
  readonly stars = [1, 2, 3, 4, 5];
}
