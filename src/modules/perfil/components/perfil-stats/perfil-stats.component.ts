import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { StatCardComponent } from '../../../../design-system/molecules/stat-card/stat-card.component';

/**
 * Pieza exclusiva del módulo `perfil`: resume la participación del usuario.
 */
@Component({
  selector: 'app-perfil-stats',
  standalone: true,
  imports: [DecimalPipe, StatCardComponent],
  template: `
    <section class="grid-stats" aria-label="Estadísticas personales">
      <app-stat-card
        label="Mis aportes"
        [value]="'$' + (totalAportado | number:'1.0-0')"
        hint="Total registrado con tu cuenta"
        badgeText="COP"
        badgeTone="primary"
      />
      <app-stat-card
        label="Movimientos"
        [value]="'' + cantidadAportes"
        hint="Aportes realizados"
        badgeText="Historial"
        badgeTone="info"
      />
      <app-stat-card
        label="Vacas creadas"
        [value]="'' + vacasOrganizadas"
        hint="Colectas que lideras"
        badgeText="Organizador"
        badgeTone="success"
      />
    </section>
  `,
})
export class PerfilStatsComponent {
  @Input() totalAportado = 0;
  @Input() cantidadAportes = 0;
  @Input() vacasOrganizadas = 0;
}
