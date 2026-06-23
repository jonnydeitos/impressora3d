import { Injectable, signal } from '@angular/core';
import { ToastMessage, ToastType } from '../models/model.interface';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 0;
  private readonly toastsSignal = signal<ToastMessage[]>([]);

  readonly toasts = this.toastsSignal.asReadonly();

  show(message: string, type: ToastType = 'info'): void {
    const id = ++this.nextId;
    this.toastsSignal.update((toasts) => [...toasts, { id, message, type }]);
    setTimeout(() => this.dismiss(id), 3000);
  }

  dismiss(id: number): void {
    this.toastsSignal.update((toasts) => toasts.filter((t) => t.id !== id));
  }
}
