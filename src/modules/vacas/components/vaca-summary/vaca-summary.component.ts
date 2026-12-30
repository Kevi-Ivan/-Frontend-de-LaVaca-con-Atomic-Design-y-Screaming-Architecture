import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BadgeComponent } from '../../../../design-system/atoms/badge/badge.component';
import { VacaProgressComponent } from '../../../../design-system/molecules/vaca-progress/vaca-progress.component';
import { Vaca } from '../../models/vaca.model';

/**
 * Pieza exclusiva del módulo `vacas`: muestra el resumen financiero
 * y datos clave de una vaca dentro de la pantalla de detalle.
 */
@Component({
  selector: 'app-vaca-summary',
  standalone: true,
  imports: [DecimalPipe, BadgeComponent, VacaProgressComponent],
  template: `
    <aside class="summary surface-card">
      <div class="summary__header">
        <h3>Resumen de la vaca</h3>
        <app-badge [tone]="faltante === 0 ? 'success' : 'primary'">
          {{ faltante === 0 ? 'Meta lograda' : 'En curso' }}
        </app-badge>
      </div>

      <app-vaca-progress [recaudado]="vaca.recaudado" [meta]="vaca.meta" />

      <dl class="summary__list">
        <div class="summary__row">
          <dt>Faltante</dt>
          <dd>\${{ faltante | number:'1.0-0' }}</dd>
        </div>
        <div class="summary__row">
          <dt>Cuota sugerida</dt>
          <dd>\${{ cuotaSugerida | number:'1.0-0' }}</dd>
        </div>
        <div class="summary__row">
          <dt>Integrantes</dt>
          <dd>{{ pagadosCount }} / {{ vaca.integrantes.length }} al día</dd>
        </div>
        <div class="summary__row">
          <dt>Organizador</dt>
          <dd>{{ vaca.creador }}</dd>
        </div>
        <div class="summary__row">
          <dt>Fecha límite</dt>
          <dd>{{ vaca.fechaLimite }}</dd>
        </div>
      </dl>
    </aside>
  `,
  styleUrl: './vaca-summary.component.scss',
})
export class VacaSummaryComponent {
  @Input({ required: true }) vaca!: Vaca;

  get faltante(): number {
    return Math.max(0, this.vaca.meta - this.vaca.recaudado);
  }

  get cuotaSugerida(): number {
    const count = Math.max(1, this.vaca.integrantes.length);
    return Math.round(this.vaca.meta / count);
  }

  get pagadosCount(): number {
    return this.vaca.integrantes.filter((m) => m.pagado).length;
  }
}
