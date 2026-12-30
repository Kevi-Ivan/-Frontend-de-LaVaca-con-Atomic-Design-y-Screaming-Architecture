import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  template: `
    <div
      class="progress"
      role="progressbar"
      [attr.aria-valuenow]="safePercent"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-label]="ariaLabel"
    >
      <div
        class="progress__fill"
        [class.progress__fill--complete]="safePercent >= 100"
        [style.width.%]="safePercent"
      ></div>
    </div>
  `,
  styleUrl: './progress-bar.component.scss',
})
export class ProgressBarComponent {
  @Input() percent = 0;
  @Input() ariaLabel = 'Progreso de la meta';

  get safePercent(): number {
    if (!Number.isFinite(this.percent)) return 0;
    return Math.max(0, Math.min(100, Math.round(this.percent)));
  }
}
