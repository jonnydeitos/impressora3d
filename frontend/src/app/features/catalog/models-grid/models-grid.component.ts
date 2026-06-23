import { Component, input, output } from '@angular/core';
import { StlModel } from '../../../core/models/model.interface';
import { ModelCardComponent } from '../model-card/model-card.component';
import { NoResultsComponent } from '../no-results/no-results.component';

@Component({
  selector: 'app-models-grid',
  standalone: true,
  imports: [ModelCardComponent, NoResultsComponent],
  templateUrl: './models-grid.component.html',
})
export class ModelsGridComponent {
  readonly models = input<StlModel[]>([]);
  readonly columns = input<'default' | 'catalog'>('default');
  readonly addToCart = output<StlModel>();
  readonly resetFilters = output<void>();

  get gridClass(): string {
    return this.columns() === 'catalog'
      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';
  }
}
