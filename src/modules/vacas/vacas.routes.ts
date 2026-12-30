import { Routes } from '@angular/router';

export const VACAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/vacas-list/vacas-list-page.component').then((m) => m.VacasListPageComponent),
  },
  {
    path: 'crear',
    loadComponent: () =>
      import('./pages/vaca-create/vaca-create-page.component').then((m) => m.VacaCreatePageComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/vaca-detail/vaca-detail-page.component').then((m) => m.VacaDetailPageComponent),
  },
];
