import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AvatarComponent } from '../../atoms/avatar/avatar.component';
import { ButtonComponent } from '../../atoms/button/button.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, AvatarComponent, ButtonComponent],
  template: `
    <header class="navbar">
      <div class="navbar__left">
        <button
          type="button"
          class="navbar__menu-btn"
          aria-label="Abrir menú de navegación"
          (click)="menuToggle.emit()"
        >
          <span class="navbar__hamburger" aria-hidden="true"></span>
        </button>

        <a routerLink="/vacas" class="navbar__brand">
          <span class="navbar__logo" aria-hidden="true">🐄</span>
          <span class="navbar__title">LaVaca</span>
        </a>
      </div>

      <div class="navbar__right">
        <app-button
          variant="accent"
          size="sm"
          class="navbar__cta"
          (clicked)="newVaca.emit()"
        >
          + Nueva vaca
        </app-button>

        <a routerLink="/perfil" class="navbar__profile" [attr.aria-label]="'Perfil de ' + userName">
          <app-avatar [name]="userName" size="sm" tone="primary" />
          <span class="navbar__username">{{ userName }}</span>
        </a>
      </div>
    </header>
  `,
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  @Input() userName = 'Usuario';
  @Output() menuToggle = new EventEmitter<void>();
  @Output() newVaca = new EventEmitter<void>();
}
