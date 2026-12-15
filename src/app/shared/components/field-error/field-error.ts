import { Component, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { map, startWith, switchMap } from 'rxjs';

const MESSAGES: Record<string, string> = {
  required: 'Campo obrigatório.',
  email: 'Informe um e-mail válido.',
  phone: 'Informe o telefone com DDD (10 ou 11 dígitos).',
  min: 'Valor abaixo do mínimo.',
  minlength: 'Texto muito curto.',
};

function errorMessage(control: AbstractControl): string | null {
  if (!control.touched || !control.errors) return null;
  const key = Object.keys(control.errors)[0];
  return MESSAGES[key] ?? 'Valor inválido.';
}

/** Shows the first validation error of a control once it has been touched. */
@Component({
  selector: 'app-field-error',
  styles: '.field-error { color: #c0392b; font-size: 0.85rem; font-weight: 400; }',
  template: `
    @if (message(); as text) {
      <small class="field-error">{{ text }}</small>
    }
  `,
})
export class FieldError {
  readonly control = input.required<AbstractControl>();

  // `events` also emits on touched changes (e.g. markAllAsTouched on submit).
  protected readonly message = toSignal(
    toObservable(this.control).pipe(
      switchMap((control) =>
        control.events.pipe(
          startWith(null),
          map(() => errorMessage(control)),
        ),
      ),
    ),
    { initialValue: null },
  );
}
