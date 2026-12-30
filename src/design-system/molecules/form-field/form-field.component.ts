import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputComponent, InputType } from '../../atoms/input/input.component';
import { LabelComponent } from '../../atoms/label/label.component';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [LabelComponent, InputComponent],
  template: `
    <div class="field">
      <app-label [forId]="id" [required]="required">{{ label }}</app-label>
      <app-input
        [id]="id"
        [name]="name || id"
        [type]="type"
        [value]="value"
        [placeholder]="placeholder"
        [required]="required"
        [disabled]="disabled"
        [hasError]="!!error"
        [min]="min"
        [max]="max"
        [step]="step"
        [autocomplete]="autocomplete"
        (valueChange)="valueChange.emit($event)"
        (blurred)="blurred.emit()"
      />
      @if (error) {
        <p class="field__error" role="alert">{{ error }}</p>
      } @else if (hint) {
        <p class="field__hint">{{ hint }}</p>
      }
    </div>
  `,
  styleUrl: './form-field.component.scss',
})
export class FormFieldComponent {
  @Input() id = '';
  @Input() name = '';
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() value: string | number = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() error = '';
  @Input() required = false;
  @Input() disabled = false;
  @Input() min?: number | string;
  @Input() max?: number | string;
  @Input() step?: number | string;
  @Input() autocomplete = '';

  @Output() valueChange = new EventEmitter<string>();
  @Output() blurred = new EventEmitter<void>();
}
