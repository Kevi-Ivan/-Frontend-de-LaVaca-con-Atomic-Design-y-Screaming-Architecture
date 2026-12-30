import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import {
  RegisterFormComponent,
  RegisterFormPayload,
} from '../../../../design-system/organisms/register-form/register-form.component';
import { AuthLayoutComponent } from '../../../../design-system/templates/auth-layout/auth-layout.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [AuthLayoutComponent, RegisterFormComponent, RouterLink],
  template: `
    <app-auth-layout
      title="Crea tu cuenta"
      subtitle="Empieza a organizar colectas claras con tus amigos."
    >
      <app-register-form
        [errorMessage]="errorMessage"
        (submitted)="handleRegister($event)"
      />

      <p class="auth-switch">
        ¿Ya tienes una cuenta?
        <a routerLink="/auth/login">Inicia sesión</a>
      </p>
    </app-auth-layout>
  `,
  styles: `
    .auth-switch {
      margin-top: var(--space-5);
      text-align: center;
      font-size: var(--font-size-sm);
      color: var(--color-text-secondary);
    }

    .auth-switch a {
      font-weight: var(--font-weight-semibold);
      color: var(--color-primary);
    }
  `,
})
export class RegisterPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  errorMessage = '';

  handleRegister(payload: RegisterFormPayload): void {
    this.errorMessage = '';
    const result = this.auth.register(payload);
    if (!result.ok) {
      this.errorMessage = result.error ?? 'No se pudo completar el registro.';
      return;
    }

    this.toast.show('Cuenta creada con éxito. ¡Bienvenido a LaVaca!');
    this.router.navigate(['/vacas']);
  }
}
