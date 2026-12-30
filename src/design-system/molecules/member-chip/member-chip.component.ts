import { Component, Input } from '@angular/core';
import { AvatarComponent } from '../../atoms/avatar/avatar.component';
import { BadgeComponent } from '../../atoms/badge/badge.component';

@Component({
  selector: 'app-member-chip',
  standalone: true,
  imports: [AvatarComponent, BadgeComponent],
  template: `
    <div class="member-chip">
      <app-avatar [name]="name" size="sm" [tone]="paid ? 'primary' : 'neutral'" />
      <span class="member-chip__name">{{ name }}</span>
      @if (showStatus) {
        <app-badge [tone]="paid ? 'success' : 'warning'">
          {{ paid ? 'Al día' : 'Pendiente' }}
        </app-badge>
      }
    </div>
  `,
  styleUrl: './member-chip.component.scss',
})
export class MemberChipComponent {
  @Input() name = '';
  @Input() paid = true;
  @Input() showStatus = false;
}
