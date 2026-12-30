import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ProgressBarComponent } from '../../atoms/progress-bar/progress-bar.component';

@Component({
  selector: 'app-vaca-progress',
  standalone: true,
  imports: [ProgressBarComponent, DecimalPipe],
  template: `
    <div class="vaca-progress">
      <div class="vaca-progress__header">
        <span class="vaca-progress__amount">
          <strong>\${{ recaudado | number:'1.0-0' }}</strong>
          <span class="vaca-progress__goal"> de \${{ meta | number:'1.0-0' }}</span>
        </span>
        <span class="vaca-progress__percent" [class.is-complete]="percent >= 100">
          {{ percent }}%
        </span>
      </div>
      <app-progress-bar
        [percent]="percent"
        [ariaLabel]="'Recaudado ' + percent + '% de la meta'"
      />
    </div>
  `,
  styleUrl: './vaca-progress.component.scss',
})
export class VacaProgressComponent {
  @Input() recaudado = 0;
  @Input() meta = 0;

  get percent(): number {
    if (this.meta <= 0) return 0;
    return Math.min(100, Math.round((this.recaudado / this.meta) * 100));
  }
}
