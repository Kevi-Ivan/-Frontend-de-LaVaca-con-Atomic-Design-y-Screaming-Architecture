import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  template: `
    <label class="label" [attr.for]="forId || null">
      <ng-content />
      @if (required) {
        <span class="label__required" aria-hidden="true">*</span>
      }
    </label>
  `,
  styleUrl: './label.component.scss',
})
export class LabelComponent {
  @Input() forId = '';
  @Input() required = false;
}
