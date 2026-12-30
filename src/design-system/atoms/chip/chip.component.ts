import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-chip',
  standalone: true,
  template: `
    @if (clickable) {
      <button
        type="button"
        class="chip chip--clickable"
        [class.chip--active]="active"
        (click)="clicked.emit()"
      >
        <ng-content />
      </button>
    } @else {
      <span class="chip" [class.chip--active]="active">
        <ng-content />
      </span>
    }
  `,
  styleUrl: './chip.component.scss',
})
export class ChipComponent {
  @Input() active = false;
  @Input() clickable = false;

  @Output() clicked = new EventEmitter<void>();
}
