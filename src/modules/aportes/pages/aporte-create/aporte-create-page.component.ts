import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import {
  AporteFormComponent,
  AporteFormPayload,
} from '../../../../design-system/organisms/aporte-form/aporte-form.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AuthService } from '../../../auth/services/auth.service';
import { VacasService } from '../../../vacas/services/vacas.service';
import { AportesService } from '../../services/aportes.service';

@Component({
  selector: 'app-aporte-create-page',
  standalone: true,
  imports: [RouterLink, DashboardLayoutComponent, AporteFormComponent],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="goCreateVaca()"
      (logout)="handleLogout()"
    >
      <div class="mb-4">
        <a routerLink="/aportes" class="back-link">← Volver a Aportes</a>
      </div>

      <div class="page-header">
        <div>
          <h1>Registrar aporte</h1>
          <p class="page-header__subtitle">
            Tu aporte actualizará automáticamente el progreso de la vaca.
          </p>
        </div>
      </div>

      <div class="surface-card form-container">
        <app-aporte-form
          [vacas]="vacaOptions()"
          [preselectedVacaId]="preselectedVacaId"
          [defaultPaymentMethod]="defaultPaymentMethod"
          (submitted)="handleSubmit($event)"
          (cancelled)="goBack()"
        />
      </div>
    </app-dashboard-layout>
  `,
  styles: `
    .back-link {
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      color: var(--color-text-secondary);
    }

    .form-container {
      max-width: 600px;
    }
  `,
})
export class AporteCreatePageComponent {
  readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly vacasService = inject(VacasService);
  private readonly aportesService = inject(AportesService);
  private readonly toast = inject(ToastService);

  readonly preselectedVacaId = this.route.snapshot.queryParamMap.get('vacaId') ?? '';
  readonly defaultPaymentMethod = this.auth.currentUser()?.metodoPreferido ?? 'Nequi';

  readonly vacaOptions = computed(() =>
    this.vacasService.vacas().map((v) => ({ id: v.id, nombre: v.nombre }))
  );

  handleSubmit(payload: AporteFormPayload): void {
    const created = this.aportesService.crearAporte(payload);
    if (!created) {
      this.toast.show('No se encontró la vaca seleccionada.', 'danger');
      return;
    }

    this.toast.show(`Aporte de $${created.monto.toLocaleString('es-CO')} registrado.`);
    this.router.navigate(['/vacas', created.vacaId]);
  }

  goBack(): void {
    this.router.navigate(['/aportes']);
  }

  goCreateVaca(): void {
    this.router.navigate(['/vacas/crear']);
  }

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
