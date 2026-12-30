import { Component, EventEmitter, Input, Output } from '@angular/core';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'date' | 'tel' | 'search';

@Component({
  selector: 'app-input',
  standalone: true,
  template: `
    <input
      class="input"
      [class.input--error]="hasError"
      [id]="id || null"
      [name]="name || null"
      [type]="type"
      [value]="value"
      [placeholder]="placeholder"
      [disabled]="disabled"
      [required]="required"
      [attr.min]="min ?? null"
      [attr.max]="max ?? null"
      [attr.step]="step ?? null"
      [attr.autocomplete]="autocomplete || null"
      [attr.aria-invalid]="hasError ? 'true' : null"
      (input)="onInput($event)"
      (blur)="blurred.emit()"
    />
  `,
  styleUrl: './input.component.scss',
})
export class InputComponent {
  @Input() id = '';
  @Input() name = '';
  @Input() type: InputType = 'text';
  @Input() value: string | number = '';
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() required = false;
  @Input() hasError = false;
  @Input() min?: number | string;
  @Input() max?: number | string;
  @Input() step?: number | string;
  @Input() autocomplete = '';

  @Output() valueChange = new EventEmitter<string>();
  @Output() blurred = new EventEmitter<void>();

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.valueChange.emit(target.value);
  }
}
