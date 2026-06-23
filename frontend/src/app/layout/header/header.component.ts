import { IconComponent } from '../../shared/icon/icon.component';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { SearchService } from '../../core/services/search.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IconComponent, RouterLink, FormsModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent implements OnInit {
  readonly cartService = inject(CartService);
  private readonly searchService = inject(SearchService);
  searchQuery = '';

  ngOnInit(): void {
    this.searchService.search$.subscribe((q) => (this.searchQuery = q));
  }

  onSearch(value: string): void {
    this.searchService.setSearch(value);
  }
}
