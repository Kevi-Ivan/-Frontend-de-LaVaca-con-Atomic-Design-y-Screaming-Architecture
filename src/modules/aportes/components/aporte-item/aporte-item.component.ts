import { DecimalPipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AvatarComponent } from '../../../../design-system/atoms/avatar/avatar.component';
import { BadgeComponent } from '../../../../design-system/atoms/badge/badge.component';
import { Aporte } from '../../models/aporte.model';

/**
 * Componente exclusivo del módulo `aportes`: representa una fila de
 * historial con participante, vaca, método de pago y estado.
 */
@Component({
  selector: 'app-aporte-item',
  standalone: true,
  imports: [DecimalPipe, AvatarComponent, BadgeComponent],
  template: `
    <article class="aporte-item">
      <div class="aporte-item__left">
        <app-avatar [name]="aporte.participante" size="md" tone="primary" />
        <div class="aporte-item__info">
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="aporte-item__title">{{ aporte.participante }}</h3>
            <button
              type="button"
              class="aporte-item__vaca-link"
              (click)="openVaca.emit(aporte.vacaId)"
            >
              {{ aporte.vacaNombre }}
            </button>
          </div>
          <p class="aporte-item__meta">
            {{ aporte.fecha }} · {{ aporte.metodoPago }}
            @if (aporte.nota) {
              · “{{ aporte.nota }}”
            }
          </p>
        </div>
      </div>

      <div class="aporte-item__right">
        <span class="aporte-item__amount">\${{ aporte.monto | number:'1.0-0' }}</span>
        <app-badge [tone]="aporte.estado === 'Confirmado' ? 'success' : 'warning'">
          {{ aporte.estado }}
        </app-badge>
      </div>
    </article>
  `,
  styleUrl: './aporte-item.component.scss',
})
export class AporteItemComponent {
  @Input({ required: true }) aporte!: Aporte;
  @Output() openVaca = new EventEmitter<string>();
}
