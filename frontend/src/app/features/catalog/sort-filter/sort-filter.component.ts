import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-sort-filter',
  standalone: true,
  templateUrl: './sort-filter.component.html',
})
export class SortFilterComponent {
  readonly activeSort = input('relevance');
  readonly sortChange = output<string>();

  readonly options = [
    { id: 'relevance', label: 'Relevância' },
    { id: 'downloads', label: 'Mais baixados' },
    { id: 'rating', label: 'Melhor avaliados' },
    { id: 'price-asc', label: 'Menor preço' },
    { id: 'price-desc', label: 'Maior preço' },
  ];
}
