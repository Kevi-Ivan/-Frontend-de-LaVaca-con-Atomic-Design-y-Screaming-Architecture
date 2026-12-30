import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../../atoms/button/button.component';
import { FormFieldComponent } from '../../molecules/form-field/form-field.component';

export interface LoginFormPayload {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [FormFieldComponent, ButtonComponent],
  template: `
    <form class="auth-form" (submit)="onSubmit($event)" novalidate>
      @if (errorMessage) {
        <div class="auth-form__alert" role="alert">{{ errorMessage }}</div>
      }

      <app-form-field
        id="login-email"
        label="Correo electrónico"
        type="email"
        placeholder="tu@correo.com"
        autocomplete="email"
        [required]="true"
        [value]="email"
        [error]="emailError"
        (valueChange)="email = $event; emailError = ''"
      />

      <app-form-field
        id="login-password"
        label="Contraseña"
        type="password"
        placeholder="Ingresa tu contraseña"
        autocomplete="current-password"
        [required]="true"
        [value]="password"
        [error]="passwordError"
        (valueChange)="password = $event; passwordError = ''"
      />

      <app-button
        type="submit"
        variant="primary"
        size="lg"
        [fullWidth]="true"
        [disabled]="loading"
      >
        {{ loading ? 'Ingresando...' : 'Iniciar sesión' }}
      </app-button>

      <button type="button" class="auth-form__demo" (click)="fillDemo()">
        Usar cuenta demo (maria&#64;lavaca.app)
      </button>
    </form>
  `,
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent {
  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() submitted = new EventEmitter<LoginFormPayload>();

  email = '';
  password = '';
  emailError = '';
  passwordError = '';

  fillDemo(): void {
    this.email = 'maria@lavaca.app';
    this.password = 'lavaca123';
    this.emailError = '';
    this.passwordError = '';
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.emailError = '';
    this.passwordError = '';

    const cleanEmail = this.email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      this.emailError = 'Ingresa un correo electrónico válido.';
    }
    if (this.password.length < 4) {
      this.passwordError = 'La contraseña debe tener al menos 4 caracteres.';
    }
    if (this.emailError || this.passwordError) return;

    this.submitted.emit({ email: cleanEmail, password: this.password });
  }
}
