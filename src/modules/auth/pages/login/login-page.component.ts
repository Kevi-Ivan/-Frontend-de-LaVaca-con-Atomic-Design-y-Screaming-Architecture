import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ToastService } from '../../../../core/services/toast.service';
import {
  LoginFormComponent,
  LoginFormPayload,
} from '../../../../design-system/organisms/login-form/login-form.component';
import { AuthLayoutComponent } from '../../../../design-system/templates/auth-layout/auth-layout.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [AuthLayoutComponent, LoginFormComponent, RouterLink],
  template: `
    <app-auth-layout
      title="¡Qué bueno verte!"
      subtitle="Inicia sesión para gestionar tus vacas y aportes."
    >
      <app-login-form
        [errorMessage]="errorMessage"
        (submitted)="handleLogin($event)"
      />

      <p class="auth-switch">
        ¿Todavía no tienes cuenta?
        <a routerLink="/auth/register">Regístrate gratis</a>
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
export class LoginPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  errorMessage = '';

  handleLogin(payload: LoginFormPayload): void {
    this.errorMessage = '';
    const result = this.auth.login(payload);
    if (!result.ok) {
      this.errorMessage = result.error ?? 'No se pudo iniciar sesión.';
      return;
    }

    this.toast.show(`¡Hola de nuevo, ${this.auth.userName()}!`);
    this.router.navigate(['/vacas']);
  }
}
