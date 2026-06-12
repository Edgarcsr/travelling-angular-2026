import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery'),
  },
  {
    path: 'categories',
    loadComponent: () => import('./pages/categories/categories'),
  },
  {
    path: 'places',
    loadComponent: () => import('./pages/places/places'),
  },
  {
    path: '',
    redirectTo: '/gallery',
    pathMatch: 'full',
  },
];
