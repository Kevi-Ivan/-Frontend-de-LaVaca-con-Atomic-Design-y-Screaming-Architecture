import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastService } from './services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <router-outlet />

    @if (toast.messages().length > 0) {
      <div class="toast-stack" role="status" aria-live="polite">
        @for (msg of toast.messages(); track msg.id) {
          <div class="toast" [class]="'toast toast--' + msg.tone">
            <span>{{ msg.text }}</span>
            <button
              type="button"
              class="toast__close"
              aria-label="Cerrar notificación"
              (click)="toast.dismiss(msg.id)"
            >
              ✕
            </button>
          </div>
        }
      </div>
    }
  `,
  styles: `
    .toast-stack {
      position: fixed;
      right: var(--space-4);
      bottom: var(--space-4);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      z-index: var(--z-toast);
      max-width: min(360px, calc(100vw - var(--space-8)));
    }

    .toast {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius);
      font-size: var(--font-size-sm);
      font-weight: var(--font-weight-semibold);
      box-shadow: var(--shadow-lg);
      color: var(--color-text-inverse);
    }

    .toast--success { background: var(--color-primary); }
    .toast--info { background: var(--color-info); }
    .toast--danger { background: var(--color-danger); }

    .toast__close {
      border: none;
      background: transparent;
      color: inherit;
      cursor: pointer;
      opacity: 0.85;
      padding: 0;
    }
  `,
})
export class AppComponent {
  readonly toast = inject(ToastService);
}
