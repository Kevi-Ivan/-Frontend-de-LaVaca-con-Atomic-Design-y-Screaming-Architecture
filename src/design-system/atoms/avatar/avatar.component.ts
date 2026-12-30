import { Component, Input } from '@angular/core';

export type AvatarSize = 'sm' | 'md' | 'lg';
export type AvatarTone = 'primary' | 'accent' | 'neutral';

@Component({
  selector: 'app-avatar',
  standalone: true,
  template: `
    <span
      [class]="'avatar avatar--' + size + ' avatar--' + tone"
      [attr.title]="name"
      [attr.aria-label]="name"
    >
      {{ initials }}
    </span>
  `,
  styleUrl: './avatar.component.scss',
})
export class AvatarComponent {
  @Input() name = '';
  @Input() size: AvatarSize = 'md';
  @Input() tone: AvatarTone = 'primary';

  get initials(): string {
    const parts = this.name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return '?';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
}
