import { Routes } from '@angular/router';

export const APORTES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/aportes-list/aportes-list-page.component').then((m) => m.AportesListPageComponent),
  },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./pages/aporte-create/aporte-create-page.component').then((m) => m.AporteCreatePageComponent),
  },
];
