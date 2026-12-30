import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../../../design-system/atoms/button/button.component';
import { ChipComponent } from '../../../../design-system/atoms/chip/chip.component';
import { EmptyStateComponent } from '../../../../design-system/molecules/empty-state/empty-state.component';
import { StatCardComponent } from '../../../../design-system/molecules/stat-card/stat-card.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AuthService } from '../../../auth/services/auth.service';
import { VacasService } from '../../../vacas/services/vacas.service';
import { AporteItemComponent } from '../../components/aporte-item/aporte-item.component';
import { AportesService } from '../../services/aportes.service';

@Component({
  selector: 'app-aportes-list-page',
  standalone: true,
  imports: [
    DecimalPipe,
    DashboardLayoutComponent,
    ButtonComponent,
    ChipComponent,
    EmptyStateComponent,
    StatCardComponent,
    AporteItemComponent,
  ],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="goCreateVaca()"
      (logout)="handleLogout()"
    >
      <div class="page-header">
        <div>
          <h1>Historial de aportes</h1>
          <p class="page-header__subtitle">
            Consulta cada movimiento registrado y filtra por vaca.
          </p>
        </div>

        <app-button variant="primary" (clicked)="goNuevoAporte()">
          + Registrar aporte
        </app-button>
      </div>

      <section class="grid-stats mb-6" aria-label="Resumen de aportes">
        <app-stat-card
          label="Total aportado"
          [value]="'$' + (aportesService.totalAportado() | number:'1.0-0')"
          hint="Suma histórica de movimientos"
          badgeText="COP"
          badgeTone="primary"
        />
        <app-stat-card
          label="Movimientos"
          [value]="'' + aportesService.aportes().length"
          hint="Registros en el sistema"
          badgeText="Total"
          badgeTone="info"
        />
        <app-stat-card
          label="Confirmados"
          [value]="'' + aportesService.confirmadosCount()"
          hint="Validados por el organizador"
          badgeText="Al día"
          badgeTone="success"
        />
      </section>

      <div class="filter-bar mb-4" role="group" aria-label="Filtrar aportes por vaca">
        <app-chip
          [clickable]="true"
          [active]="selectedVacaId() === 'todas'"
          (clicked)="selectedVacaId.set('todas')"
        >
          Todas las vacas
        </app-chip>

        @for (vaca of vacasService.vacas(); track vaca.id) {
          <app-chip
            [clickable]="true"
            [active]="selectedVacaId() === vaca.id"
            (clicked)="selectedVacaId.set(vaca.id)"
          >
            {{ vaca.nombre }}
          </app-chip>
        }
      </div>

      @if (filteredAportes().length === 0) {
        <app-empty-state
          icon="💸"
          title="No hay aportes registrados"
          description="Selecciona otra vaca o registra el primer aporte."
        >
          <app-button variant="primary" (clicked)="goNuevoAporte()">
            Registrar aporte
          </app-button>
        </app-empty-state>
      } @else {
        <div class="aportes-stack">
          @for (aporte of filteredAportes(); track aporte.id) {
            <app-aporte-item
              [aporte]="aporte"
              (openVaca)="goVacaDetail($event)"
            />
          }
        </div>
      }
    </app-dashboard-layout>
  `,
  styleUrl: './aportes-list-page.component.scss',
})
export class AportesListPageComponent {
  readonly auth = inject(AuthService);
  readonly aportesService = inject(AportesService);
  readonly vacasService = inject(VacasService);
  private readonly router = inject(Router);

  readonly selectedVacaId = signal('todas');

  readonly filteredAportes = computed(() => {
    const id = this.selectedVacaId();
    if (id === 'todas') return this.aportesService.aportes();
    return this.aportesService.getByVacaId(id);
  });

  goNuevoAporte(): void {
    this.router.navigate(['/aportes/nuevo']);
  }

  goCreateVaca(): void {
    this.router.navigate(['/vacas/crear']);
  }

  goVacaDetail(vacaId: string): void {
    this.router.navigate(['/vacas', vacaId]);
  }

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
