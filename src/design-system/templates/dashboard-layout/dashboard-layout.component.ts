import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NavbarComponent } from '../../organisms/navbar/navbar.component';
import { SidebarComponent, SidebarNavItem } from '../../organisms/sidebar/sidebar.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [NavbarComponent, SidebarComponent],
  template: `
    <div class="layout">
      <app-navbar
        [userName]="userName"
        (menuToggle)="sidebarOpen = !sidebarOpen"
        (newVaca)="createVaca.emit()"
      />

      <div class="layout__body">
        <app-sidebar
          [items]="navItems"
          [open]="sidebarOpen"
          (close)="sidebarOpen = false"
          (createVaca)="sidebarOpen = false; createVaca.emit()"
          (logout)="sidebarOpen = false; logout.emit()"
        />

        <main class="layout__main">
          <div class="container">
            <ng-content />
          </div>
        </main>
      </div>
    </div>
  `,
  styleUrl: './dashboard-layout.component.scss',
})
export class DashboardLayoutComponent {
  @Input() userName = 'Usuario';
  @Input() navItems: SidebarNavItem[] = [
    { label: 'Mis vacas', route: '/vacas', icon: '🐄' },
    { label: 'Nueva vaca', route: '/vacas/crear', icon: '➕' },
    { label: 'Aportes', route: '/aportes', icon: '💸' },
    { label: 'Mi perfil', route: '/perfil', icon: '👤' },
  ];

  @Output() createVaca = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

  sidebarOpen = false;
}
