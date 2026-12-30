import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BadgeComponent } from '../../atoms/badge/badge.component';
import { ButtonComponent } from '../../atoms/button/button.component';
import { ChipComponent } from '../../atoms/chip/chip.component';
import { VacaProgressComponent } from '../../molecules/vaca-progress/vaca-progress.component';

export interface VacaCardView {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  meta: number;
  recaudado: number;
  fechaLimite: string;
  integrantes: string[];
}

@Component({
  selector: 'app-vaca-card',
  standalone: true,
  imports: [BadgeComponent, ButtonComponent, ChipComponent, VacaProgressComponent],
  template: `
    <article class="vaca-card">
      <div class="vaca-card__header">
        <app-badge tone="primary">{{ vaca.categoria }}</app-badge>
        <app-badge [tone]="isComplete ? 'success' : 'warning'">
          {{ isComplete ? 'Completada' : 'Activa' }}
        </app-badge>
      </div>

      <div class="vaca-card__body">
        <h3 class="vaca-card__title">{{ vaca.nombre }}</h3>
        <p class="vaca-card__desc">{{ vaca.descripcion }}</p>
      </div>

      <app-vaca-progress [recaudado]="vaca.recaudado" [meta]="vaca.meta" />

      <div class="vaca-card__meta">
        <span class="vaca-card__date">Fecha límite: {{ vaca.fechaLimite }}</span>
      </div>

      <div class="vaca-card__members">
        @for (nombre of visibleMembers; track nombre) {
          <app-chip>{{ nombre }}</app-chip>
        }
        @if (extraMembersCount > 0) {
          <app-chip>+{{ extraMembersCount }}</app-chip>
        }
      </div>

      <div class="vaca-card__actions">
        <app-button
          variant="primary"
          size="sm"
          [fullWidth]="true"
          (clicked)="aportar.emit(vaca.id)"
        >
          Aportar
        </app-button>
        <app-button
          variant="secondary"
          size="sm"
          [fullWidth]="true"
          (clicked)="verDetalle.emit(vaca.id)"
        >
          Ver detalle
        </app-button>
      </div>
    </article>
  `,
  styleUrl: './vaca-card.component.scss',
})
export class VacaCardComponent {
  @Input({ required: true }) vaca!: VacaCardView;

  @Output() aportar = new EventEmitter<string>();
  @Output() verDetalle = new EventEmitter<string>();

  get isComplete(): boolean {
    return this.vaca.meta > 0 && this.vaca.recaudado >= this.vaca.meta;
  }

  get visibleMembers(): string[] {
    return this.vaca.integrantes.slice(0, 3);
  }

  get extraMembersCount(): number {
    return Math.max(0, this.vaca.integrantes.length - 3);
  }
}
