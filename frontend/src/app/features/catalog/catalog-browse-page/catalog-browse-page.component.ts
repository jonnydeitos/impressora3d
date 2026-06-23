import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, combineLatest, switchMap, takeUntil } from 'rxjs';
import { StlModel } from '../../../core/models/model.interface';
import { ModelsService } from '../../../core/services/models.service';
import { CartService } from '../../../core/services/cart.service';
import { SearchService } from '../../../core/services/search.service';
import { CategoryFiltersComponent } from '../category-filters/category-filters.component';
import { PrinterFilterComponent } from '../printer-filter/printer-filter.component';
import { SupportsFilterComponent } from '../supports-filter/supports-filter.component';
import { SortFilterComponent } from '../sort-filter/sort-filter.component';
import { ModelsGridComponent } from '../models-grid/models-grid.component';

interface CatalogFilters {
  category: string;
  printer: string;
  search: string;
  sort: string;
  supports: string;
}

@Component({
  selector: 'app-catalog-browse-page',
  standalone: true,
  imports: [
    IconComponent,
    CategoryFiltersComponent,
    PrinterFilterComponent,
    SupportsFilterComponent,
    SortFilterComponent,
    ModelsGridComponent,
  ],
  templateUrl: './catalog-browse-page.component.html',
})
export class CatalogBrowsePageComponent implements OnInit, OnDestroy {
  private readonly modelsService = inject(ModelsService);
  private readonly cartService = inject(CartService);
  private readonly searchService = inject(SearchService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroy$ = new Subject<void>();

  models: StlModel[] = [];
  loading = true;
  filters: CatalogFilters = {
    category: 'todos',
    printer: 'todas',
    search: '',
    sort: 'relevance',
    supports: 'todas',
  };

  get filterStatusVisible(): boolean {
    return (
      this.filters.search !== '' ||
      this.filters.category !== 'todos' ||
      this.filters.printer !== 'todas' ||
      this.filters.supports !== 'todas'
    );
  }

  get filterTag(): string {
    let tag = `"${this.filters.search || 'Todos'}"`;
    if (this.filters.category !== 'todos') tag += ` em ${this.filters.category.toUpperCase()}`;
    if (this.filters.printer !== 'todas') tag += ` [${this.filters.printer.toUpperCase()}]`;
    if (this.filters.supports !== 'todas') tag += ` [${this.filters.supports}]`;
    return tag;
  }

  get activeFilterCount(): number {
    let count = 0;
    if (this.filters.category !== 'todos') count++;
    if (this.filters.printer !== 'todas') count++;
    if (this.filters.supports !== 'todas') count++;
    if (this.filters.search) count++;
    return count;
  }

  ngOnInit(): void {
    combineLatest([this.route.queryParams, this.searchService.search$])
      .pipe(
        takeUntil(this.destroy$),
        switchMap(([params, search]) => {
          this.loading = true;
          this.filters = {
            category: (params['category'] as string) || 'todos',
            printer: (params['printer'] as string) || 'todas',
            search: search || (params['search'] as string) || '',
            sort: (params['sort'] as string) || 'relevance',
            supports: (params['supports'] as string) || 'todas',
          };
          return this.modelsService.getModels({
            category: this.filters.category,
            printer: this.filters.printer,
            search: this.filters.search,
            sort: this.filters.sort === 'relevance' ? undefined : this.filters.sort,
            supports: this.filters.supports === 'todas' ? undefined : this.filters.supports,
          });
        })
      )
      .subscribe({
        next: (models) => {
          this.models = models;
          this.loading = false;
        },
        error: () => {
          this.models = [];
          this.loading = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateQueryParam(key: string, value: string | null): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { [key]: value },
      queryParamsHandling: 'merge',
    });
  }

  setCategory(category: string): void {
    this.updateQueryParam('category', category === 'todos' ? null : category);
  }

  setPrinter(printer: string): void {
    this.updateQueryParam('printer', printer === 'todas' ? null : printer);
  }

  setSort(sort: string): void {
    this.updateQueryParam('sort', sort === 'relevance' ? null : sort);
  }

  setSupports(supports: string): void {
    this.updateQueryParam('supports', supports === 'todas' ? null : supports);
  }

  resetFilters(): void {
    this.searchService.setSearch('');
    this.router.navigate(['/catalog']);
  }

  onAddToCart(model: StlModel): void {
    this.cartService.add(model);
  }
}
