import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'catalog',
    loadComponent: () =>
      import('./features/catalog/catalog-browse-page/catalog-browse-page.component').then(
        (m) => m.CatalogBrowsePageComponent
      ),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./features/product-detail/product-detail-page/product-detail-page.component').then(
        (m) => m.ProductDetailPageComponent
      ),
  },
  {
    path: 'creator',
    loadComponent: () =>
      import('./features/creator/creator-page/creator-page.component').then(
        (m) => m.CreatorPageComponent
      ),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/user-profile/user-profile-page/user-profile-page.component').then(
        (m) => m.UserProfilePageComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
