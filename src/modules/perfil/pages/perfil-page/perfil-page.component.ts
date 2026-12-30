import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import { AvatarComponent } from '../../../../design-system/atoms/avatar/avatar.component';
import { BadgeComponent } from '../../../../design-system/atoms/badge/badge.component';
import { ButtonComponent } from '../../../../design-system/atoms/button/button.component';
import { ChipComponent } from '../../../../design-system/atoms/chip/chip.component';
import { LabelComponent } from '../../../../design-system/atoms/label/label.component';
import { FormFieldComponent } from '../../../../design-system/molecules/form-field/form-field.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AportesService } from '../../../aportes/services/aportes.service';
import { AuthService } from '../../../auth/services/auth.service';
import { VacasService } from '../../../vacas/services/vacas.service';
import { PerfilStatsComponent } from '../../components/perfil-stats/perfil-stats.component';
import { PerfilService } from '../../services/perfil.service';

@Component({
  selector: 'app-perfil-page',
  standalone: true,
  imports: [
    DashboardLayoutComponent,
    AvatarComponent,
    BadgeComponent,
    ButtonComponent,
    ChipComponent,
    LabelComponent,
    FormFieldComponent,
    PerfilStatsComponent,
  ],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="goCreateVaca()"
      (logout)="handleLogout()"
    >
      <div class="page-header">
        <div>
          <h1>Mi perfil</h1>
          <p class="page-header__subtitle">
            Administra tus datos, tu método de pago preferido y tus notificaciones.
          </p>
        </div>

        <app-button variant="danger" size="sm" (clicked)="handleLogout()">
          Cerrar sesión
        </app-button>
      </div>

      @if (perfil.usuario(); as user) {
        <section class="surface-card profile-hero mb-6">
          <app-avatar [name]="user.nombre" size="lg" tone="accent" />
          <div class="profile-hero__info">
            <div class="flex items-center gap-2 flex-wrap">
              <h2>{{ user.nombre }}</h2>
              <app-badge tone="success">Cuenta activa</app-badge>
            </div>
            <p class="text-sm text-secondary">{{ user.email }}</p>
            <p class="text-xs text-muted">Miembro desde {{ user.miembroDesde }}</p>
          </div>
        </section>

        <div class="mb-6">
          <app-perfil-stats
            [totalAportado]="misAportesTotal()"
            [cantidadAportes]="misAportes().length"
            [vacasOrganizadas]="vacasOrganizadas()"
          />
        </div>

        <form class="surface-card profile-form" (submit)="saveChanges($event)" novalidate>
          <h3>Datos personales</h3>

          <div class="grid-two">
            <app-form-field
              id="perfil-nombre"
              label="Nombre completo"
              [required]="true"
              [value]="nombre"
              [error]="nombreError"
              (valueChange)="nombre = $event; nombreError = ''"
            />

            <app-form-field
              id="perfil-telefono"
              label="Celular"
              type="tel"
              placeholder="Ej: 310 555 0192"
              [value]="telefono"
              (valueChange)="telefono = $event"
            />
          </div>

          <div class="profile-form__group">
            <app-label>Método de pago preferido</app-label>
            <div class="flex flex-wrap gap-2">
              @for (method of paymentMethods; track method) {
                <app-chip
                  [clickable]="true"
                  [active]="metodoPreferido === method"
                  (clicked)="metodoPreferido = method"
                >
                  {{ method }}
                </app-chip>
              }
            </div>
          </div>

          <div class="profile-form__group">
            <app-label>Notificaciones</app-label>
            <label class="toggle-row">
              <input
                type="checkbox"
                [checked]="notificacionesEmail"
                (change)="onEmailToggle($event)"
              />
              <span>Recibir comprobantes de aportes por correo electrónico</span>
            </label>
            <label class="toggle-row">
              <input
                type="checkbox"
                [checked]="notificacionesRecordatorio"
                (change)="onReminderToggle($event)"
              />
              <span>Recordarme cuando se acerque la fecha límite de una vaca</span>
            </label>
          </div>

          <div class="profile-form__actions">
            <app-button type="submit" variant="primary">Guardar cambios</app-button>
          </div>
        </form>
      }
    </app-dashboard-layout>
  `,
  styleUrl: './perfil-page.component.scss',
})
export class PerfilPageComponent {
  readonly auth = inject(AuthService);
  readonly perfil = inject(PerfilService);
  private readonly aportesService = inject(AportesService);
  private readonly vacasService = inject(VacasService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  paymentMethods = ['Nequi', 'Daviplata', 'Transferencia', 'Efectivo'];

  nombre = this.perfil.usuario()?.nombre ?? '';
  telefono = this.perfil.usuario()?.telefono ?? '';
  metodoPreferido = this.perfil.usuario()?.metodoPreferido ?? 'Nequi';
  notificacionesEmail = this.perfil.usuario()?.notificacionesEmail ?? true;
  notificacionesRecordatorio = this.perfil.usuario()?.notificacionesRecordatorio ?? true;
  nombreError = '';

  readonly misAportes = computed(() =>
    this.aportesService.getByParticipante(this.auth.userName())
  );

  readonly misAportesTotal = computed(() =>
    this.misAportes().reduce((sum, item) => sum + item.monto, 0)
  );

  readonly vacasOrganizadas = computed(
    () =>
      this.vacasService
        .vacas()
        .filter((v) => v.creador.toLowerCase() === this.auth.userName().toLowerCase()).length
  );

  onEmailToggle(event: Event): void {
    this.notificacionesEmail = (event.target as HTMLInputElement).checked;
  }

  onReminderToggle(event: Event): void {
    this.notificacionesRecordatorio = (event.target as HTMLInputElement).checked;
  }

  saveChanges(event: Event): void {
    event.preventDefault();
    if (this.nombre.trim().length < 2) {
      this.nombreError = 'El nombre debe tener al menos 2 caracteres.';
      return;
    }

    this.perfil.actualizarPerfil({
      nombre: this.nombre.trim(),
      telefono: this.telefono.trim(),
      metodoPreferido: this.metodoPreferido,
      notificacionesEmail: this.notificacionesEmail,
      notificacionesRecordatorio: this.notificacionesRecordatorio,
    });

    this.toast.show('Perfil actualizado correctamente.');
  }

  goCreateVaca(): void {
    this.router.navigate(['/vacas/crear']);
  }

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
