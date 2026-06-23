import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, input } from '@angular/core';
import { StlModel } from '../../../core/models/model.interface';

@Component({
  selector: 'app-print-recommendations',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './print-recommendations.component.html',
})
export class PrintRecommendationsComponent {
  readonly model = input<StlModel | null>(null);
}
