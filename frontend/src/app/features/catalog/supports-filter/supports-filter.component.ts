import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-supports-filter',
  standalone: true,
  templateUrl: './supports-filter.component.html',
})
export class SupportsFilterComponent {
  readonly activeSupports = input('todas');
  readonly layout = input<'horizontal' | 'vertical'>('horizontal');
  readonly supportsChange = output<string>();

  readonly options = [
    { id: 'todas', label: 'Todos' },
    { id: 'sem', label: 'Sem suportes' },
    { id: 'requer', label: 'Requer suporte' },
  ];

  readonly activeClass =
    'px-3 py-2 rounded-lg bg-brand-600 text-white text-xs font-medium transition-all';
  readonly inactiveClass =
    'px-3 py-2 rounded-lg text-slate-400 hover:text-white text-xs font-medium transition-all';
}
