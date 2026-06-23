import { IconComponent } from '../../../shared/icon/icon.component';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { StlModel } from '../../../core/models/model.interface';

@Component({
  selector: 'app-model-card',
  standalone: true,
  imports: [IconComponent, RouterLink, DecimalPipe],
  templateUrl: './model-card.component.html',
})
export class ModelCardComponent {
  readonly model = input.required<StlModel>();
  readonly addToCart = output<StlModel>();

  readonly printerColorClass = computed(() =>
    this.model().printer.includes('SLA')
      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
      : 'text-teal-400 bg-teal-500/10 border-teal-500/20'
  );

  private static readonly fallbackImage =
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80';

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img.src !== ModelCardComponent.fallbackImage) {
      img.src = ModelCardComponent.fallbackImage;
    }
  }
}
