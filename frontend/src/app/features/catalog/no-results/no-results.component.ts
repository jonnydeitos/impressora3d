import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-no-results',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './no-results.component.html',
})
export class NoResultsComponent {
  readonly resetFilters = output<void>();
}
