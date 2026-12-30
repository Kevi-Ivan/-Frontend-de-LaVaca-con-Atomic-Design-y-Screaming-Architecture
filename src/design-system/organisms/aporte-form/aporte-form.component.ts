import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { ButtonComponent } from '../../atoms/button/button.component';
import { ChipComponent } from '../../atoms/chip/chip.component';
import { LabelComponent } from '../../atoms/label/label.component';
import { FormFieldComponent } from '../../molecules/form-field/form-field.component';

export interface AporteVacaOption {
  id: string;
  nombre: string;
}

export interface AporteFormPayload {
  vacaId: string;
  monto: number;
  metodoPago: string;
  nota: string;
}

@Component({
  selector: 'app-aporte-form',
  standalone: true,
  imports: [DecimalPipe, ButtonComponent, ChipComponent, LabelComponent, FormFieldComponent],
  template: `
    <form class="aporte-form" (submit)="onSubmit($event)" novalidate>
      <div class="aporte-form__group">
        <app-label forId="aporte-vaca" [required]="true">Selecciona la vaca</app-label>
        <select
          id="aporte-vaca"
          class="aporte-form__select"
          [value]="vacaId"
          (change)="onVacaChange($event)"
        >
          <option value="">-- Elige una vaca --</option>
          @for (opt of vacas; track opt.id) {
            <option [value]="opt.id">{{ opt.nombre }}</option>
          }
        </select>
        @if (errors.vacaId) {
          <p class="aporte-form__error">{{ errors.vacaId }}</p>
        }
      </div>

      <app-form-field
        id="aporte-monto"
        label="Monto del aporte (COP)"
        type="number"
        placeholder="Ej: 50000"
        [min]="1000"
        [step]="1000"
        [required]="true"
        [value]="monto"
        [error]="errors.monto"
        (valueChange)="monto = $event; errors.monto = ''"
      />

      <div class="aporte-form__chips">
        @for (preset of quickAmounts; track preset) {
          <app-chip
            [clickable]="true"
            [active]="+monto === preset"
            (clicked)="selectAmount(preset)"
          >
            \${{ preset | number:'1.0-0' }}
          </app-chip>
        }
      </div>

      <div class="aporte-form__group">
        <app-label [required]="true">Método de pago</app-label>
        <div class="aporte-form__chips">
          @for (method of paymentMethods; track method) {
            <app-chip
              [clickable]="true"
              [active]="metodoPago === method"
              (clicked)="metodoPago = method"
            >
              {{ method }}
            </app-chip>
          }
        </div>
      </div>

      <app-form-field
        id="aporte-nota"
        label="Nota o mensaje (opcional)"
        placeholder="Ej: Mi parte para el asado"
        [value]="nota"
        (valueChange)="nota = $event"
      />

      <div class="aporte-form__actions">
        <app-button variant="ghost" (clicked)="cancelled.emit()">Cancelar</app-button>
        <app-button type="submit" variant="primary" [disabled]="loading">
          {{ loading ? 'Registrando...' : 'Confirmar aporte' }}
        </app-button>
      </div>
    </form>
  `,
  styleUrl: './aporte-form.component.scss',
})
export class AporteFormComponent implements OnChanges {
  @Input() vacas: AporteVacaOption[] = [];
  @Input() preselectedVacaId = '';
  @Input() defaultPaymentMethod = 'Nequi';
  @Input() loading = false;

  @Output() submitted = new EventEmitter<AporteFormPayload>();
  @Output() cancelled = new EventEmitter<void>();

  vacaId = '';
  monto = '';
  metodoPago = 'Nequi';
  nota = '';

  quickAmounts = [10000, 20000, 50000, 100000];
  paymentMethods = ['Nequi', 'Daviplata', 'Transferencia', 'Efectivo'];

  errors = {
    vacaId: '',
    monto: '',
  };

  ngOnChanges(): void {
    if (this.preselectedVacaId) {
      this.vacaId = this.preselectedVacaId;
    }
    if (this.defaultPaymentMethod) {
      this.metodoPago = this.defaultPaymentMethod;
    }
  }

  onVacaChange(event: Event): void {
    this.vacaId = (event.target as HTMLSelectElement).value;
    this.errors.vacaId = '';
  }

  selectAmount(value: number): void {
    this.monto = String(value);
    this.errors.monto = '';
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.errors = { vacaId: '', monto: '' };

    const amount = Number(this.monto);
    if (!this.vacaId) {
      this.errors.vacaId = 'Selecciona una vaca para registrar el aporte.';
    }
    if (!Number.isFinite(amount) || amount < 1000) {
      this.errors.monto = 'El aporte mínimo es de $1.000.';
    }

    if (this.errors.vacaId || this.errors.monto) return;

    this.submitted.emit({
      vacaId: this.vacaId,
      monto: amount,
      metodoPago: this.metodoPago,
      nota: this.nota.trim(),
    });
  }
}
