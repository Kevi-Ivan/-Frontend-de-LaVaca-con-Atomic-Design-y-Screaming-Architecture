import { Component, Input } from '@angular/core';
import { BadgeComponent, BadgeTone } from '../../atoms/badge/badge.component';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [BadgeComponent],
  template: `
    <article class="stat-card">
      <div class="stat-card__top">
        <span class="stat-card__label">{{ label }}</span>
        @if (badgeText) {
          <app-badge [tone]="badgeTone">{{ badgeText }}</app-badge>
        }
      </div>
      <p class="stat-card__value">{{ value }}</p>
      @if (hint) {
        <p class="stat-card__hint">{{ hint }}</p>
      }
    </article>
  `,
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() hint = '';
  @Input() badgeText = '';
  @Input() badgeTone: BadgeTone = 'primary';
}
