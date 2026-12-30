import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import { BadgeComponent } from '../../../../design-system/atoms/badge/badge.component';
import { ButtonComponent } from '../../../../design-system/atoms/button/button.component';
import { EmptyStateComponent } from '../../../../design-system/molecules/empty-state/empty-state.component';
import { MemberChipComponent } from '../../../../design-system/molecules/member-chip/member-chip.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AportesService } from '../../../aportes/services/aportes.service';
import { AuthService } from '../../../auth/services/auth.service';
import { VacaSummaryComponent } from '../../components/vaca-summary/vaca-summary.component';
import { VacasService } from '../../services/vacas.service';

@Component({
  selector: 'app-vaca-detail-page',
  standalone: true,
  imports: [
    DecimalPipe,
    RouterLink,
    DashboardLayoutComponent,
    BadgeComponent,
    ButtonComponent,
    EmptyStateComponent,
    MemberChipComponent,
    VacaSummaryComponent,
  ],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="goCreate()"
      (logout)="handleLogout()"
    >
      <div class="mb-4">
        <a routerLink="/vacas" class="back-link">← Volver a Mis vacas</a>
      </div>

      @if (!vaca()) {
        <app-empty-state
          icon="🔍"
          title="No encontramos esta vaca"
          description="Puede que haya sido eliminada o que el enlace no sea válido."
        >
          <app-button variant="primary" (clicked)="goList()">Ir a Mis vacas</app-button>
        </app-empty-state>
      } @else {
        @let current = vaca()!;
        <div class="page-header">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <app-badge tone="primary">{{ current.categoria }}</app-badge>
            </div>
            <h1>{{ current.nombre }}</h1>
            <p class="page-header__subtitle">{{ current.descripcion }}</p>
          </div>

          <div class="flex gap-2 flex-wrap">
            <app-button variant="secondary" (clicked)="copyInviteLink(current.id)">
              Copiar enlace
            </app-button>
            <app-button variant="primary" (clicked)="goAportar(current.id)">
              + Aportar
            </app-button>
          </div>
        </div>

        <div class="detail-grid">
          <div class="detail-grid__main">
            <section class="surface-card">
              <h2 class="mb-4">Integrantes ({{ current.integrantes.length }})</h2>
              <div class="members-grid">
                @for (member of current.integrantes; track member.nombre) {
                  <app-member-chip
                    [name]="member.nombre"
                    [paid]="member.pagado"
                    [showStatus]="true"
                  />
                }
              </div>
            </section>

            <section class="surface-card">
              <div class="flex items-center justify-between gap-3 mb-4 flex-wrap">
                <h2>Aportes registrados ({{ aportes().length }})</h2>
                <app-button variant="ghost" size="sm" (clicked)="goAportar(current.id)">
                  Registrar aporte →
                </app-button>
              </div>

              @if (aportes().length === 0) {
                <p class="text-sm text-muted">
                  Aún no hay aportes en esta vaca. ¡Sé el primero en sumar!
                </p>
              } @else {
                <ul class="aportes-list">
                  @for (aporte of aportes(); track aporte.id) {
                    <li class="aporte-row">
                      <div>
                        <p class="font-semibold text-sm">{{ aporte.participante }}</p>
                        <p class="text-xs text-muted">
                          {{ aporte.fecha }} · {{ aporte.metodoPago }}
                          @if (aporte.nota) {
                            · “{{ aporte.nota }}”
                          }
                        </p>
                      </div>

                      <div class="aporte-row__right">
                        <span class="font-bold text-primary">
                          \${{ aporte.monto | number:'1.0-0' }}
                        </span>
                        <app-badge [tone]="aporte.estado === 'Confirmado' ? 'success' : 'warning'">
                          {{ aporte.estado }}
                        </app-badge>
                      </div>
                    </li>
                  }
                </ul>
              }
            </section>
          </div>

          <app-vaca-summary [vaca]="current" />
        </div>
      }
    </app-dashboard-layout>
  `,
  styleUrl: './vaca-detail-page.component.scss',
})
export class VacaDetailPageComponent {
  readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly vacasService = inject(VacasService);
  private readonly aportesService = inject(AportesService);
  private readonly toast = inject(ToastService);

  private readonly vacaId = signal(this.route.snapshot.paramMap.get('id') ?? '');

  readonly vaca = computed(() => this.vacasService.getById(this.vacaId()));
  readonly aportes = computed(() => this.aportesService.getByVacaId(this.vacaId()));

  copyInviteLink(id: string): void {
    const url = `${window.location.origin}/vacas/${id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    this.toast.show('Enlace de invitación copiado al portapapeles.', 'info');
  }

  goAportar(id: string): void {
    this.router.navigate(['/aportes/nuevo'], { queryParams: { vacaId: id } });
  }

  goCreate(): void {
    this.router.navigate(['/vacas/crear']);
  }

  goList(): void {
    this.router.navigate(['/vacas']);
  }

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
