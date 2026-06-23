import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, switchMap, takeUntil } from 'rxjs';
import { StlModel } from '../../../core/models/model.interface';
import { ModelsService } from '../../../core/services/models.service';
import { CartService } from '../../../core/services/cart.service';
import { HeroBannerComponent } from '../../catalog/hero-banner/hero-banner.component';
import { ModelsGridComponent } from '../../catalog/models-grid/models-grid.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [IconComponent, HeroBannerComponent, ModelsGridComponent, RouterLink],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent implements OnInit, OnDestroy {
  private readonly modelsService = inject(ModelsService);
  private readonly cartService = inject(CartService);
  private readonly destroy$ = new Subject<void>();

  models: StlModel[] = [];
  loading = true;

  ngOnInit(): void {
    this.modelsService
      .getModels({ featured: true })
      .pipe(takeUntil(this.destroy$))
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

  onAddToCart(model: StlModel): void {
    this.cartService.add(model);
  }
}
