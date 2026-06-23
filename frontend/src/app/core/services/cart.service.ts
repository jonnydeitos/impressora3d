import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { DownloadedModel, StlModel } from '../models/model.interface';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  private readonly itemsSignal = signal<StlModel[]>([]);
  private readonly drawerOpenSignal = signal(false);
  private readonly checkoutActiveSignal = signal(false);

  readonly items = this.itemsSignal.asReadonly();
  readonly drawerOpen = this.drawerOpenSignal.asReadonly();
  readonly checkoutActive = this.checkoutActiveSignal.asReadonly();
  readonly count = computed(() => this.itemsSignal().length);
  readonly total = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.price, 0)
  );

  openDrawer(): void {
    this.drawerOpenSignal.set(true);
  }

  closeDrawer(): void {
    this.drawerOpenSignal.set(false);
  }

  toggleDrawer(open?: boolean): void {
    this.drawerOpenSignal.set(open ?? !this.drawerOpenSignal());
  }

  add(model: StlModel): boolean {
    if (this.itemsSignal().some((item) => item.id === model.id)) {
      this.toast.show('Este modelo já está no seu carrinho!', 'warning');
      return false;
    }
    this.itemsSignal.update((items) => [...items, model]);
    this.openDrawer();
    this.toast.show(`${model.title} adicionado ao carrinho!`, 'success');
    return true;
  }

  remove(id: number): void {
    this.itemsSignal.update((items) => items.filter((item) => item.id !== id));
    this.toast.show('Item removido do carrinho');
  }

  buyNow(model: StlModel): void {
    this.itemsSignal.set([model]);
    this.checkout();
  }

  checkout(): void {
    const items = this.itemsSignal();
    if (items.length === 0) {
      this.toast.show('Seu carrinho está vazio!', 'warning');
      return;
    }
    this.checkoutActiveSignal.set(true);
  }

  completeCheckout(): Observable<{ success: boolean; library: DownloadedModel[] }> {
    const itemIds = this.itemsSignal().map((item) => item.id);
    return this.http
      .post<{ success: boolean; library: DownloadedModel[] }>('/api/checkout', {
        items: itemIds,
      })
      .pipe(
        tap(() => {
          this.itemsSignal.set([]);
          this.closeDrawer();
          this.checkoutActiveSignal.set(false);
          this.toast.show('Compra finalizada! Arquivos prontos na sua biblioteca.', 'success');
          this.router.navigate(['/profile']);
        })
      );
  }

  cancelCheckout(): void {
    this.checkoutActiveSignal.set(false);
  }
}
