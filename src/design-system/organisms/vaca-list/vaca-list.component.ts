import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonComponent } from '../../atoms/button/button.component';
import { EmptyStateComponent } from '../../molecules/empty-state/empty-state.component';
import { VacaCardComponent, VacaCardView } from '../vaca-card/vaca-card.component';

@Component({
  selector: 'app-vaca-list',
  standalone: true,
  imports: [VacaCardComponent, EmptyStateComponent, ButtonComponent],
  template: `
    @if (vacas.length === 0) {
      <app-empty-state
        icon="🐄"
        [title]="emptyTitle"
        [description]="emptyDescription"
      >
        <app-button variant="primary" (clicked)="crearVaca.emit()">
          Crear mi primera vaca
        </app-button>
      </app-empty-state>
    } @else {
      <div class="vaca-list">
        @for (vaca of vacas; track vaca.id) {
          <app-vaca-card
            [vaca]="vaca"
            (aportar)="aportar.emit($event)"
            (verDetalle)="verDetalle.emit($event)"
          />
        }
      </div>
    }
  `,
  styleUrl: './vaca-list.component.scss',
})
export class VacaListComponent {
  @Input() vacas: VacaCardView[] = [];
  @Input() emptyTitle = 'No hay vacas para mostrar';
  @Input() emptyDescription = 'Ajusta los filtros o crea una nueva colecta con tu grupo.';

  @Output() aportar = new EventEmitter<string>();
  @Output() verDetalle = new EventEmitter<string>();
  @Output() crearVaca = new EventEmitter<void>();
}
