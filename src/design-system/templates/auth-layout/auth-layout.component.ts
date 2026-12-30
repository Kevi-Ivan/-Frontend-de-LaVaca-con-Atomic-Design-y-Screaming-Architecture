import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  template: `
    <div class="auth-layout">
      <section class="auth-layout__hero" aria-label="Información de LaVaca">
        <div class="auth-layout__brand">
          <span class="auth-layout__logo" aria-hidden="true">🐄</span>
          <span class="auth-layout__name">LaVaca</span>
        </div>

        <h2 class="auth-layout__headline">
          Reúne plata con tu parche sin cuentas confusas.
        </h2>

        <p class="auth-layout__copy">
          Crea vacas para viajes, regalos, celebraciones o proyectos grupales.
          Lleva el control de quién ya aportó y cuánto falta para cumplir la meta.
        </p>

        <ul class="auth-layout__features">
          <li>✓ Seguimiento en tiempo real de cada aporte</li>
          <li>✓ Invita a tus amigos con un solo enlace</li>
          <li>✓ Resumen claro desde celular o computador</li>
        </ul>
      </section>

      <main class="auth-layout__content">
        <div class="auth-layout__card">
          <div class="auth-layout__mobile-brand">
            <span class="auth-layout__logo" aria-hidden="true">🐄</span>
            <span class="auth-layout__name">LaVaca</span>
          </div>

          <h1 class="auth-layout__title">{{ title }}</h1>
          @if (subtitle) {
            <p class="auth-layout__subtitle">{{ subtitle }}</p>
          }

          <div class="auth-layout__slot">
            <ng-content />
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrl: './auth-layout.component.scss',
})
export class AuthLayoutComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
