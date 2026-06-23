import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-category-filters',
  standalone: true,
  templateUrl: './category-filters.component.html',
})
export class CategoryFiltersComponent {
  readonly activeCategory = input('todos');
  readonly layout = input<'horizontal' | 'vertical'>('horizontal');
  readonly categoryChange = output<string>();

  readonly categories = [
    { id: 'todos', label: '🚀 Todos os Modelos' },
    { id: 'figures', label: '🧙 Miniaturas & Action Figures' },
    { id: 'cosplay', label: '🛡️ Cosplay & Props' },
    { id: 'functional', label: '🔧 Organizadores & Utilitários' },
    { id: 'articulated', label: '🦖 Articulados & Brinquedos' },
  ];

  readonly activeClass =
    'px-5 py-2.5 bg-brand-600 text-white text-xs font-semibold rounded-xl transition-all border border-transparent whitespace-nowrap';
  readonly inactiveClass =
    'px-5 py-2.5 bg-darkCard hover:bg-darkBorder text-slate-300 text-xs font-semibold rounded-xl transition-all border border-darkBorder whitespace-nowrap';
}
