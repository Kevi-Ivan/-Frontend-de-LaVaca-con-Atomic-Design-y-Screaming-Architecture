import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'vacas',
  },
  {
    path: 'auth',
    loadChildren: () => import('../modules/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'vacas',
    canActivate: [authGuard],
    loadChildren: () => import('../modules/vacas/vacas.routes').then((m) => m.VACAS_ROUTES),
  },
  {
    path: 'aportes',
    canActivate: [authGuard],
    loadChildren: () => import('../modules/aportes/aportes.routes').then((m) => m.APORTES_ROUTES),
  },
  {
    path: 'perfil',
    canActivate: [authGuard],
    loadChildren: () => import('../modules/perfil/perfil.routes').then((m) => m.PERFIL_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'vacas',
  },
];
