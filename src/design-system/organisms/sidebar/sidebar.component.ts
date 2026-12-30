import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonComponent } from '../../atoms/button/button.component';

export interface SidebarNavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ButtonComponent],
  template: `
    @if (open) {
      <div class="sidebar-backdrop" (click)="close.emit()" aria-hidden="true"></div>
    }

    <aside class="sidebar" [class.sidebar--open]="open" aria-label="Menú principal">
      <div class="sidebar__mobile-header">
        <span class="sidebar__mobile-title">Menú</span>
        <button
          type="button"
          class="sidebar__close-btn"
          aria-label="Cerrar menú"
          (click)="close.emit()"
        >
          ✕
        </button>
      </div>

      <nav class="sidebar__nav">
        @for (item of items; track item.route) {
          <a
            [routerLink]="item.route"
            routerLinkActive="sidebar__link--active"
            class="sidebar__link"
            (click)="close.emit()"
          >
            <span class="sidebar__icon" aria-hidden="true">{{ item.icon }}</span>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>

      <div class="sidebar__footer">
        <div class="sidebar__tip">
          <p class="sidebar__tip-title">¿Organizas un plan?</p>
          <p class="sidebar__tip-text">Crea una vaca en segundos y comparte el enlace con tu grupo.</p>
          <app-button variant="primary" size="sm" [fullWidth]="true" (clicked)="createVaca.emit()">
            Crear vaca
          </app-button>
        </div>

        <app-button variant="ghost" size="sm" [fullWidth]="true" (clicked)="logout.emit()">
          Cerrar sesión
        </app-button>
      </div>
    </aside>
  `,
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Input() items: SidebarNavItem[] = [];
  @Input() open = false;

  @Output() close = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();
  @Output() createVaca = new EventEmitter<void>();
}
