import { Injectable, inject } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { BehaviorSubject, filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly router = inject(Router);
  private readonly searchSubject = new BehaviorSubject('');

  readonly search$ = this.searchSubject.asObservable();

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        const url = this.router.parseUrl(this.router.url);
        const search = url.queryParams['search'] ?? '';
        this.searchSubject.next(search);
      });
  }

  get value(): string {
    return this.searchSubject.value;
  }

  setSearch(query: string, target: 'home' | 'catalog' = 'catalog'): void {
    this.searchSubject.next(query);
    const path = target === 'catalog' ? '/catalog' : '/';
    this.router.navigate([path], {
      queryParams: { search: query || null },
      queryParamsHandling: 'merge',
    });
  }
}
