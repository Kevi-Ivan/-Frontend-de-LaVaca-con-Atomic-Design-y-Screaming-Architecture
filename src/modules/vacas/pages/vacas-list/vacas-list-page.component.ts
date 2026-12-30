import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../../../design-system/atoms/button/button.component';
import { ChipComponent } from '../../../../design-system/atoms/chip/chip.component';
import { InputComponent } from '../../../../design-system/atoms/input/input.component';
import { StatCardComponent } from '../../../../design-system/molecules/stat-card/stat-card.component';
import { VacaListComponent } from '../../../../design-system/organisms/vaca-list/vaca-list.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AuthService } from '../../../auth/services/auth.service';
import { VacasService } from '../../services/vacas.service';

type VacaFilter = 'todas' | 'activas' | 'completadas';

@Component({
  selector: 'app-vacas-list-page',
  standalone: true,
  imports: [
    DecimalPipe,
    DashboardLayoutComponent,
    ButtonComponent,
    ChipComponent,
    InputComponent,
    StatCardComponent,
    VacaListComponent,
  ],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="goCreate()"
      (logout)="handleLogout()"
    >
      <div class="page-header">
        <div>
          <h1>Mis vacas</h1>
          <p class="page-header__subtitle">
            Revisa el avance de tus colectas activas y registra nuevos aportes.
          </p>
        </div>

        <app-button variant="primary" (clicked)="goCreate()">
          + Crear nueva vaca
        </app-button>
      </div>

      <section class="grid-stats mb-6" aria-label="Resumen de colectas">
        <app-stat-card
          label="Total recaudado"
          [value]="'$' + (vacasService.totalRecaudado() | number:'1.0-0')"
          hint="Suma entre todas tus vacas"
          badgeText="COP"
          badgeTone="primary"
        />
        <app-stat-card
          label="Vacas activas"
          [value]="'' + vacasService.vacasActivasCount()"
          [hint]="vacasService.vacasCompletadasCount() + ' completada(s)'"
          badgeText="En curso"
          badgeTone="warning"
        />
        <app-stat-card
          label="Meta acumulada"
          [value]="'$' + (vacasService.metaTotal() | number:'1.0-0')"
          hint="Objetivo total del grupo"
          badgeText="Meta"
          badgeTone="success"
        />
      </section>

      <section class="toolbar mb-6">
        <div class="toolbar__chips" role="group" aria-label="Filtrar por estado">
          <app-chip
            [clickable]="true"
            [active]="filter() === 'todas'"
            (clicked)="filter.set('todas')"
          >
            Todas ({{ vacasService.vacas().length }})
          </app-chip>
          <app-chip
            [clickable]="true"
            [active]="filter() === 'activas'"
            (clicked)="filter.set('activas')"
          >
            Activas ({{ vacasService.vacasActivasCount() }})
          </app-chip>
          <app-chip
            [clickable]="true"
            [active]="filter() === 'completadas'"
            (clicked)="filter.set('completadas')"
          >
            Completadas ({{ vacasService.vacasCompletadasCount() }})
          </app-chip>
        </div>

        <div class="toolbar__search">
          <app-input
            type="search"
            placeholder="Buscar por nombre o categoría..."
            [value]="search()"
            (valueChange)="search.set($event)"
          />
        </div>
      </section>

      <app-vaca-list
        [vacas]="filteredCards()"
        (aportar)="goAportar($event)"
        (verDetalle)="goDetalle($event)"
        (crearVaca)="goCreate()"
      />
    </app-dashboard-layout>
  `,
  styleUrl: './vacas-list-page.component.scss',
})
export class VacasListPageComponent {
  readonly auth = inject(AuthService);
  readonly vacasService = inject(VacasService);
  private readonly router = inject(Router);

  readonly filter = signal<VacaFilter>('todas');
  readonly search = signal('');

  readonly filteredCards = computed(() => {
    const query = this.search().trim().toLowerCase();
    const activeFilter = this.filter();

    return this.vacasService
      .vacas()
      .filter((vaca) => {
        const isComplete = vaca.recaudado >= vaca.meta;
        if (activeFilter === 'activas' && isComplete) return false;
        if (activeFilter === 'completadas' && !isComplete) return false;

        if (!query) return true;
        return (
          vaca.nombre.toLowerCase().includes(query) ||
          vaca.categoria.toLowerCase().includes(query) ||
          vaca.descripcion.toLowerCase().includes(query)
        );
      })
      .map((vaca) => this.vacasService.toCardView(vaca));
  });

  goCreate(): void {
    this.router.navigate(['/vacas/crear']);
  }

  goDetalle(id: string): void {
    this.router.navigate(['/vacas', id]);
  }

  goAportar(id: string): void {
    this.router.navigate(['/aportes/nuevo'], { queryParams: { vacaId: id } });
  }

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
