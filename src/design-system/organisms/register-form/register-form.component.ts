import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../../atoms/button/button.component';
import { FormFieldComponent } from '../../molecules/form-field/form-field.component';

export interface RegisterFormPayload {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
}

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [FormFieldComponent, ButtonComponent],
  template: `
    <form class="auth-form" (submit)="onSubmit($event)" novalidate>
      @if (errorMessage) {
        <div class="auth-form__alert" role="alert">{{ errorMessage }}</div>
      }

      <app-form-field
        id="reg-nombre"
        label="Nombre completo"
        placeholder="Ej: Juan Pérez"
        autocomplete="name"
        [required]="true"
        [value]="nombre"
        [error]="errors.nombre"
        (valueChange)="nombre = $event; errors.nombre = ''"
      />

      <app-form-field
        id="reg-email"
        label="Correo electrónico"
        type="email"
        placeholder="tu@correo.com"
        autocomplete="email"
        [required]="true"
        [value]="email"
        [error]="errors.email"
        (valueChange)="email = $event; errors.email = ''"
      />

      <app-form-field
        id="reg-telefono"
        label="Celular (opcional)"
        type="tel"
        placeholder="Ej: 300 123 4567"
        autocomplete="tel"
        [value]="telefono"
        (valueChange)="telefono = $event"
      />

      <div class="grid-two">
        <app-form-field
          id="reg-password"
          label="Contraseña"
          type="password"
          placeholder="Mín. 6 caracteres"
          autocomplete="new-password"
          [required]="true"
          [value]="password"
          [error]="errors.password"
          (valueChange)="password = $event; errors.password = ''"
        />

        <app-form-field
          id="reg-confirm"
          label="Confirmar"
          type="password"
          placeholder="Repite tu clave"
          autocomplete="new-password"
          [required]="true"
          [value]="confirmPassword"
          [error]="errors.confirmPassword"
          (valueChange)="confirmPassword = $event; errors.confirmPassword = ''"
        />
      </div>

      <app-button
        type="submit"
        variant="primary"
        size="lg"
        [fullWidth]="true"
        [disabled]="loading"
      >
        {{ loading ? 'Creando cuenta...' : 'Crear mi cuenta' }}
      </app-button>
    </form>
  `,
  styleUrl: './register-form.component.scss',
})
export class RegisterFormComponent {
  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() submitted = new EventEmitter<RegisterFormPayload>();

  nombre = '';
  email = '';
  telefono = '';
  password = '';
  confirmPassword = '';

  errors = {
    nombre: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  onSubmit(event: Event): void {
    event.preventDefault();
    this.errors = { nombre: '', email: '', password: '', confirmPassword: '' };

    if (this.nombre.trim().length < 2) {
      this.errors.nombre = 'Escribe tu nombre completo.';
    }
    if (!this.email.trim().includes('@')) {
      this.errors.email = 'Ingresa un correo válido.';
    }
    if (this.password.length < 6) {
      this.errors.password = 'Mínimo 6 caracteres.';
    }
    if (this.confirmPassword !== this.password) {
      this.errors.confirmPassword = 'Las contraseñas no coinciden.';
    }

    if (Object.values(this.errors).some(Boolean)) return;

    this.submitted.emit({
      nombre: this.nombre.trim(),
      email: this.email.trim(),
      telefono: this.telefono.trim(),
      password: this.password,
    });
  }
}
