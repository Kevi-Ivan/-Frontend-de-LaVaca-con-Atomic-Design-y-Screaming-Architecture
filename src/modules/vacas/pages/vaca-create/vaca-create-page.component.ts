import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import { ButtonComponent } from '../../../../design-system/atoms/button/button.component';
import { ChipComponent } from '../../../../design-system/atoms/chip/chip.component';
import { LabelComponent } from '../../../../design-system/atoms/label/label.component';
import { FormFieldComponent } from '../../../../design-system/molecules/form-field/form-field.component';
import {
  VacaCardComponent,
  VacaCardView,
} from '../../../../design-system/organisms/vaca-card/vaca-card.component';
import { DashboardLayoutComponent } from '../../../../design-system/templates/dashboard-layout/dashboard-layout.component';
import { AuthService } from '../../../auth/services/auth.service';
import { VacasService } from '../../services/vacas.service';

@Component({
  selector: 'app-vaca-create-page',
  standalone: true,
  imports: [
    RouterLink,
    DashboardLayoutComponent,
    ButtonComponent,
    ChipComponent,
    LabelComponent,
    FormFieldComponent,
    VacaCardComponent,
  ],
  template: `
    <app-dashboard-layout
      [userName]="auth.userName()"
      (createVaca)="noop()"
      (logout)="handleLogout()"
    >
      <div class="mb-4">
        <a routerLink="/vacas" class="back-link">← Volver a Mis vacas</a>
      </div>

      <div class="page-header">
        <div>
          <h1>Crear nueva vaca</h1>
          <p class="page-header__subtitle">
            Define la meta, la fecha límite e invita a tu grupo.
          </p>
        </div>
      </div>

      <div class="create-grid">
        <form class="surface-card create-form" (submit)="onSubmit($event)" novalidate>
          <app-form-field
            id="vaca-nombre"
            label="Nombre de la vaca"
            placeholder="Ej: Viaje a Santa Marta"
            [required]="true"
            [value]="nombre"
            [error]="errors.nombre"
            (valueChange)="nombre = $event; errors.nombre = ''"
          />

          <div class="create-form__group">
            <app-label forId="vaca-descripcion" [required]="true">Descripción</app-label>
            <textarea
              id="vaca-descripcion"
              class="create-form__textarea"
              rows="3"
              placeholder="Cuenta brevemente para qué se reunirá el dinero..."
              [value]="descripcion"
              (input)="onDescripcionInput($event)"
            ></textarea>
            @if (errors.descripcion) {
              <p class="create-form__error">{{ errors.descripcion }}</p>
            }
          </div>

          <div class="create-form__group">
            <app-label [required]="true">Categoría</app-label>
            <div class="flex flex-wrap gap-2">
              @for (cat of categorias; track cat) {
                <app-chip
                  [clickable]="true"
                  [active]="categoria === cat"
                  (clicked)="categoria = cat"
                >
                  {{ cat }}
                </app-chip>
              }
            </div>
          </div>

          <div class="grid-two">
            <app-form-field
              id="vaca-meta"
              label="Meta total (COP)"
              type="number"
              placeholder="Ej: 500000"
              [min]="10000"
              [step]="5000"
              [required]="true"
              [value]="meta"
              [error]="errors.meta"
              (valueChange)="meta = $event; errors.meta = ''"
            />

            <app-form-field
              id="vaca-fecha"
              label="Fecha límite"
              type="date"
              [required]="true"
              [value]="fechaLimite"
              [error]="errors.fechaLimite"
              (valueChange)="fechaLimite = $event; errors.fechaLimite = ''"
            />
          </div>

          <app-form-field
            id="vaca-integrantes"
            label="Integrantes iniciales (separados por coma)"
            placeholder="Ej: Juan Pérez, Camila Ruiz, Andrés León"
            hint="Tú quedarás agregado automáticamente como organizador."
            [value]="integrantesTexto"
            (valueChange)="integrantesTexto = $event"
          />

          <div class="create-form__actions">
            <app-button variant="ghost" (clicked)="goList()">Cancelar</app-button>
            <app-button type="submit" variant="primary">Crear vaca</app-button>
          </div>
        </form>

        <aside class="preview-pane">
          <p class="preview-pane__label">Vista previa en tiempo real</p>
          <app-vaca-card [vaca]="previewCard" />
        </aside>
      </div>
    </app-dashboard-layout>
  `,
  styleUrl: './vaca-create-page.component.scss',
})
export class VacaCreatePageComponent {
  readonly auth = inject(AuthService);
  private readonly vacasService = inject(VacasService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  categorias = ['Comida', 'Viaje', 'Regalo', 'Deporte', 'Evento', 'Otro'];

  nombre = '';
  descripcion = '';
  categoria = 'Comida';
  meta = '300000';
  fechaLimite = '2027-01-30';
  integrantesTexto = '';

  errors = {
    nombre: '',
    descripcion: '',
    meta: '',
    fechaLimite: '',
  };

  get previewCard(): VacaCardView {
    const extras = this.integrantesTexto
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    return {
      id: 'preview',
      nombre: this.nombre.trim() || 'Nombre de tu vaca',
      descripcion:
        this.descripcion.trim() || 'Aquí se verá la descripción breve de tu colecta.',
      categoria: this.categoria,
      meta: Math.max(0, Number(this.meta) || 0),
      recaudado: 0,
      fechaLimite: this.fechaLimite || 'Sin fecha',
      integrantes: [this.auth.userName(), ...extras],
    };
  }

  onDescripcionInput(event: Event): void {
    this.descripcion = (event.target as HTMLTextAreaElement).value;
    this.errors.descripcion = '';
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.errors = { nombre: '', descripcion: '', meta: '', fechaLimite: '' };

    const metaNumber = Number(this.meta);
    if (this.nombre.trim().length < 3) {
      this.errors.nombre = 'El nombre debe tener al menos 3 caracteres.';
    }
    if (this.descripcion.trim().length < 8) {
      this.errors.descripcion = 'Agrega una descripción breve (mín. 8 caracteres).';
    }
    if (!Number.isFinite(metaNumber) || metaNumber < 10000) {
      this.errors.meta = 'La meta mínima es de $10.000.';
    }
    if (!this.fechaLimite) {
      this.errors.fechaLimite = 'Selecciona una fecha límite.';
    }

    if (Object.values(this.errors).some(Boolean)) return;

    const created = this.vacasService.crearVaca(
      {
        nombre: this.nombre,
        descripcion: this.descripcion,
        categoria: this.categoria,
        meta: metaNumber,
        fechaLimite: this.fechaLimite,
        integrantesTexto: this.integrantesTexto,
      },
      this.auth.userName()
    );

    this.toast.show(`Vaca "${created.nombre}" creada con éxito.`);
    this.router.navigate(['/vacas', created.id]);
  }

  goList(): void {
    this.router.navigate(['/vacas']);
  }

  noop(): void {}

  handleLogout(): void {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
