import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-printer-filter',
  standalone: true,
  templateUrl: './printer-filter.component.html',
})
export class PrinterFilterComponent {
  readonly activePrinter = input('todas');
  readonly layout = input<'horizontal' | 'vertical'>('horizontal');
  readonly printerChange = output<string>();

  readonly options = [
    { id: 'todas', label: 'Todas as Impressoras' },
    { id: 'fdm', label: 'FDM (Filamento)' },
    { id: 'sla', label: 'SLA (Resina)' },
  ];

  readonly activeClass = 'px-3 py-1.5 rounded-lg bg-brand-600 text-white font-medium transition-all';
  readonly inactiveClass = 'px-3 py-1.5 rounded-lg hover:text-white transition-all';
}
